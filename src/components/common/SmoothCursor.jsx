import { useEffect, useRef, useState } from "react";

const FINE_POINTER_QUERY = "(pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function SmoothCursor() {
  const cursorRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia(FINE_POINTER_QUERY);
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

    const updateEnabled = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    updateEnabled();
    finePointer.addEventListener("change", updateEnabled);
    reducedMotion.addEventListener("change", updateEnabled);

    return () => {
      finePointer.removeEventListener("change", updateEnabled);
      reducedMotion.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const styleEl = document.createElement("style");
    styleEl.textContent =
      "html.has-smooth-cursor, html.has-smooth-cursor * { cursor: none !important; }";
    document.head.appendChild(styleEl);
    document.documentElement.classList.add("has-smooth-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let currentAngle = 0;
    let currentScale = 1;
    let targetScale = 1;
    let visible = false;
    let rafId = 0;

    const lerp = (start, end, factor) => start + (end - start) * factor;

    const update = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX = lerp(currentX, targetX, 0.22);
      currentY = lerp(currentY, targetY, 0.22);
      currentScale = lerp(currentScale, targetScale, 0.25);

      const speed = Math.hypot(dx, dy);
      if (speed > 0.6) {
        const targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        let angleDiff = ((targetAngle - currentAngle + 540) % 360) - 180;
        currentAngle += angleDiff * 0.2;
      }

      if (cursorRef.current) {
        cursorRef.current.style.opacity = visible ? "1" : "0";
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${currentAngle}deg) scale(${currentScale})`;
      }

      rafId = requestAnimationFrame(update);
    };

    const INTERACTIVE_SELECTOR =
      'a, button, input, select, textarea, label, [role="button"], [tabindex]:not([tabindex="-1"]), .gr-uiverse-card, .gr-carousel-btn';

    const onMouseMove = (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const isInteractive = Boolean(
        target &&
          (target.closest(INTERACTIVE_SELECTOR) ||
            window.getComputedStyle(target).cursor === "pointer"),
      );

      if (isInteractive) {
        visible = false;
        document.documentElement.classList.remove("has-smooth-cursor");
      } else {
        visible = true;
        document.documentElement.classList.add("has-smooth-cursor");
      }

      targetX = event.clientX;
      targetY = event.clientY;
    };

    const onMouseDown = () => {
      targetScale = 0.85;
    };

    const onMouseUp = () => {
      targetScale = 1;
    };

    const onMouseLeave = () => {
      visible = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(update);

    return () => {
      document.documentElement.classList.remove("has-smooth-cursor");
      styleEl.remove();
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 9999,
        pointerEvents: "none",
        opacity: 0,
        willChange: "transform",
      }}
    >
      <svg
        width="28"
        height="30"
        viewBox="0 0 50 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M25 2L44 46L25 36L6 46L25 2Z"
          fill="#111111"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
