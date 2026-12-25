import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useContactModal } from "../contact/ContactModal";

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
      "Unified model routing, inference gateways, and structured workflow integration.",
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

export function SectionSkeleton({ dark = false }) {
  return (
    <section
      className={`gr-section ${dark ? "gr-section--ink" : "gr-section--paper"}`}
      aria-busy="true"
      aria-label="Loading section"
    >
      <div className="gr-container gr-skeleton-section">
        <div className="gr-skeleton-col-lead">
          <div className={`gr-skeleton gr-skeleton-title ${dark ? "gr-skeleton--dark" : ""}`} />
          <div className={`gr-skeleton gr-skeleton-line ${dark ? "gr-skeleton--dark" : ""}`} />
          <div className={`gr-skeleton gr-skeleton-line gr-skeleton-line--short ${dark ? "gr-skeleton--dark" : ""}`} />
        </div>
        <div className="gr-skeleton-col-grid">
          <div className={`gr-skeleton gr-skeleton-block ${dark ? "gr-skeleton--dark" : ""}`} />
          <div className={`gr-skeleton gr-skeleton-block ${dark ? "gr-skeleton--dark" : ""}`} />
        </div>
      </div>
    </section>
  );
}

export default function HomeBelowFold() {
  const { openContactModal } = useContactModal();

  return (
    <>
      {/* 3. Ecosystem Overview */}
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

      {/* 4. Infrastructure */}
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

      {/* 6. Services & Partnerships */}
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
    </>
  );
}
