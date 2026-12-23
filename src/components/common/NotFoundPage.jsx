/*
 * From Uiverse.io by preet_7613 - https://uiverse.io/preet_7613/new-cougar-63
 * MIT License, Copyright (c) preet_7613 (Preet)
 */
import { Link } from "react-router-dom";
import { PageShell } from "./PageShell";

export function NotFoundPage() {
  return (
    <PageShell className="not-found">
      <section className="container">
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
        <p className="eyebrow dark">404</p>
        <h1>This page isn’t here.</h1>
        <p>The link may have moved, or the page may no longer exist.</p>
        <Link className="lime-button" to="/">Return home</Link>
      </section>
    </PageShell>
  );
}
