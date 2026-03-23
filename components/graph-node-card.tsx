"use client";

import React, { useRef, useCallback, useState } from "react";
import type { GraphNode, NodeCategory } from "@/lib/graph-data";
import { CATEGORY_COLORS, CATEGORY_LABELS, DEFAULT_NODE_WIDTH, DEFAULT_NODE_HEIGHT } from "@/lib/graph-data";
import { cn } from "@/lib/utils";

interface GraphNodeCardProps {
  node: GraphNode;
  isSelected: boolean;
  isPendingSource: boolean;
  isPendingTarget: boolean;
  onSelect: (id: string) => void;
  onDragEnd: (id: string, x: number, y: number) => void;
  onResize: (id: string, width: number, height: number) => void;
  onPendingClick: (id: string) => void;
  zoom: number;
}

export function GraphNodeCard({
  node,
  isSelected,
  isPendingSource,
  isPendingTarget,
  onSelect,
  onDragEnd,
  onResize,
  onPendingClick,
  zoom,
}: GraphNodeCardProps) {
  const color = CATEGORY_COLORS[node.category];
  const nodeWidth = node.width ?? DEFAULT_NODE_WIDTH;
  const nodeHeight = node.height ?? DEFAULT_NODE_HEIGHT;

  const isDragging = useRef(false);
  const isResizing = useRef(false);
  const dragStart = useRef({ mouseX: 0, mouseY: 0, nodeX: 0, nodeY: 0 });
  const resizeStart = useRef({ mouseX: 0, mouseY: 0, w: nodeWidth, h: nodeHeight, handle: "" });

  // ── Drag ──────────────────────────────────────────────────────────────────
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      if (e.shiftKey) return;
      // Don't drag when clicking the resize handle
      if ((e.target as HTMLElement).dataset.resize) return;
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
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) isDragging.current = true;
        if (isDragging.current) {
          onDragEnd(node.id, dragStart.current.nodeX + dx / zoom, dragStart.current.nodeY + dy / zoom);
        }
      };

      const handleMouseUp = () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
        if (!isDragging.current) {
          if (isPendingTarget) onPendingClick(node.id);
          else onSelect(node.id);
        }
        isDragging.current = false;
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [node, onSelect, onDragEnd, onPendingClick, isPendingTarget, zoom]
  );

  // ── Resize ────────────────────────────────────────────────────────────────
  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent, handle: string) => {
      e.stopPropagation();
      e.preventDefault();
      isResizing.current = true;
      resizeStart.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        w: nodeWidth,
        h: nodeHeight,
        handle,
      };

      const handleMouseMove = (ev: MouseEvent) => {
        const dx = (ev.clientX - resizeStart.current.mouseX) / zoom;
        const dy = (ev.clientY - resizeStart.current.mouseY) / zoom;
        const { w, h, handle } = resizeStart.current;
        let newW = w;
        let newH = h;

        if (handle === "se") { newW = w + dx; newH = h + dy; }
        else if (handle === "e") { newW = w + dx; }
        else if (handle === "s") { newH = h + dy; }
        else if (handle === "sw") { newW = w - dx; newH = h + dy; }

        onResize(node.id, Math.max(120, newW), Math.max(48, newH));
      };

      const handleMouseUp = () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
        isResizing.current = false;
      };

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    },
    [node.id, nodeWidth, nodeHeight, onResize, zoom]
  );

  const style: React.CSSProperties = {
    position: "absolute",
    left: node.x - nodeWidth / 2,
    top: node.y - nodeHeight / 2,
    width: nodeWidth,
    height: nodeHeight,
    cursor: isPendingTarget ? "crosshair" : "grab",
    zIndex: isSelected ? 20 : 10,
    userSelect: "none",
  };

  return (
    <div style={style} onMouseDown={handleMouseDown}>
      {/* Selection / source glow */}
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

      {/* Card body */}
      <div
        className={cn(
          "relative rounded-lg border transition-all duration-150",
          "flex flex-col justify-center px-3 py-2.5 gap-0.5 overflow-hidden",
          isSelected
            ? "border-opacity-60 bg-opacity-20"
            : "border-opacity-20 bg-opacity-10 hover:border-opacity-40"
        )}
        style={{
          width: "100%",
          height: "100%",
          background: isSelected ? `${color}18` : `rgba(15, 20, 35, 0.82)`,
          borderColor: isSelected ? color : `${color}55`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        {/* Category label */}
        <div className="flex items-center gap-1.5 mb-0.5 flex-shrink-0">
          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
          <span
            className="text-[9px] font-medium uppercase tracking-widest truncate"
            style={{ color: `${color}cc` }}
          >
            {CATEGORY_LABELS[node.category]}
          </span>
        </div>

        {/* Title */}
        <span
          className="text-[12px] font-semibold leading-snug text-pretty line-clamp-3 flex-shrink-0"
          style={{ color: isSelected ? "#f1f5f9" : "#cbd5e1", letterSpacing: "0.01em" }}
        >
          {node.title}
        </span>

        {/* Description preview — only shows when node is tall enough */}
        {nodeHeight >= 110 && (
          <p
            className="text-[10px] leading-relaxed mt-1 overflow-hidden"
            style={{
              color: "rgba(148,163,184,0.6)",
              display: "-webkit-box",
              WebkitLineClamp: Math.max(2, Math.floor((nodeHeight - 80) / 16)),
              WebkitBoxOrient: "vertical",
            }}
          >
            {node.description}
          </p>
        )}
      </div>

      {/* Resize handles — only visible when selected */}
      {isSelected && (
        <>
          {/* SE corner */}
          <div
            data-resize="se"
            onMouseDown={(e) => handleResizeMouseDown(e, "se")}
            className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize flex items-end justify-end pr-0.5 pb-0.5"
            style={{ zIndex: 30 }}
          >
            <svg width="8" height="8" viewBox="0 0 8 8" style={{ pointerEvents: "none" }}>
              <path d="M1,7 L7,7 L7,1" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          {/* E edge */}
          <div
            data-resize="e"
            onMouseDown={(e) => handleResizeMouseDown(e, "e")}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-8 cursor-e-resize"
            style={{ zIndex: 30 }}
          />
          {/* S edge */}
          <div
            data-resize="s"
            onMouseDown={(e) => handleResizeMouseDown(e, "s")}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-2 w-8 cursor-s-resize"
            style={{ zIndex: 30 }}
          />
        </>
      )}
    </div>
  );
}
