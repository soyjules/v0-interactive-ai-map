"use client";

import React, { useState, useCallback, useRef, useEffect } from "react";
import type { GraphNode, GraphEdge } from "@/lib/graph-data";
import { initialNodes, initialEdges } from "@/lib/graph-data";
import { EdgeLayer } from "@/components/edge-layer";
import { GraphNodeCard } from "@/components/graph-node-card";
import { SidePanel } from "@/components/side-panel";
import { AddNodeModal } from "@/components/add-node-modal";
import { Toolbar } from "@/components/toolbar";
import { Legend } from "@/components/legend";
import { useCanvasInteraction } from "@/hooks/use-canvas-interaction";
import { cn } from "@/lib/utils";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function AIGraphCanvas() {
  const [nodes, setNodes] = useState<GraphNode[]>(initialNodes);
  const [edges, setEdges] = useState<GraphEdge[]>(initialEdges);
  const [zoom, setZoom] = useState(0.55);
  const [pan, setPan] = useState({ x: 80, y: 80 });
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [pendingSource, setPendingSource] = useState<string | null>(null);
  const [isLinkMode, setIsLinkMode] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [isPanningCanvas, setIsPanningCanvas] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const lastPanMouse = useRef({ x: 0, y: 0 });
  const panRef = useRef(pan);
  const zoomRef = useRef(zoom);
  useEffect(() => { panRef.current = pan; }, [pan]);
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? null;
  const selectedEdge = edges.find((e) => e.id === selectedEdgeId) ?? null;

  // Compute canvas-space mouse position
  const clientToCanvas = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (clientX - rect.left - panRef.current.x) / zoomRef.current,
      y: (clientY - rect.top - panRef.current.y) / zoomRef.current,
    };
  }, []);

  // Canvas interactions
  const { onWheel } = useCanvasInteraction({
    zoom,
    pan,
    onZoomChange: setZoom,
    onPanChange: setPan,
  });

  const handleCanvasMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.button === 0 && !e.shiftKey && !isLinkMode) {
        // Only start panning if clicking on bg (not a node)
        const target = e.target as HTMLElement;
        if (target === e.currentTarget || target.tagName === "svg" || target.tagName === "rect") {
          setIsPanningCanvas(true);
          lastPanMouse.current = { x: e.clientX, y: e.clientY };
        }
      }
      if ((e.button === 1 || e.shiftKey) && e.button !== 2) {
        setIsPanningCanvas(true);
        lastPanMouse.current = { x: e.clientX, y: e.clientY };
        e.preventDefault();
      }
    },
    [isLinkMode]
  );

  const handleCanvasMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isPanningCanvas) {
        const dx = e.clientX - lastPanMouse.current.x;
        const dy = e.clientY - lastPanMouse.current.y;
        lastPanMouse.current = { x: e.clientX, y: e.clientY };
        setPan((p) => ({ x: p.x + dx, y: p.y + dy }));
      }
      if (pendingSource) {
        setMousePos(clientToCanvas(e.clientX, e.clientY));
      }
    },
    [isPanningCanvas, pendingSource, clientToCanvas]
  );

  const handleCanvasMouseUp = useCallback(() => {
    setIsPanningCanvas(false);
  }, []);

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement;
      const onBg = target === e.currentTarget || target.tagName === "svg" || target.tagName === "rect";
      if (onBg) {
        setSelectedNodeId(null);
        setSelectedEdgeId(null);
        if (isLinkMode || pendingSource) {
          setPendingSource(null);
          setIsLinkMode(false);
        }
      }
    },
    [isLinkMode, pendingSource]
  );

  // Node interactions
  const handleSelectNode = useCallback(
    (id: string) => {
      if (isLinkMode || pendingSource) {
        if (!pendingSource) {
          setPendingSource(id);
          setSelectedNodeId(null);
          setSelectedEdgeId(null);
        } else if (pendingSource !== id) {
          // Create edge
          const newEdge: GraphEdge = {
            id: `e-${uid()}`,
            source: pendingSource,
            target: id,
            label: "",
            dashed: false,
          };
          setEdges((prev) => [...prev, newEdge]);
          setSelectedEdgeId(newEdge.id);
          setPendingSource(null);
          setIsLinkMode(false);
          setSelectedNodeId(null);
        }
      } else {
        setSelectedNodeId(id);
        setSelectedEdgeId(null);
      }
    },
    [isLinkMode, pendingSource]
  );

  const handlePendingClick = useCallback(
    (targetId: string) => {
      if (pendingSource && pendingSource !== targetId) {
        const newEdge: GraphEdge = {
          id: `e-${uid()}`,
          source: pendingSource,
          target: targetId,
          label: "",
          dashed: false,
        };
        setEdges((prev) => [...prev, newEdge]);
        setSelectedEdgeId(newEdge.id);
        setPendingSource(null);
        setIsLinkMode(false);
        setSelectedNodeId(null);
      }
    },
    [pendingSource]
  );

  const handleDragEnd = useCallback((id: string, x: number, y: number) => {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x, y } : n)));
  }, []);

  // Edge interactions
  const handleEdgeClick = useCallback((edgeId: string) => {
    setSelectedEdgeId(edgeId);
    setSelectedNodeId(null);
  }, []);

  // CRUD
  const handleUpdateNode = useCallback((updated: GraphNode) => {
    setNodes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
  }, []);

  const handleDeleteNode = useCallback((id: string) => {
    setNodes((prev) => prev.filter((n) => n.id !== id));
    setEdges((prev) => prev.filter((e) => e.source !== id && e.target !== id));
    setSelectedNodeId(null);
  }, []);

  const handleUpdateEdge = useCallback((updated: GraphEdge) => {
    setEdges((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
  }, []);

  const handleDeleteEdge = useCallback((id: string) => {
    setEdges((prev) => prev.filter((e) => e.id !== id));
    setSelectedEdgeId(null);
  }, []);

  const handleAddNode = useCallback(
    (partial: Omit<GraphNode, "id">) => {
      const newNode: GraphNode = { ...partial, id: `node-${uid()}` };
      setNodes((prev) => [...prev, newNode]);
      setSelectedNodeId(newNode.id);
    },
    []
  );

  const handleStartLink = useCallback((id: string) => {
    setPendingSource(id);
    setIsLinkMode(true);
    setSelectedNodeId(null);
    setSelectedEdgeId(null);
  }, []);

  const handleToggleLinkMode = useCallback(() => {
    if (isLinkMode || pendingSource) {
      setIsLinkMode(false);
      setPendingSource(null);
    } else {
      setIsLinkMode(true);
    }
  }, [isLinkMode, pendingSource]);

  // Viewport helpers
  const handleZoomIn = () => setZoom((z) => Math.min(3, z * 1.25));
  const handleZoomOut = () => setZoom((z) => Math.max(0.15, z * 0.8));
  const handleFitView = useCallback(() => {
    if (!containerRef.current || nodes.length === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const xs = nodes.map((n) => n.x);
    const ys = nodes.map((n) => n.y);
    const minX = Math.min(...xs) - 120;
    const maxX = Math.max(...xs) + 120;
    const minY = Math.min(...ys) - 80;
    const maxY = Math.max(...ys) + 80;
    const graphW = maxX - minX;
    const graphH = maxY - minY;
    const scaleX = rect.width / graphW;
    const scaleY = rect.height / graphH;
    const newZoom = Math.max(0.15, Math.min(1.5, Math.min(scaleX, scaleY) * 0.9));
    setPan({
      x: (rect.width - graphW * newZoom) / 2 - minX * newZoom,
      y: (rect.height - graphH * newZoom) / 2 - minY * newZoom,
    });
    setZoom(newZoom);
  }, [nodes]);

  const handleReset = useCallback(() => {
    setZoom(0.55);
    setPan({ x: 80, y: 80 });
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "n" || e.key === "N") setShowAddModal(true);
      if (e.key === "l" || e.key === "L") handleToggleLinkMode();
      if (e.key === "Escape") {
        setSelectedNodeId(null);
        setSelectedEdgeId(null);
        setPendingSource(null);
        setIsLinkMode(false);
      }
      if ((e.key === "Delete" || e.key === "Backspace") && !e.shiftKey) {
        if (selectedNodeId) handleDeleteNode(selectedNodeId);
        if (selectedEdgeId) handleDeleteEdge(selectedEdgeId);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleToggleLinkMode, selectedNodeId, selectedEdgeId, handleDeleteNode, handleDeleteEdge]);

  const canvasCenter = {
    x: (containerRef.current ? containerRef.current.clientWidth / 2 - pan.x : 400) / zoom,
    y: (containerRef.current ? containerRef.current.clientHeight / 2 - pan.y : 300) / zoom,
  };

  const hasPendingOrLink = isLinkMode || !!pendingSource;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#070c1a] font-sans">
      {/* Starfield background */}
      <StarField />

      {/* Header bar */}
      <header
        className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-3.5"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-7 h-7 rounded-md"
            style={{ background: "rgba(96,165,250,0.15)", border: "1px solid rgba(96,165,250,0.3)" }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="2.5" fill="#60a5fa" />
              <circle cx="2" cy="2" r="1.5" fill="#60a5fa" opacity="0.6" />
              <circle cx="12" cy="2" r="1.5" fill="#60a5fa" opacity="0.6" />
              <circle cx="2" cy="12" r="1.5" fill="#60a5fa" opacity="0.6" />
              <circle cx="12" cy="12" r="1.5" fill="#60a5fa" opacity="0.6" />
              <line x1="4" y1="4" x2="5.5" y2="5.5" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5" />
              <line x1="10" y1="4" x2="8.5" y2="5.5" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5" />
              <line x1="4" y1="10" x2="5.5" y2="8.5" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5" />
              <line x1="10" y1="10" x2="8.5" y2="8.5" stroke="#60a5fa" strokeWidth="0.8" opacity="0.5" />
            </svg>
          </div>
          <div>
            <div className="text-[13px] font-semibold text-slate-200 tracking-tight">
              AI Knowledge Graph
            </div>
            <div className="text-[10px] text-slate-600 tracking-wide">
              History · Concepts · Companies · Debates
            </div>
          </div>
        </div>

        <Toolbar
          zoom={zoom}
          isLinkMode={hasPendingOrLink}
          onAddNode={() => setShowAddModal(true)}
          onToggleLinkMode={handleToggleLinkMode}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
          onFitView={handleFitView}
          onReset={handleReset}
        />

        <div className="text-[10px] text-slate-600 tracking-widest uppercase hidden lg:block">
          {nodes.length} nodes · {edges.length} connections
        </div>
      </header>

      {/* Status bar for pending link */}
      {hasPendingOrLink && (
        <div
          className="absolute top-[60px] left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-medium"
          style={{
            background: "rgba(30, 50, 90, 0.9)",
            border: "1px solid rgba(96,165,250,0.4)",
            color: "#93c5fd",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          {pendingSource
            ? `Click a target node to connect from "${nodes.find((n) => n.id === pendingSource)?.title ?? pendingSource}"`
            : "Click a source node to start a connection"}
          <button
            className="ml-2 text-blue-400/60 hover:text-blue-400 transition-colors"
            onClick={() => { setPendingSource(null); setIsLinkMode(false); }}
          >
            Cancel
          </button>
        </div>
      )}

      {/* Canvas */}
      <div
        ref={containerRef}
        className="absolute inset-0 pt-[56px]"
        style={{ cursor: isPanningCanvas ? "grabbing" : hasPendingOrLink ? "crosshair" : "default" }}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseUp}
        onClick={handleCanvasClick}
        onWheel={(e) => { e.preventDefault(); onWheel(e); }}
      >
        {/* Transformed canvas world */}
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "0 0",
            position: "absolute",
            inset: 0,
          }}
        >
          {/* Edge layer (SVG) */}
          <EdgeLayer
            edges={edges}
            nodes={nodes}
            selectedEdgeId={selectedEdgeId}
            pendingSource={pendingSource}
            mousePos={mousePos}
            onEdgeClick={handleEdgeClick}
          />

          {/* Node cards */}
          {nodes.map((node) => (
            <GraphNodeCard
              key={node.id}
              node={node}
              isSelected={selectedNodeId === node.id}
              isPendingSource={pendingSource === node.id}
              isPendingTarget={
                !!pendingSource && pendingSource !== node.id
              }
              onSelect={handleSelectNode}
              onDragEnd={handleDragEnd}
              onPendingClick={handlePendingClick}
              zoom={zoom}
              pan={pan}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <Legend className="absolute bottom-6 left-6 z-30" />

      {/* Help hints */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 text-[10px] text-slate-700 uppercase tracking-widest"
        style={{ pointerEvents: "none" }}
      >
        <span>Drag to pan</span>
        <span>·</span>
        <span>Scroll to zoom</span>
        <span>·</span>
        <span>Click node to edit</span>
        <span>·</span>
        <span>N to add · L to link · Esc to deselect</span>
      </div>

      {/* Side panel */}
      <SidePanel
        selectedNode={selectedNode}
        selectedEdge={selectedEdge}
        edges={edges}
        nodes={nodes}
        onClose={() => { setSelectedNodeId(null); setSelectedEdgeId(null); }}
        onUpdateNode={handleUpdateNode}
        onDeleteNode={handleDeleteNode}
        onUpdateEdge={handleUpdateEdge}
        onDeleteEdge={handleDeleteEdge}
        onStartLink={handleStartLink}
      />

      {/* Add Node Modal */}
      <AddNodeModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddNode}
        canvasCenter={canvasCenter}
      />
    </div>
  );
}

// Static starfield
function StarField() {
  const stars = React.useMemo(() => {
    return Array.from({ length: 180 }, (_, i) => ({
      id: i,
      x: (i * 137.508) % 100,
      y: (i * 97.311) % 100,
      r: ((i * 31.7) % 10 > 8 ? 1.2 : (i * 31.7) % 10 > 5 ? 0.7 : 0.35),
      opacity: 0.05 + ((i * 17) % 30) / 100,
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        {stars.map((s) => (
          <circle
            key={s.id}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            fill="white"
            opacity={s.opacity}
          />
        ))}
      </svg>
    </div>
  );
}
