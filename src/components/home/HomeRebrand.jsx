import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../../config/site";
import { useContactModal } from "../contact/ContactModal";
import { GauasBrandLockup, GauasMark } from "./GauasMark";
import { HeroBrandStage } from "./HeroBrandStage";
import { ECOSYSTEM_PRODUCTS, ProductCarousel } from "./ProductCarousel";
import "./home-rebrand.css";

const ECOSYSTEM_AREAS = [
  {
    title: "Products",
    description:
      "Standalone software built and operated by Gauas, from infrastructure visibility to career discovery.",
    href: "#products",
    linkLabel: "Browse products",
  },
  {
    title: "Infrastructure",
    description:
      "Kubernetes tooling, compute environments, and API gateways powering internal and public workloads.",
    href: "#infrastructure",
    linkLabel: "View infrastructure",
  },
  {
    title: "Research & Labs",
    description:
      "Simulation environments, autonomous agent experiments, and open technical prototypes.",
    href: "#labs",
    linkLabel: "Explore Labs",
  },
  {
    title: "Services",
    description:
      "Focused software engineering, cloud architecture, and AI integration for select partners.",
    href: "#services",
    linkLabel: "Partner with us",
  },
];

const INFRASTRUCTURE_DOMAINS = [
  {
    title: "Container orchestration",
    detail:
      "Kubernetes cluster visibility, rollout inspection, and workload diagnostics through Clusterium.",
  },
  {
    title: "AI infrastructure",
    detail:
      "Unified model routing, inference gateways, and structured workflow integration via Muse2API.",
  },
  {
    title: "Cloud infrastructure",
    detail:
      "Compute systems and deployment pipelines engineered for predictable multi-service operations.",
  },
  {
    title: "Distributed systems & developer tooling",
    detail:
      "Internal automation, observability, and repeatable release tooling supporting every Gauas product.",
  },
];

const LABS_ITEMS = [
  {
    name: "Meadow Studio",
    stage: "Active experiment",
    description:
      "Artificial life and ecosystem simulation modeling emergent behavior in constrained environments.",
  },
  {
    name: "Autonomous Agent Harnesses",
    stage: "Research prototype",
    description:
      "Structured evaluation and tool-execution workflows for reliable multi-step software tasks.",
  },
  {
    name: "Modular Web & Motion Systems",
    stage: "Active experiment",
    description:
      "Logo-derived geometric systems, procedural SVG motion, and low-overhead frontend architecture.",
  },
];

const SERVICES_LIST = [
  { label: "Software development", href: "/website" },
  { label: "Mobile applications", href: "/mobile-application" },
  { label: "AI integration", href: "/ai-integration" },
  { label: "Internal tools & systems", href: "/tools" },
];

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
                  ) : item.isAnchor ? (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                    >
                      <strong>{item.name}</strong>
                      <span>{item.category}</span>
                    </a>
                  ) : (
                    <Link
                      key={item.id}
                      to={item.href}
                      onClick={() => setProductsOpen(false)}
                    >
                      <strong>{item.name}</strong>
                      <span>{item.category}</span>
                    </Link>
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
        {/* 1. Integrated Hero + Procedural Logo Motion */}
        <HeroBrandStage />

        {/* 2. Horizontal Product Carousel (immediately after hero) */}
        <ProductCarousel />

        {/* 3. Ecosystem Overview (CERT / ISIA modular asymmetric layout) */}
        <section className="gr-section gr-section--paper" id="ecosystem">
          <div className="gr-container">
            <div className="gr-eco-layout">
              <div className="gr-eco-lead">
                <h2 className="gr-section-title">Ecosystem</h2>
                <p className="gr-section-intro">
                  Gauas operates as a connected set of software products,
                  infrastructure systems, and experimental research—each built to
                  stand on its own while sharing core engineering foundations.
                </p>
                <div className="gr-eco-emblem" aria-hidden="true">
                  <GauasMark size={72} variant="dark" plate />
                </div>
              </div>

              <div className="gr-eco-matrix">
                {ECOSYSTEM_AREAS.map((area) => (
                  <div className="gr-eco-cell" key={area.title}>
                    <h3 className="gr-eco-cell-title">{area.title}</h3>
                    <p className="gr-eco-cell-desc">{area.description}</p>
                    <a className="gr-inline-link" href={area.href}>
                      {area.linkLabel}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Infrastructure (High-contrast Ink editorial spread) */}
        <section className="gr-section gr-section--ink" id="infrastructure">
          <div className="gr-container">
            <div className="gr-infra-layout">
              <div className="gr-infra-header">
                <h2 className="gr-section-title gr-section-title--light">
                  Infrastructure
                </h2>
                <p className="gr-infra-intro">
                  Foundational layers for cluster observability, model routing,
                  and cloud compute across Gauas products and internal systems.
                </p>
              </div>

              <div className="gr-infra-list">
                {INFRASTRUCTURE_DOMAINS.map((domain) => (
                  <div className="gr-infra-row" key={domain.title}>
                    <h3 className="gr-infra-title">{domain.title}</h3>
                    <p className="gr-infra-detail">{domain.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Research & Labs */}
        <section className="gr-section gr-section--white" id="labs">
          <div className="gr-container">
            <div className="gr-labs-layout">
              <div className="gr-labs-intro">
                <h2 className="gr-section-title">Research &amp; Labs</h2>
                <p className="gr-section-intro">
                  Early-stage prototypes and active experiments developed
                  separately from production software.
                </p>
              </div>

              <div className="gr-labs-list">
                {LABS_ITEMS.map((item) => (
                  <article className="gr-lab-item" key={item.name}>
                    <div className="gr-lab-head">
                      <h3 className="gr-lab-name">{item.name}</h3>
                      <span className="gr-lab-stage">{item.stage}</span>
                    </div>
                    <p className="gr-lab-desc">{item.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Services & Partnerships (compact, secondary) */}
        <section className="gr-section gr-section--paper gr-services-section" id="services">
          <div className="gr-container">
            <div className="gr-services-layout">
              <div className="gr-services-copy">
                <h2 className="gr-services-heading">Services</h2>
                <p className="gr-services-desc">
                  Alongside internal products and research, Gauas takes on
                  selected engineering partnerships for custom software, cloud
                  infrastructure, DevOps, and AI integration.
                </p>
                <div className="gr-services-links">
                  {SERVICES_LIST.map((service) => (
                    <Link
                      key={service.href}
                      to={service.href}
                      className="gr-service-text-link"
                    >
                      {service.label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="gr-services-action">
                <button
                  type="button"
                  className="gr-btn-outline-dark"
                  onClick={openContactModal}
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </section>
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
              <a href="https://hunterjob.gauas.com" target="_blank" rel="noreferrer">
                HunterJob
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
