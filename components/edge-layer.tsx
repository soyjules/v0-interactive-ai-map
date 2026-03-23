"use client";

import React, { useRef, useCallback } from "react";
import type { GraphNode, GraphEdge } from "@/lib/graph-data";
import { CATEGORY_COLORS } from "@/lib/graph-data";

interface EdgeLayerProps {
  edges: GraphEdge[];
  nodes: GraphNode[];
  selectedEdgeId: string | null;
  pendingSource: string | null;
  mousePos: { x: number; y: number } | null;
  onEdgeClick: (edgeId: string) => void;
}

function getNodeCenter(nodes: GraphNode[], id: string) {
  const n = nodes.find((n) => n.id === id);
  return n ? { x: n.x, y: n.y } : { x: 0, y: 0 };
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
  const bend = dist * 0.18;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const cpx = mx - (dy / dist) * bend;
  const cpy = my + (dx / dist) * bend;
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
      className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
      style={{ zIndex: 0 }}
    >
      <defs>
        <marker
          id="arrow-normal"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(148,163,184,0.55)" />
        </marker>
        <marker
          id="arrow-dashed"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(148,163,184,0.28)" />
        </marker>
        <marker
          id="arrow-selected"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="#60a5fa" />
        </marker>
        <marker
          id="arrow-pending"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L0,6 L8,3 z" fill="rgba(96,165,250,0.7)" />
        </marker>
        <filter id="edge-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Existing edges */}
      {edges.map((edge) => {
        const src = nodeMap.current[edge.source];
        const tgt = nodeMap.current[edge.target];
        if (!src || !tgt) return null;

        const isSelected = selectedEdgeId === edge.id;
        const { d, midX, midY } = curvedPath(src.x, src.y, tgt.x, tgt.y);
        const srcColor = CATEGORY_COLORS[src.category];
        const strokeColor = isSelected
          ? "#60a5fa"
          : edge.dashed
          ? "rgba(148,163,184,0.28)"
          : "rgba(148,163,184,0.5)";

        return (
          <g key={edge.id} style={{ pointerEvents: "visibleStroke" }}>
            {/* Invisible hit area */}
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
              markerEnd={
                isSelected
                  ? "url(#arrow-selected)"
                  : edge.dashed
                  ? "url(#arrow-dashed)"
                  : "url(#arrow-normal)"
              }
              style={{ filter: isSelected ? "url(#edge-glow)" : undefined }}
            />
            {/* Edge label */}
            {edge.label && (
              <text
                x={midX}
                y={midY}
                textAnchor="middle"
                fill={isSelected ? "rgba(147,197,253,0.9)" : "rgba(148,163,184,0.5)"}
                fontSize={isSelected ? "10" : "9"}
                fontFamily="var(--font-geist-sans, sans-serif)"
                letterSpacing="0.2"
                style={{ pointerEvents: "none", userSelect: "none" }}
              >
                {edge.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Pending connection line */}
      {pendingSource && mousePos && (() => {
        const src = nodeMap.current[pendingSource];
        if (!src) return null;
        const { d } = curvedPath(src.x, src.y, mousePos.x, mousePos.y);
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
