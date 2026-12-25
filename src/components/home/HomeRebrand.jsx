import { lazy, Suspense, useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../../config/site";
import { useContactModal } from "../contact/ContactModal";
import { GauasBrandLockup } from "./GauasMark";
import { HeroBrandStage } from "./HeroBrandStage";
import { ECOSYSTEM_PRODUCTS, ProductCarousel } from "./ProductCarousel";
import { SectionSkeleton } from "./SectionSkeleton";
import "./home-rebrand.css";

const HomeBelowFold = lazy(() => import("./HomeBelowFold"));

export function HomeRebrand() {
  const { openContactModal } = useContactModal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerTheme = scrolledPastHero && !menuOpen ? "light" : "dark";

  return (
    <div className="home-rebrand">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header
        className={`gr-header gr-header--${headerTheme} ${menuOpen ? "is-open" : ""}`}
      >
        <div className="gr-container gr-header-inner">
          <Link className="gr-brand" to="/" aria-label="GAUAS home">
            <GauasBrandLockup
              variant={headerTheme === "dark" ? "light" : "dark"}
              markSize={26}
            />
          </Link>

          <nav className="gr-nav" aria-label="Primary navigation">
            <div
              className="gr-nav-dropdown"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
              onFocus={() => setProductsOpen(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setProductsOpen(false);
                }
              }}
            >
              <button
                type="button"
                className="gr-nav-trigger"
                aria-expanded={productsOpen}
                aria-controls="gr-products-menu"
                onClick={() => setProductsOpen((prev) => !prev)}
              >
                Products
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <div
                id="gr-products-menu"
                className={`gr-dropdown-panel ${productsOpen ? "is-visible" : ""}`}
              >
                {ECOSYSTEM_PRODUCTS.map((item) =>
                  item.external ? (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setProductsOpen(false)}
                    >
                      <strong>{item.name}</strong>
                      <span>{item.category}</span>
                    </a>
                  ) : (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                    >
                      <strong>{item.name}</strong>
                      <span>{item.category}</span>
                    </a>
                  ),
                )}
              </div>
            </div>

            <a href="#ecosystem">Ecosystem</a>
            <a href="#infrastructure">Infrastructure</a>
            <a href="#labs">Research &amp; Labs</a>
            <Link to="/about">About</Link>
          </nav>

          <div className="gr-header-actions header-actions">
            <button
              type="button"
              className={`gr-nav-cta lime-button ${
                headerTheme === "dark" ? "gr-nav-cta--light" : "gr-nav-cta--dark"
              }`}
              onClick={openContactModal}
            >
              Contact
            </button>
          </div>

          <button
            className="gr-menu-toggle menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="gr-mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="gr-mobile-nav"
          className={`gr-mobile-nav mobile-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Mobile navigation"
        >
          <a href="#products" onClick={() => setMenuOpen(false)}>
            Products
          </a>
          <a href="#ecosystem" onClick={() => setMenuOpen(false)}>
            Ecosystem
          </a>
          <a href="#infrastructure" onClick={() => setMenuOpen(false)}>
            Infrastructure
          </a>
          <a href="#labs" onClick={() => setMenuOpen(false)}>
            Research &amp; Labs
          </a>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <button
            type="button"
            className="gr-btn-light lime-button"
            onClick={(event) => {
              setMenuOpen(false);
              openContactModal(event);
            }}
          >
            Contact
          </button>
        </nav>
      </header>

      <main id="main">
        {/* 1. Integrated Hero */}
        <HeroBrandStage />

        {/* 2. What we build */}
        <ProductCarousel />

        {/* 3–6. Lazy-loaded below-the-fold sections with monochrome skeleton */}
        <Suspense fallback={<SectionSkeleton />}>
          <HomeBelowFold />
        </Suspense>
      </main>

      <footer className="gr-footer">
        <div className="gr-container">
          <div className="gr-footer-grid">
            <div className="gr-footer-brand">
              <GauasBrandLockup variant="light" markSize={26} />
              <p>
                Independent technology ecosystem developing software products,
                infrastructure and research projects.
              </p>
            </div>

            <div className="gr-footer-col">
              <h3>Products</h3>
              <a href="https://clusterium.gauas.com" target="_blank" rel="noreferrer">
                Clusterium
              </a>
              <Link to="/product">All products</Link>
            </div>

            <div className="gr-footer-col">
              <h3>Ecosystem</h3>
              <a href="#ecosystem">Overview</a>
              <a href="#infrastructure">Infrastructure</a>
              <a href="#labs">Research &amp; Labs</a>
              <Link to="/about">About Gauas</Link>
            </div>

            <div className="gr-footer-col">
              <h3>Services</h3>
              <Link to="/website">Web Development</Link>
              <Link to="/mobile-application">Mobile Applications</Link>
              <Link to="/ai-integration">AI Integration</Link>
              <Link to="/tools">Internal Tools</Link>
            </div>

            <div className="gr-footer-col">
              <h3>Contact &amp; Legal</h3>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              <Link to="/support">Support</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/cookies">Cookies</Link>
            </div>
          </div>

          <div className="gr-footer-bottom">
            <span>© {new Date().getFullYear()} GAUAS</span>
            <span>Da Nang, Vietnam</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
