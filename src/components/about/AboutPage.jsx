import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../../config/site";
import { useContactModal } from "../contact/ContactModal";
import { GauasBrandLockup, GauasMark } from "../home/GauasMark";
import "../home/home-rebrand.css";

const PRINCIPLES = [
  {
    title: "Scope before stack",
    copy: "Clarify the problem and choose the smallest useful release before selecting tools or frameworks.",
  },
  {
    title: "Production is part of the build",
    copy: "Deployment, observability, and day-two operations are designed alongside the interface from day one.",
  },
  {
    title: "Leave a clear system",
    copy: "Every product and infrastructure layer should remain understandable, maintainable, and easy to extend.",
  },
];

const FOCUS_AREAS = [
  {
    title: "Products",
    detail: "Standalone software engineered and operated by Gauas, starting with Kubernetes visualization in Clusterium.",
  },
  {
    title: "Infrastructure",
    detail: "Container orchestration tooling, cloud compute foundations, and API routing systems.",
  },
  {
    title: "Research & Labs",
    detail: "Simulation environments, autonomous agent harnesses, and internal design/motion experiments.",
  },
  {
    title: "Engineering partnerships",
    detail: "Select software development, cloud architecture, and AI integration engagements alongside internal work.",
  },
];

export function AboutPage() {
  const { openContactModal } = useContactModal();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="home-rebrand">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className={`gr-header gr-header--light ${menuOpen ? "is-open" : ""}`}>
        <div className="gr-container gr-header-inner">
          <Link className="gr-brand" to="/" aria-label="GAUAS home">
            <GauasBrandLockup variant="dark" markSize={26} />
          </Link>

          <nav className="gr-nav" aria-label="Primary navigation">
            <Link to="/product">Products</Link>
            <Link to="/#ecosystem">Ecosystem</Link>
            <Link to="/#infrastructure">Infrastructure</Link>
            <Link to="/#labs">Research &amp; Labs</Link>
            <Link to="/about" aria-current="page">
              About
            </Link>
          </nav>

          <div className="gr-header-actions header-actions">
            <button
              type="button"
              className="gr-nav-cta gr-nav-cta--dark lime-button"
              onClick={openContactModal}
            >
              Contact
            </button>
          </div>

          <button
            className="gr-menu-toggle menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="gr-about-mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>

        <nav
          id="gr-about-mobile-nav"
          className={`gr-mobile-nav mobile-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Mobile navigation"
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/product" onClick={() => setMenuOpen(false)}>
            Products
          </Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>
            About
          </Link>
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
        {/* Hero */}
        <section className="gr-about-hero">
          <div className="gr-container gr-about-hero-grid">
            <div className="gr-about-hero-copy">
              <h1 className="gr-hero-title">About Gauas</h1>
              <p className="gr-hero-desc">
                Gauas is an independent technology ecosystem based in Da Nang,
                Vietnam, developing software products, infrastructure and
                research projects.
              </p>
            </div>
            <div className="gr-about-hero-mark" aria-hidden="true">
              <GauasMark size={112} variant="light" />
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="gr-section gr-section--paper">
          <div className="gr-container">
            <div className="gr-eco-layout">
              <div className="gr-eco-lead">
                <h2 className="gr-section-title">How we work</h2>
                <p className="gr-section-intro">
                  Before deciding on screens, frameworks, or infrastructure, we
                  define what the system needs to accomplish in production.
                </p>
              </div>

              <div className="gr-about-principles">
                {PRINCIPLES.map((item) => (
                  <article className="gr-about-principle" key={item.title}>
                    <h3 className="gr-eco-cell-title">{item.title}</h3>
                    <p className="gr-eco-cell-desc">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Focus areas */}
        <section className="gr-section gr-section--ink">
          <div className="gr-container">
            <div className="gr-infra-layout">
              <div className="gr-infra-header">
                <h2 className="gr-section-title gr-section-title--light">
                  What we build
                </h2>
                <p className="gr-infra-intro">
                  Small team, direct engineering ownership, and long-term focus
                  on software quality and reliability.
                </p>
              </div>

              <div className="gr-infra-list">
                {FOCUS_AREAS.map((item) => (
                  <div className="gr-infra-row" key={item.title}>
                    <h3 className="gr-infra-title">{item.title}</h3>
                    <p className="gr-infra-detail">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact band */}
        <section className="gr-section gr-section--white gr-services-section">
          <div className="gr-container">
            <div className="gr-services-layout">
              <div className="gr-services-copy">
                <h2 className="gr-services-heading">Get in touch</h2>
                <p className="gr-services-desc">
                  For product inquiries, technical collaborations, or select
                  engineering engagements, reach us directly.
                </p>
                <div className="gr-services-links">
                  <a className="gr-service-text-link" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <Link className="gr-service-text-link" to="/product">
                    View products
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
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
          <div className="gr-footer-bottom" style={{ paddingTop: 0 }}>
            <span>© {new Date().getFullYear()} GAUAS</span>
            <span>Da Nang, Vietnam</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
