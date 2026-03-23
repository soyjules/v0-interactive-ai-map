"use client";

import React, { useRef } from "react";
import type { GraphNode, GraphEdge } from "@/lib/graph-data";
import { DEFAULT_NODE_WIDTH, DEFAULT_NODE_HEIGHT } from "@/lib/graph-data";

interface EdgeLayerProps {
  edges: GraphEdge[];
  nodes: GraphNode[];
  selectedEdgeId: string | null;
  pendingSource: string | null;
  mousePos: { x: number; y: number } | null;
  onEdgeClick: (edgeId: string) => void;
}

/** Get the border-box center of a node (center of the card, not the anchor) */
function nodeCenter(n: GraphNode) {
  return { x: n.x, y: n.y };
}

/**
 * Compute the point on the node's bounding rect that is closest to `toward`.
 * This makes arrows attach to the edge of the card rather than its center.
 */
function nodeEdgePoint(n: GraphNode, toward: { x: number; y: number }) {
  const hw = (n.width ?? DEFAULT_NODE_WIDTH) / 2;
  const hh = (n.height ?? DEFAULT_NODE_HEIGHT) / 2;
  const dx = toward.x - n.x;
  const dy = toward.y - n.y;
  if (dx === 0 && dy === 0) return { x: n.x, y: n.y };

  // Clip ray from center to (toward) against the axis-aligned bounding box
  const tx = dx !== 0 ? hw / Math.abs(dx) : Infinity;
  const ty = dy !== 0 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: n.x + dx * t, y: n.y + dy * t };
}

function curvedPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number
): { d: string; midX: number; midY: number } {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;
  const bend = Math.min(dist * 0.2, 80);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const cpx = mx - (dy / dist) * bend;
  const cpy = my + (dx / dist) * bend;
  // Label positioned at ~40% along the bezier
  const labelX = 0.25 * x1 + 0.5 * cpx + 0.25 * x2;
  const labelY = 0.25 * y1 + 0.5 * cpy + 0.25 * y2 - 6;
  return { d: `M${x1},${y1} Q${cpx},${cpy} ${x2},${y2}`, midX: labelX, midY: labelY };
}

export function EdgeLayer({
  edges,
  nodes,
  selectedEdgeId,
  pendingSource,
  mousePos,
  onEdgeClick,
}: EdgeLayerProps) {
  const nodeMap = useRef<Record<string, GraphNode>>({});
  nodes.forEach((n) => (nodeMap.current[n.id] = n));

  return (
    <svg
      className="absolute inset-0 pointer-events-none overflow-visible"
      style={{ zIndex: 0, width: "100%", height: "100%" }}
    >
      <defs>
        {["normal", "dashed", "selected", "pending"].map((variant) => (
          <marker
            key={variant}
            id={`arrow-${variant}`}
            markerWidth="8"
            markerHeight="8"
            refX="7"
            refY="3"
            orient="auto"
          >
            <path
              d="M0,0 L0,6 L8,3 z"
              fill={
                variant === "selected"
                  ? "#60a5fa"
                  : variant === "pending"
                  ? "rgba(96,165,250,0.7)"
                  : variant === "dashed"
                  ? "rgba(148,163,184,0.28)"
                  : "rgba(148,163,184,0.55)"
              }
            />
          </marker>
        ))}
        <filter id="edge-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {edges.map((edge) => {
        const src = nodeMap.current[edge.source];
        const tgt = nodeMap.current[edge.target];
        if (!src || !tgt) return null;

        const isSelected = selectedEdgeId === edge.id;
        const tgtCenter = nodeCenter(tgt);
        const srcCenter = nodeCenter(src);
        const p1 = nodeEdgePoint(src, tgtCenter);
        const p2 = nodeEdgePoint(tgt, srcCenter);
        const { d, midX, midY } = curvedPath(p1.x, p1.y, p2.x, p2.y);

        const strokeColor = isSelected
          ? "#60a5fa"
          : edge.dashed
          ? "rgba(148,163,184,0.28)"
          : "rgba(148,163,184,0.5)";
        const markerId = isSelected ? "arrow-selected" : edge.dashed ? "arrow-dashed" : "arrow-normal";

        return (
          <g key={edge.id} style={{ pointerEvents: "visibleStroke" }}>
            {/* Invisible wider hit area */}
            <path
              d={d}
              fill="none"
              stroke="transparent"
              strokeWidth={16}
              style={{ cursor: "pointer", pointerEvents: "visibleStroke" }}
              onClick={() => onEdgeClick(edge.id)}
            />
            {/* Visual path */}
            <path
              d={d}
              fill="none"
              stroke={strokeColor}
              strokeWidth={isSelected ? 2 : 1.5}
              strokeDasharray={edge.dashed ? "6,4" : undefined}
              markerEnd={`url(#${markerId})`}
              style={{ filter: isSelected ? "url(#edge-glow)" : undefined }}
            />
            {/* Edge label */}
            {edge.label && (
              <>
                {/* Label background pill */}
                <rect
                  x={midX - edge.label.length * 2.8}
                  y={midY - 8}
                  width={edge.label.length * 5.6}
                  height={13}
                  rx="3"
                  fill="rgba(7,12,26,0.75)"
                  style={{ pointerEvents: "none" }}
                />
                <text
                  x={midX}
                  y={midY + 1.5}
                  textAnchor="middle"
                  fill={isSelected ? "rgba(147,197,253,0.9)" : "rgba(148,163,184,0.55)"}
                  fontSize={isSelected ? "10" : "9"}
                  fontFamily="var(--font-sans, sans-serif)"
                  letterSpacing="0.2"
                  style={{ pointerEvents: "none", userSelect: "none" }}
                >
                  {edge.label}
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* Pending connection preview */}
      {pendingSource && mousePos &&
        (() => {
          const src = nodeMap.current[pendingSource];
          if (!src) return null;
          const p1 = nodeEdgePoint(src, mousePos);
          const { d } = curvedPath(p1.x, p1.y, mousePos.x, mousePos.y);
          return (
            <path
              d={d}
              fill="none"
              stroke="rgba(96,165,250,0.7)"
              strokeWidth={1.5}
              strokeDasharray="6,3"
              markerEnd="url(#arrow-pending)"
            />
          );
        })()}
    </svg>
  );
}
