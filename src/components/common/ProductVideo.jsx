import { useEffect, useRef, useState } from "react";

export function ProductVideo({ src, poster, alt, width, height, className }) {
  const videoRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.15 });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [reducedMotion, failed]);

  if (reducedMotion || failed) {
    return <img className={className} src={poster} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
  }
  return <video ref={videoRef} className={className} src={src} poster={poster} aria-label={alt} width={width} height={height} muted loop playsInline preload="metadata" onError={() => setFailed(true)} />;
}
