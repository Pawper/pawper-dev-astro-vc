import React from "react";
import type { Project } from "../../types";

const STATUS_COLOR: Record<Project["status"], string> = {
  live: "var(--acc-green)",
  ongoing: "var(--acc-amber)",
  archived: "var(--ink-mute)",
};

const STATUS_FALLBACK: Record<Project["status"], string> = {
  live: "Live",
  ongoing: "In development",
  archived: "Archived",
};

interface CXStatusPillProps {
  p: Project;
  size?: "sm" | "md";
  style?: React.CSSProperties;
  /** Show only the first " · "-separated clause of the label (for cards). */
  short?: boolean;
}

/** A small monospace status readout with a coloured dot: green for live, amber for
 *  in development, muted for archived. Reads `statusLabel` when present, else the
 *  generic word for the status. */
export default function CXStatusPill({ p, size = "sm", style, short = false }: CXStatusPillProps) {
  const color = STATUS_COLOR[p.status] ?? "var(--ink-mute)";
  const full = p.statusLabel ?? STATUS_FALLBACK[p.status] ?? p.status;
  const label = short ? full.split(" · ")[0] : full;
  return (
    <span className="pw-mono cx-status-pill" style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      fontSize: size === "sm" ? 10 : 11, lineHeight: 1.2,
      letterSpacing: "0.06em", textTransform: "uppercase",
      color: "var(--ink-soft)", whiteSpace: short ? "nowrap" : "normal", minWidth: 0,
      ...style,
    }}>
      <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: 999, background: color, flexShrink: 0, boxShadow: `0 0 6px ${color}` }} />
      <span style={short ? { overflow: "hidden", textOverflow: "ellipsis" } : undefined}>{label}</span>
    </span>
  );
}
