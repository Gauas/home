import { useEffect, useRef, useState } from "react";
import { ArrowDownRight } from "lucide-react";
import { HERO_VIDEO_SOURCES } from "../../config/site";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function HeroBrandStage() {
  const videoRef = useRef(null);
  const [motionAllowed, setMotionAllowed] = useState(
    () => typeof window !== "undefined" && !window.matchMedia(REDUCED_MOTION_QUERY).matches,
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => {
      const allowed = !media.matches;
      setMotionAllowed(allowed);
      if (!allowed) setIsPlaying(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      className={`gr-hero ${motionAllowed && isPlaying ? "is-animating" : "is-paused"}`}
      id="top"
      aria-label="Gauas overview"
    >
      <div className="gr-hero-canvas" aria-hidden="true">
        {motionAllowed && !videoFailed ? (
          <video
            ref={videoRef}
            className="gr-hero-svg"
            style={{ objectFit: "cover" }}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/assets/gauas-hero-poster.webp"
            onError={() => setVideoFailed(true)}
          >
            <source src={HERO_VIDEO_SOURCES.webm} type="video/webm" />
            <source src={HERO_VIDEO_SOURCES.mp4} type="video/mp4" />
          </video>
        ) : (
          <img
            className="gr-hero-svg"
            style={{ objectFit: "cover" }}
            src="/assets/gauas-hero-poster.webp"
            alt=""
          />
        )}
        <div className="gr-hero-scrim" />
      </div>

      {/* Unified foreground typography */}
      <div className="gr-container gr-hero-content">
        <div className="gr-hero-copy">
          <h1 className="gr-hero-title">
            Software, infrastructure and research.
          </h1>
          <p className="gr-hero-desc">
            Gauas develops software products, technology infrastructure and
            experimental projects.
          </p>
          <div className="gr-hero-actions">
            <a className="gr-btn-light" href="#products">
              Explore products
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
            <a className="gr-btn-ghost-light" href="#ecosystem">
              Ecosystem
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
