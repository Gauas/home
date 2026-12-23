import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductBrandPlate } from "./GauasMark";
import { ClusteriumBlueprintCard } from "./ClusteriumBlueprintCard";
import "./ProductCarousel.css";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const AUTOPLAY_MS = 5000;
const TRANSITION_MS = 650;

export const ECOSYSTEM_PRODUCTS = [
  {
    id: "clusterium",
    name: "Clusterium",
    logo: "/assets/products/clusterium-icon.png",
    subtitle: "Kubernetes infrastructure visualization and live cluster diagnostics.",
    href: "https://clusterium.gauas.com",
    external: true,
    live3d: true,
    image: "/assets/products/clusterium-island.webp",
    imageFit: "contain",
    imageAlt: "Clusterium Kubernetes infrastructure visualization interface",
  },
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `placeholder-${i + 1}`,
    name: `Upcoming 0${i + 2}`,
    subtitle: "In development at GAUAS Labs",
    href: "/product",
    external: false,
    image: null,
    plateVariant: "system",
  })),
];

export function ProductCarousel() {
  const count = ECOSYSTEM_PRODUCTS.length;
  const isCarouselActive = count > 1;
  const slides = isCarouselActive
    ? [...ECOSYSTEM_PRODUCTS, ...ECOSYSTEM_PRODUCTS, ...ECOSYSTEM_PRODUCTS]
    : ECOSYSTEM_PRODUCTS;

  const [index, setIndex] = useState(isCarouselActive ? count : 0);
  const [animate, setAnimate] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches,
  );

  const dragStartX = useRef(0);
  const dragMoved = useRef(false);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => setReducedMotion(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const stepBy = useCallback(
    (delta) => {
      if (!isCarouselActive || isTransitioning.current) return;
      isTransitioning.current = true;
      setAnimate(true);
      setIndex((prev) => prev + delta);
    },
    [isCarouselActive],
  );

  const handleTransitionEnd = () => {
    isTransitioning.current = false;
    if (!isCarouselActive) return;
    if (index >= count * 2) {
      setAnimate(false);
      setIndex((prev) => prev - count);
    } else if (index < count) {
      setAnimate(false);
      setIndex((prev) => prev + count);
    }
  };

  useEffect(() => {
    if (!animate) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [animate]);

  useEffect(() => {
    if (!isTransitioning.current) return;
    const timer = setTimeout(() => {
      isTransitioning.current = false;
    }, TRANSITION_MS + 80);
    return () => clearTimeout(timer);
  }, [index]);

  // Autoplay every 5 seconds when carousel is active
  useEffect(() => {
    if (!isCarouselActive || isPaused || isDragging || reducedMotion) return;
    const timer = setInterval(() => {
      stepBy(1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isCarouselActive, isPaused, isDragging, reducedMotion, stepBy]);

  const handleKeyDown = (event) => {
    if (!isCarouselActive) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    }
  };

  const onPointerDown = (event) => {
    if (!isCarouselActive) return;
    if (event.button !== 0 && event.pointerType === "mouse") return;
    setIsDragging(true);
    dragStartX.current = event.clientX;
    dragMoved.current = false;
  };

  const onPointerMove = (event) => {
    if (!isDragging) return;
    const delta = event.clientX - dragStartX.current;
    if (Math.abs(delta) > 6) {
      dragMoved.current = true;
    }
    setDragOffset(delta);
  };

  const finishDrag = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (Math.abs(dragOffset) > 50) {
      stepBy(dragOffset < 0 ? 1 : -1);
    }
    setDragOffset(0);
  };

  const renderCard = (product) => {
    const content = (
      <>
        <div
          className={`gr-split-card__frame ${
            product.imageFit === "contain" && !product.live3d ? "gr-split-card__frame--contain" : ""
          }`}
        >
          {product.live3d ? (
            <ClusteriumBlueprintCard />
          ) : product.image ? (
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="eager"
              draggable="false"
              className="gr-split-card__bg"
            />
          ) : (
            <div className="gr-split-card__bg gr-split-card__placeholder">
              <ProductBrandPlate variant={product.plateVariant} />
            </div>
          )}

          <span className="gr-split-card__explore" aria-hidden="true">
            <span className="gr-split-card__explore-label">Explore</span>
            <svg
              className="gr-split-card__explore-arrow"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 5H17C18.1 5 19 5.9 19 7V17H15.8V10.4L7.4 18.8L5.2 16.6L13.6 8.2H7V5Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </div>

        <div className="gr-split-card__info">
          <div className="gr-split-card__title-row">
            {product.logo && (
              <img
                src={product.logo}
                alt=""
                className="gr-split-card__logo"
                aria-hidden="true"
                draggable="false"
              />
            )}
            <h3 className="gr-split-card__title">{product.name}</h3>
          </div>
          <p className="gr-split-card__subtitle">{product.subtitle}</p>
        </div>
      </>
    );

    if (product.external) {
      return (
        <a
          className="gr-split-card"
          href={product.href}
          target="_blank"
          rel="noreferrer"
          onClick={(event) => {
            if (dragMoved.current) event.preventDefault();
          }}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        className="gr-split-card"
        to={product.href}
        onClick={(event) => {
          if (dragMoved.current) event.preventDefault();
        }}
      >
        {content}
      </Link>
    );
  };

  return (
    <section
      className="gr-section gr-products-section"
      id="products"
      onMouseEnter={() => isCarouselActive && setIsPaused(true)}
      onMouseLeave={() => isCarouselActive && setIsPaused(false)}
      onFocus={() => isCarouselActive && setIsPaused(true)}
      onBlur={(event) => {
        if (isCarouselActive && !event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="gr-products-split">
        <div className="gr-products-aside">
          <h2 className="gr-products-display-title">
            Our
            <br />
            products.
          </h2>
          <p className="gr-products-subtitle">
            Software, platforms and developer tools.
          </p>

          {isCarouselActive && (
            <div className="gr-split-nav">
              <button
                type="button"
                className="gr-split-nav-btn"
                onClick={() => stepBy(-1)}
                aria-label="Previous product"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="gr-split-nav-btn gr-split-nav-btn--primary"
                onClick={() => stepBy(1)}
                aria-label="Next product"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div
          className={`gr-carousel-viewport ${isDragging ? "is-dragging" : ""}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
        >
          <div
            className={`gr-carousel-track ${animate && !isDragging && !reducedMotion ? "is-animated" : ""}`}
            style={{
              "--slide-index": index,
              "--drag-offset": `${dragOffset}px`,
              transitionDuration: `${TRANSITION_MS}ms`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {slides.map((product, slideIdx) => (
              <div className="gr-carousel-slide-item" key={`${product.id}-${slideIdx}`}>
                {renderCard(product)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="gr-container gr-products-footer">
        <Link className="gr-view-all-link" to="/product">
          View all products
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
