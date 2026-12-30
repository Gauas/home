import { ProductVideo } from "../common/ProductVideo";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ClusteriumBlueprintCard } from "./ClusteriumBlueprintCard";
import { FlipCard } from "./FlipCard";
import { GauasMark, ProductBrandPlate } from "./GauasMark";

const HEADLINE_TEXT = "What we build";
const SUBTITLE_TEXT = "Software, platforms and open-source projects.";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export const ECOSYSTEM_PRODUCTS = [
  {
    id: "clusterium",
    name: "Clusterium",
    category: "Infrastructure",
    description:
      "Kubernetes infrastructure visualization that maps nodes, pods, and live rollouts into an interactive 3D city for fast cluster diagnostics.",
    href: "https://clusterium.gauas.com",
    githubUrl: "https://github.com/tnqbao/clusterium",
    external: true,
    isBlueprint: true,
    icon: "/assets/products/clusterium-icon.png",
    authors: [
      {
        name: "tnqbao",
        avatar: "/assets/avatars/tnqbao.png",
        href: "https://github.com/tnqbao",
      },
      {
        name: "minhtran-chimera",
        avatar: "/assets/avatars/minhtran-chimera.png",
        href: "https://github.com/minhtran-chimera",
      },
    ],
  },
  {
    id: "clawen",
    name: "Clawen",
    category: "AI Workspace",
    description:
      "A desktop workspace for AI agents. Coordinate your team, chat with local AI coding providers, and follow task activity in a visual office.",
    href: "https://clawen.gauas.com",
    githubUrl: "https://github.com/tnqbao/clawen",
    external: true,
    icon: "/assets/products/clawen-icon.png",
    preview: "/assets/products/clawen-showcase.webp?v=2",
    video: "/assets/products/clawen-showcase.mp4?v=2",
    previewAlt: "Clawen desktop AI workspace, visual agent office and six animated team mascots",
    authors: [
      {
        name: "tnqbao",
        avatar: "/assets/avatars/tnqbao.png",
        href: "https://github.com/tnqbao",
      },
    ],
  },
  {
    id: "upcoming-02",
    name: "Upcoming 02",
    category: "Research & Labs",
    description:
      "Experimental simulation and systems project currently in active development at GAUAS Labs.",
    href: "#labs",
    external: false,
    plateVariant: "meadow",
    authors: [
      {
        name: "GAUAS Labs",
        href: "#labs",
        useGauasMark: true,
      },
    ],
  },
  {
    id: "upcoming-03",
    name: "Upcoming 03",
    category: "AI Infrastructure",
    description:
      "Unified model routing and inference tooling currently in development at GAUAS Labs.",
    href: "#labs",
    external: false,
    plateVariant: "muse",
    authors: [
      {
        name: "GAUAS Labs",
        href: "#labs",
        useGauasMark: true,
      },
    ],
  },
];

export function ProductCarousel() {
  const sectionRef = useRef(null);
  const hasPlayedRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches,
  );
  const [headlineCount, setHeadlineCount] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches
      ? HEADLINE_TEXT.length
      : 0,
  );
  const [subtitleCount, setSubtitleCount] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches
      ? SUBTITLE_TEXT.length
      : 0,
  );
  const [phase, setPhase] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches
      ? "done"
      : "idle",
  );

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => {
      if (mq.matches) {
        setReducedMotion(true);
        setHeadlineCount(HEADLINE_TEXT.length);
        setSubtitleCount(SUBTITLE_TEXT.length);
        setPhase("done");
        hasPlayedRef.current = true;
      } else {
        setReducedMotion(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Trigger once when section enters viewport
  useEffect(() => {
    if (reducedMotion || hasPlayedRef.current) return;
    const node = sectionRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      hasPlayedRef.current = true;
      setHeadlineCount(HEADLINE_TEXT.length);
      setSubtitleCount(SUBTITLE_TEXT.length);
      setPhase("done");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          setPhase("headline");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Sequential typing: headline first, then subtitle
  useEffect(() => {
    if (phase === "headline") {
      if (headlineCount < HEADLINE_TEXT.length) {
        const timer = setTimeout(() => setHeadlineCount((c) => c + 1), 42);
        return () => clearTimeout(timer);
      }
      const pause = setTimeout(() => setPhase("subtitle"), 140);
      return () => clearTimeout(pause);
    }

    if (phase === "subtitle") {
      if (subtitleCount < SUBTITLE_TEXT.length) {
        const timer = setTimeout(() => setSubtitleCount((c) => c + 1), 22);
        return () => clearTimeout(timer);
      }
      setPhase("done");
    }
  }, [phase, headlineCount, subtitleCount]);

  return (
    <section
      ref={sectionRef}
      className="gr-products-section gr-products-ref"
      id="products"
      aria-label="What we build"
    >
      <div className="gr-container gr-products-ref-container">
        <div className="gr-products-ref-header">
          <h2 className="gr-products-ref-heading" aria-label={HEADLINE_TEXT}>
            <span className="gr-type-wrap">
              <span className="gr-type-sizer" aria-hidden="true">
                {HEADLINE_TEXT}
              </span>
              <span className="gr-type-live" aria-hidden="true">
                {HEADLINE_TEXT.slice(0, headlineCount)}
                {phase === "headline" && <span className="gr-type-cursor" />}
              </span>
            </span>
          </h2>
          <p className="gr-products-ref-sub" aria-label={SUBTITLE_TEXT}>
            <span className="gr-type-wrap">
              <span className="gr-type-sizer" aria-hidden="true">
                {SUBTITLE_TEXT}
              </span>
              <span className="gr-type-live" aria-hidden="true">
                {SUBTITLE_TEXT.slice(0, subtitleCount)}
                {phase === "subtitle" && <span className="gr-type-cursor" />}
              </span>
            </span>
          </p>
        </div>

        <div className="gr-products-ref-grid">
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <article className="gr-product-ref-card" key={product.id}>
              <FlipCard rotate="y" className="gr-product-ref-flip">
                <FlipCard.Front>
                  <div
                    className={`gr-product-ref-visual ${
                      product.isBlueprint ? "gr-product-card-visual--3d" : ""
                    }`}
                  >
                    {product.isBlueprint ? (
                      <ClusteriumBlueprintCard />
                    ) : product.video ? (
                      <ProductVideo
                        className="gr-product-ref-preview"
                        src={product.video}
                        poster={product.preview}
                        alt={product.previewAlt}
                        width={1200}
                        height={750}
                      />
                    ) : product.preview ? (
                      <img
                        className="gr-product-ref-preview"
                        src={product.preview}
                        alt={product.previewAlt}
                        width="1200"
                        height="750"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <ProductBrandPlate variant={product.plateVariant} />
                    )}
                  </div>
                </FlipCard.Front>

                <FlipCard.Back>
                  <div className="gr-product-ref-back">
                    <div>
                      <span className="gr-product-back-cat">{product.category}</span>
                      <h3 className="gr-product-back-title" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        {product.icon && (
                          <img
                            src={product.icon}
                            alt=""
                            width="28"
                            height="28"
                            style={{ borderRadius: "6px", objectFit: "cover", flexShrink: 0 }}
                          />
                        )}
                        <span>{product.name}</span>
                      </h3>
                      <p className="gr-product-back-desc">{product.description}</p>
                    </div>
                    <div className="gr-product-back-actions">
                      {product.githubUrl ? (
                        <a
                          className="gr-product-back-link"
                          href={product.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                          </svg>
                          <span>GitHub</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <span />
                      )}

                      <a
                        className="gr-product-back-link"
                        href={product.href}
                        target={product.external ? "_blank" : undefined}
                        rel={product.external ? "noreferrer" : undefined}
                      >
                        {product.external ? `Visit ${product.name}` : "Learn more"}
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </FlipCard.Back>
              </FlipCard>

              <div className="gr-product-ref-caption">
                <a
                  className="gr-product-ref-name"
                  style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
                  href={product.href}
                  target={product.external ? "_blank" : undefined}
                  rel={product.external ? "noreferrer" : undefined}
                >
                  {product.icon && (
                    <img
                      src={product.icon}
                      alt=""
                      width="24"
                      height="24"
                      style={{ borderRadius: "6px", objectFit: "cover", flexShrink: 0 }}
                    />
                  )}
                  <span>{product.name}</span>
                </a>

                {product.authors?.length > 0 && (
                  <>
                    <span className="gr-credit-by">by</span>
                    {product.authors.length > 1 ? (
                      <span className="gr-avatar-stack">
                        {product.authors.map((author, idx) => (
                          <a
                            key={author.name}
                            className="gr-avatar-stack-item"
                            style={{ zIndex: product.authors.length - idx }}
                            href={author.href}
                            target="_blank"
                            rel="noreferrer"
                            title={author.name}
                            aria-label={author.name}
                          >
                            <img
                              className="gr-credit-avatar"
                              src={author.avatar}
                              alt={author.name}
                              width="28"
                              height="28"
                              loading="lazy"
                              decoding="async"
                              draggable="false"
                            />
                          </a>
                        ))}
                      </span>
                    ) : (
                      <a
                        className="gr-credit-author"
                        href={product.authors[0].href}
                        target={product.authors[0].href.startsWith("http") ? "_blank" : undefined}
                        rel={product.authors[0].href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {product.authors[0].useGauasMark ? (
                          <span
                            className="gr-credit-avatar gr-credit-avatar--mark"
                            aria-hidden="true"
                          >
                            <GauasMark size={14} variant="light" />
                          </span>
                        ) : (
                          <img
                            className="gr-credit-avatar"
                            src={product.authors[0].avatar}
                            alt={product.authors[0].name}
                            width="26"
                            height="26"
                            draggable="false"
                          />
                        )}
                        <span className="gr-credit-author-name">{product.authors[0].name}</span>
                      </a>
                    )}
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
