import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { demoEntities } from "../../clusterium/demo-fixture";

const City = lazy(() => import("../../clusterium/City"));
const PREVIEW_NAMES = new Set(["postgres-0", "redis-0", "kafka-0", "rabbitmq-0", "minio-0"]);
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function CardSkeleton() {
  return (
    <div className="gr-card-skeleton" aria-hidden="true">
      <div className="gr-skeleton gr-skeleton--blueprint" />
    </div>
  );
}

function Poster() {
  return (
    <div className="gr-blueprint-poster">
      <img
        src="/assets/products/clusterium-hero.webp"
        alt="Clusterium 3D Kubernetes island preview"
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    </div>
  );
}

export function ClusteriumBlueprintCard() {
  const hostRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);

    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.target === hostRef.current) {
                  setVisible(entry.isIntersecting);
                  if (entry.isIntersecting) setMounted(true);
                }
              }
            },
            { threshold: 0.08 },
          )
        : null;

    if (observer && hostRef.current) {
      observer.observe(hostRef.current);
    } else {
      setMounted(true);
      setVisible(true);
    }

    return () => {
      observer?.disconnect();
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const entities = useMemo(
    () =>
      demoEntities(0)
        .filter(
          (e) =>
            e.uid === "node-worker-east" ||
            e.uid.startsWith("pod-api-") ||
            PREVIEW_NAMES.has(e.name),
        )
        .map((e) => (e.kind === "Pod" && e.node_name ? { ...e, node_name: "worker-east" } : e)),
    [],
  );

  return (
    <div className="gr-clusterium-blueprint" ref={hostRef}>
      <svg
        className="gr-blueprint-ground"
        viewBox="0 0 744 530"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        <path
          className="gr-iso-grid"
          d="M40 440l95 55 535-309M40 400l165 95 465-269M40 360l235 135 395-229M40 320l305 175 325-189M56 473l460-265M126 495l460-265M196 495l460-265"
        />
      </svg>

      <svg
        className="gr-blueprint-lines"
        viewBox="0 0 744 530"
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
      >
        <g className="gr-blueprint-callout">
          <text x="32" y="54">POD = BUILDING</text>
          <path d="M32 67h73l67 58" />
          <circle cx="172" cy="125" r="3" />
        </g>
        <g className="gr-blueprint-callout">
          <path d="M712 456h-61l-44-25" />
          <circle cx="607" cy="431" r="3" />
          <text x="712" y="478" textAnchor="end">NODE = ISLAND</text>
        </g>
        <path d="M32 492v-28m0 28 24 14m-24-14-20 12" />
        <text x="36" y="461">Y</text>
        <text x="59" y="516">X</text>
      </svg>

      <div className="gr-blueprint-stage" aria-hidden="true">
        {mounted && !reduced ? (
          <Suspense fallback={<CardSkeleton />}>
            <City
              presentation="blueprint"
              autoOrbit={visible}
              entities={entities}
              selected="pod-api-v1"
              onSelect={() => {}}
              preferredMode="node"
              resourceKind="pod"
              podStarts={[]}
              podEnds={[]}
              baseline={0}
              telemetryLive={true}
              showTraffic={false}
            />
          </Suspense>
        ) : (
          <Poster />
        )}
      </div>
    </div>
  );
}
