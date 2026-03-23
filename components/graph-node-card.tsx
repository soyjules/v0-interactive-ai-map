"use client";

import React, { useRef, useCallback } from "react";
import type { GraphNode, NodeCategory } from "@/lib/graph-data";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "@/lib/graph-data";
import { cn } from "@/lib/utils";

interface GraphNodeCardProps {
  node: GraphNode;
  isSelected: boolean;
  isPendingSource: boolean;
  isPendingTarget: boolean;
  onSelect: (id: string) => void;
  onDragEnd: (id: string, x: number, y: number) => void;
  onPendingClick: (id: string) => void;
  zoom: number;
  pan: { x: number; y: number };
}

const CATEGORY_ICONS: Record<NodeCategory, string> = {
  foundation: "◈",
  concept:    "◉",
  milestone:  "◆",
  company:    "▣",
  model:      "◎",
  debate:     "◇",
  branch:     "⬡",
  person:     "◐",
};

export function GraphNodeCard({
  node,
  isSelected,
  isPendingSource,
  isPendingTarget,
  onSelect,
  onDragEnd,
  onPendingClick,
  zoom,
  pan,
}: GraphNodeCardProps) {
  const color = CATEGORY_COLORS[node.category];
  const isDragging = useRef(false);
  const dragStart = useRef({ mouseX: 0, mouseY: 0, nodeX: 0, nodeY: 0 });

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      if (e.shiftKey) return; // shift is for canvas pan
      e.stopPropagation();
      isDragging.current = false;
      dragStart.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        nodeX: node.x,
        nodeY: node.y,
      };

      const handleMouseMove = (ev: MouseEvent) => {
        const dx = ev.clientX - dragStart.current.mouseX;
        const dy = ev.clientY - dragStart.current.mouseY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          isDragging.current = true;
        }
        if (isDragging.current) {
          const newX = dragStart.current.nodeX + dx / zoom;
          const newY = dragStart.current.nodeY + dy / zoom;
          onDragEnd(node.id, newX, newY);
        }
      };

      const handleMouseUp = () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
        if (!isDragging.current) {
          if (isPendingTarget) {
            onPendingClick(node.id);
          } else {
            onSelect(node.id);
          }
        }
        isDragging.current = false;
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [node, onSelect, onDragEnd, onPendingClick, isPendingTarget, zoom]
  );

  const nodeWidth = 160;
  const nodeHeight = 52;

  const style: React.CSSProperties = {
    position: "absolute",
    left: node.x - nodeWidth / 2,
    top: node.y - nodeHeight / 2,
    width: nodeWidth,
    cursor: isPendingTarget ? "crosshair" : "grab",
    zIndex: isSelected ? 20 : 10,
    userSelect: "none",
  };

  return (
    <div style={style} onMouseDown={handleMouseDown}>
      {/* Glow ring when selected or pending */}
      {(isSelected || isPendingSource) && (
        <div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            boxShadow: isPendingSource
              ? `0 0 0 2px rgba(96,165,250,0.8), 0 0 24px rgba(96,165,250,0.3)`
              : `0 0 0 1.5px ${color}, 0 0 20px ${color}44`,
            borderRadius: 8,
          }}
        />
      )}
      {isPendingTarget && (
        <div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            boxShadow: `0 0 0 2px rgba(96,165,250,0.6), 0 0 16px rgba(96,165,250,0.2)`,
            borderRadius: 8,
          }}
        />
      )}

      <div
        className={cn(
          "relative rounded-lg border transition-all duration-150",
          "flex flex-col justify-center px-3 py-2.5 gap-0.5",
          isSelected
            ? "border-opacity-60 bg-opacity-20"
            : "border-opacity-20 bg-opacity-10 hover:border-opacity-40"
        )}
        style={{
          height: nodeHeight,
          background: isSelected
            ? `${color}18`
            : `rgba(15, 20, 35, 0.82)`,
          borderColor: isSelected ? color : `${color}55`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        {/* Category dot */}
        <div className="flex items-center gap-1.5 mb-0.5">
          <div
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ background: color }}
          />
          <span
            className="text-[9px] font-medium uppercase tracking-widest"
            style={{ color: `${color}cc` }}
          >
            {CATEGORY_LABELS[node.category]}
          </span>
        </div>
        {/* Title */}
        <span
          className="text-[12px] font-semibold leading-tight text-pretty"
          style={{
            color: isSelected ? "#f1f5f9" : "#cbd5e1",
            letterSpacing: "0.01em",
          }}
        >
          {node.title}
        </span>
      </div>
    </div>
  );
}
