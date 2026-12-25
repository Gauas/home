/*
 * From Uiverse.io by preet_7613 - https://uiverse.io/preet_7613/new-cougar-63
 * MIT License, Copyright (c) preet_7613 (Preet)
 */
import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../../config/site";
import { useContactModal } from "../contact/ContactModal";
import { GauasBrandLockup } from "../home/GauasMark";
import "../home/home-rebrand.css";

export function NotFoundPage() {
  const { openContactModal } = useContactModal();

  return (
    <div className="home-rebrand">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="gr-header gr-header--light">
        <div className="gr-container gr-header-inner">
          <Link className="gr-brand" to="/" aria-label="GAUAS home">
            <GauasBrandLockup variant="dark" markSize={26} />
          </Link>

          <nav className="gr-nav" aria-label="Primary navigation">
            <Link to="/product">Products</Link>
            <Link to="/#ecosystem">Ecosystem</Link>
            <Link to="/#infrastructure">Infrastructure</Link>
            <Link to="/#labs">Research &amp; Labs</Link>
            <Link to="/about">About</Link>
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
        </div>
      </header>

      <main id="main" className="gr-not-found">
        <div className="gr-container gr-not-found-inner">
          <div className="not-found-face" aria-hidden="true">
            <svg className="not-found-face__svg" viewBox="0 0 320 380">
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="25"
              >
                <g className="not-found-face__eyes" transform="translate(0,112.5)">
                  <g transform="translate(15,0)">
                    <polyline
                      className="not-found-face__eye-lid"
                      points="37,0 0,120 75,120"
                    />
                    <polyline
                      className="not-found-face__pupil"
                      points="55,120 55,155"
                      strokeDasharray="35 35"
                    />
                  </g>
                  <g transform="translate(230,0)">
                    <polyline
                      className="not-found-face__eye-lid"
                      points="37,0 0,120 75,120"
                    />
                    <polyline
                      className="not-found-face__pupil"
                      points="55,120 55,155"
                      strokeDasharray="35 35"
                    />
                  </g>
                </g>
                <rect
                  className="not-found-face__nose"
                  x="132.5"
                  y="112.5"
                  width="55"
                  height="155"
                  rx="4"
                  ry="4"
                />
                <g transform="translate(65,334)" strokeDasharray="102 102">
                  <path
                    className="not-found-face__mouth-left"
                    d="M 0 30 C 0 30 40 0 95 0"
                  />
                  <path
                    className="not-found-face__mouth-right"
                    d="M 95 0 C 150 0 190 30 190 30"
                  />
                </g>
              </g>
            </svg>
          </div>
          <h1 className="gr-not-found-title">This page isn’t here.</h1>
          <Link className="gr-btn-outline-dark" to="/">
            Return home
          </Link>
        </div>
      </main>

      <footer className="gr-footer">
        <div className="gr-container">
          <div className="gr-footer-bottom" style={{ paddingTop: 0 }}>
            <span>© {new Date().getFullYear()} GAUAS</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
