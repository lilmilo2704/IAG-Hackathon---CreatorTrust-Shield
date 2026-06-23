"use client";

import { PLATFORMS } from "@/lib/demo-data";

interface RadarProps {
  scanning: boolean;
  activatedCount: number; // how many platform nodes are lit
  threat: boolean; // highlight TikTok + threat travel
}

// Positions on a unit circle (cx/cy in a 0..100 viewBox, radius ~38).
const R = 38;
const CENTER = 50;

function nodePos(i: number, total: number) {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: CENTER + R * Math.cos(angle),
    y: CENTER + R * Math.sin(angle),
  };
}

export function MonitoringRadar({ scanning, activatedCount, threat }: RadarProps) {
  const tiktokIndex = PLATFORMS.indexOf("TikTok");

  return (
    <div className="radar-wrap" role="img" aria-label="Monitoring radar scanning public platforms">
      {/* animated layers */}
      {scanning && <div className="radar-sweep" aria-hidden />}
      {scanning && <div className="radar-pulse" aria-hidden />}

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {/* concentric circles */}
        {[12, 24, 36].map((r) => (
          <circle
            key={r}
            cx={CENTER}
            cy={CENTER}
            r={r}
            fill="none"
            stroke="rgba(34,211,238,0.18)"
            strokeWidth="0.3"
          />
        ))}
        {/* coordinate lines */}
        <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(34,211,238,0.12)" strokeWidth="0.3" />
        <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(34,211,238,0.12)" strokeWidth="0.3" />
        <line x1="22" y1="22" x2="78" y2="78" stroke="rgba(34,211,238,0.08)" strokeWidth="0.3" />
        <line x1="78" y1="22" x2="22" y2="78" stroke="rgba(34,211,238,0.08)" strokeWidth="0.3" />

        {/* connecting spokes to active nodes */}
        {PLATFORMS.map((p, i) => {
          const { x, y } = nodePos(i, PLATFORMS.length);
          const lit = i < activatedCount;
          return (
            <line
              key={`spoke-${p}`}
              x1={CENTER}
              y1={CENTER}
              x2={x}
              y2={y}
              stroke={lit ? "rgba(34,211,238,0.35)" : "rgba(148,163,184,0.08)"}
              strokeWidth="0.3"
            />
          );
        })}

        {/* threat travel path TikTok -> center */}
        {threat && tiktokIndex >= 0 && (
          <>
            {(() => {
              const { x, y } = nodePos(tiktokIndex, PLATFORMS.length);
              return (
                <circle
                  className="threat-travel"
                  r="1.4"
                  fill="#fb5a7e"
                  style={{ offsetPath: `path('M ${x} ${y} L ${CENTER} ${CENTER}')` } as React.CSSProperties}
                />
              );
            })()}
          </>
        )}

        {/* platform nodes */}
        {PLATFORMS.map((p, i) => {
          const { x, y } = nodePos(i, PLATFORMS.length);
          const lit = i < activatedCount;
          const isThreat = threat && i === tiktokIndex;
          return (
            <g key={p} className={lit ? "node-active" : ""}>
              <circle
                cx={x}
                cy={y}
                r={isThreat ? 2.6 : 1.8}
                fill={isThreat ? "#fb5a7e" : lit ? "#22d3ee" : "rgba(148,163,184,0.25)"}
              />
              {isThreat && (
                <circle cx={x} cy={y} r="3.6" fill="none" stroke="#fb5a7e" strokeWidth="0.4">
                  <animate attributeName="r" values="2.6;5;2.6" dur="1.4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.9;0;0.9" dur="1.4s" repeatCount="indefinite" />
                </circle>
              )}
            </g>
          );
        })}

        {/* central CreatorTrust node */}
        <circle cx={CENTER} cy={CENTER} r="4.5" fill="rgba(34,211,238,0.15)" stroke="#22d3ee" strokeWidth="0.5" />
        <circle cx={CENTER} cy={CENTER} r="1.8" fill="#22d3ee" />
      </svg>

      {/* platform labels (text alternative + visible) */}
      {PLATFORMS.map((p, i) => {
        const { x, y } = nodePos(i, PLATFORMS.length);
        const lit = i < activatedCount;
        const isThreat = threat && i === tiktokIndex;
        return (
          <span
            key={`label-${p}`}
            className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[0.6rem] font-semibold transition ${
              isThreat
                ? "text-[var(--critical)]"
                : lit
                  ? "text-[var(--monitoring)]"
                  : "text-[var(--text-muted)]"
            }`}
            style={{ left: `${x}%`, top: `${y + 6}%` }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
}
