/**
 * Approved GAUAS SVG mark — preserves exact original geometry from gauas-logo-original.svg.
 * Do not modify path coordinates or curves.
 */
export function GauasMark({ size = 28, variant = "dark", plate = false, className = "" }) {
  const fill = variant === "light" ? "#F5F5F3" : "#0A0A0A";
  const plateBg = variant === "light" ? "#1C1C1C" : "#F5F5F3";

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {plate && <rect width="180" height="180" rx="6" fill={plateBg} />}
      <g fill={fill}>
        <path
          d="M64 25 Q64 10 82 10 H160 V25 Q160 43 142 43 H64Z"
          transform="translate(-7 13)"
        />
        <path d="M57 56 H42 Q24 56 24 74 V137 Q24 155 42 155 H106 Q123 155 123 137 V122 H57Z" />
        <path d="M73 89 Q73 72 90 72 H153 V104 Q153 122 136 122 H123 V105 H73Z" />
      </g>
    </svg>
  );
}

export function GauasBrandLockup({ variant = "dark", markSize = 26 }) {
  return (
    <span className={`gr-brand-lockup gr-brand-lockup--${variant}`}>
      <GauasMark size={markSize} variant={variant} />
      <span className="gr-brand-wordmark">GAUAS</span>
    </span>
  );
}

/**
 * Modular brand artwork derived directly from the 3 geometric modules of the GAUAS logo.
 * Used for products without public screenshots yet — no fake UI, no stock illustrations.
 */
export function ProductBrandPlate({ variant = "muse" }) {
  if (variant === "muse") {
    return (
      <svg
        className="gr-brand-plate"
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Muse2API geometric brand graphic"
      >
        <rect width="640" height="400" fill="#111111" />
        <g stroke="#242424" strokeWidth="1">
          <line x1="160" y1="0" x2="160" y2="400" />
          <line x1="320" y1="0" x2="320" y2="400" />
          <line x1="480" y1="0" x2="480" y2="400" />
          <line x1="0" y1="133" x2="640" y2="133" />
          <line x1="0" y1="266" x2="640" y2="266" />
        </g>
        {/* Repeated top-bar logo module forming a routing gateway rhythm */}
        <g transform="translate(88 92) scale(1.45)" fill="#F5F5F3">
          <path d="M64 25 Q64 10 82 10 H160 V25 Q160 43 142 43 H64Z" />
        </g>
        <g transform="translate(152 162) scale(1.45)" fill="#383838">
          <path d="M64 25 Q64 10 82 10 H160 V25 Q160 43 142 43 H64Z" />
        </g>
        <g transform="translate(216 232) scale(1.45)" fill="#F5F5F3">
          <path d="M64 25 Q64 10 82 10 H160 V25 Q160 43 142 43 H64Z" />
        </g>
        <text
          x="32"
          y="368"
          fill="#888888"
          fontSize="12"
          fontFamily="Inter, Helvetica Neue, sans-serif"
          letterSpacing="0.14em"
        >
          AI GATEWAY / INFERENCE ROUTING
        </text>
      </svg>
    );
  }

  if (variant === "cloud") {
    return (
      <svg
        className="gr-brand-plate"
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Gauas Cloud geometric brand graphic"
      >
        <rect width="640" height="400" fill="#EAEAE7" />
        <g stroke="#D5D5D0" strokeWidth="1">
          <line x1="128" y1="0" x2="128" y2="400" />
          <line x1="256" y1="0" x2="256" y2="400" />
          <line x1="384" y1="0" x2="384" y2="400" />
          <line x1="512" y1="0" x2="512" y2="400" />
          <line x1="0" y1="200" x2="640" y2="200" />
        </g>
        {/* Modular structural brackets derived from logo module 2 */}
        <g transform="translate(110 48) scale(1.75)" fill="#0A0A0A">
          <path d="M57 56 H42 Q24 56 24 74 V137 Q24 155 42 155 H106 Q123 155 123 137 V122 H57Z" />
        </g>
        <g transform="translate(274 22) scale(1.75)" fill="#1C1C1C" opacity="0.16">
          <path d="M73 89 Q73 72 90 72 H153 V104 Q153 122 136 122 H123 V105 H73Z" />
        </g>
        <g transform="translate(274 78) scale(1.75)" fill="#0A0A0A">
          <path d="M73 89 Q73 72 90 72 H153 V104 Q153 122 136 122 H123 V105 H73Z" />
        </g>
        <text
          x="32"
          y="368"
          fill="#595959"
          fontSize="12"
          fontFamily="Inter, Helvetica Neue, sans-serif"
          letterSpacing="0.14em"
        >
          COMPUTE / DISTRIBUTED INFRASTRUCTURE
        </text>
      </svg>
    );
  }

  return (
    <svg
      className="gr-brand-plate"
      viewBox="0 0 640 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Meadow Studio geometric brand graphic"
    >
      <rect width="640" height="400" fill="#181818" />
      <g stroke="#292929" strokeWidth="1">
        <line x1="160" y1="0" x2="160" y2="400" />
        <line x1="320" y1="0" x2="320" y2="400" />
        <line x1="480" y1="0" x2="480" y2="400" />
        <line x1="0" y1="100" x2="640" y2="100" />
        <line x1="0" y1="200" x2="640" y2="200" />
        <line x1="0" y1="300" x2="640" y2="300" />
      </g>
      {/* Symmetric cellular grid composed of logo modules */}
      <g transform="translate(150 68) scale(0.92)" fill="#F5F5F3">
        <path d="M64 25 Q64 10 82 10 H160 V25 Q160 43 142 43 H64Z" transform="translate(-7 13)" />
        <path d="M57 56 H42 Q24 56 24 74 V137 Q24 155 42 155 H106 Q123 155 123 137 V122 H57Z" />
      </g>
      <g transform="translate(324 156) scale(0.92)" fill="#F5F5F3" opacity="0.28">
        <path d="M73 89 Q73 72 90 72 H153 V104 Q153 122 136 122 H123 V105 H73Z" />
      </g>
      <g transform="translate(324 68) scale(0.92)" fill="#E5E5E3">
        <path d="M73 89 Q73 72 90 72 H153 V104 Q153 122 136 122 H123 V105 H73Z" />
      </g>
      <text
        x="32"
        y="368"
        fill="#888888"
        fontSize="12"
        fontFamily="Inter, Helvetica Neue, sans-serif"
        letterSpacing="0.14em"
      >
        RESEARCH &amp; LABS / SIMULATION
      </text>
    </svg>
  );
}
