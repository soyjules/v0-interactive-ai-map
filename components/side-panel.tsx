"use client";

import React, { useState } from "react";
import type { GraphNode, GraphEdge, NodeCategory } from "@/lib/graph-data";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  DEFAULT_NODE_WIDTH,
  DEFAULT_NODE_HEIGHT,
} from "@/lib/graph-data";
import { X, Trash2, Link2, Check, Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidePanelProps {
  selectedNode: GraphNode | null;
  selectedEdge: GraphEdge | null;
  edges: GraphEdge[];
  nodes: GraphNode[];
  onClose: () => void;
  onUpdateNode: (node: GraphNode) => void;
  onDeleteNode: (id: string) => void;
  onUpdateEdge: (edge: GraphEdge) => void;
  onDeleteEdge: (id: string) => void;
  onStartLink: (id: string) => void;
  onResizeNode: (id: string, width: number, height: number) => void;
}

const CATEGORIES: NodeCategory[] = [
  "foundation",
  "concept",
  "milestone",
  "company",
  "model",
  "debate",
  "branch",
  "person",
];

export function SidePanel({
  selectedNode,
  selectedEdge,
  edges,
  nodes,
  onClose,
  onUpdateNode,
  onDeleteNode,
  onUpdateEdge,
  onDeleteEdge,
  onStartLink,
  onResizeNode,
}: SidePanelProps) {
  const [nodeTitle, setNodeTitle] = useState("");
  const [nodeDesc, setNodeDesc] = useState("");
  const [nodeCategory, setNodeCategory] = useState<NodeCategory>("concept");
  const [edgeLabel, setEdgeLabel] = useState("");
  const [edgeDashed, setEdgeDashed] = useState(false);
  const prevNodeId = React.useRef<string | null>(null);
  const prevEdgeId = React.useRef<string | null>(null);

  React.useEffect(() => {
    if (selectedNode && selectedNode.id !== prevNodeId.current) {
      setNodeTitle(selectedNode.title);
      setNodeDesc(selectedNode.description);
      setNodeCategory(selectedNode.category);
      prevNodeId.current = selectedNode.id;
    }
  }, [selectedNode]);

  React.useEffect(() => {
    if (selectedEdge && selectedEdge.id !== prevEdgeId.current) {
      setEdgeLabel(selectedEdge.label);
      setEdgeDashed(selectedEdge.dashed ?? false);
      prevEdgeId.current = selectedEdge.id;
    }
  }, [selectedEdge]);

  const handleSaveNode = () => {
    if (!selectedNode) return;
    onUpdateNode({
      ...selectedNode,
      title: nodeTitle.trim() || selectedNode.title,
      description: nodeDesc,
      category: nodeCategory,
    });
  };

  const handleSaveEdge = () => {
    if (!selectedEdge) return;
    onUpdateEdge({ ...selectedEdge, label: edgeLabel, dashed: edgeDashed });
  };

  const isVisible = selectedNode !== null || selectedEdge !== null;

  const edgeSourceNode = selectedEdge ? nodes.find((n) => n.id === selectedEdge.source) : null;
  const edgeTargetNode = selectedEdge ? nodes.find((n) => n.id === selectedEdge.target) : null;

  const nodeConnections = selectedNode
    ? edges.filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
    : [];

  return (
    <div
      className={cn(
        "fixed right-0 top-0 h-full w-[340px] transition-transform duration-300 ease-in-out",
        "flex flex-col z-50",
        isVisible ? "translate-x-0" : "translate-x-full"
      )}
      style={{
        background: "rgba(9, 14, 28, 0.97)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderLeft: "1px solid rgba(255,255,255,0.07)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
          {selectedNode ? "Editor de Nodo" : "Editor de Conexión"}
        </span>
        <button
          onClick={onClose}
          className="w-7 h-7 flex items-center justify-center rounded-md text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* ── NODE EDITOR ─────────────────────────────────────── */}
        {selectedNode && (
          <>
            {/* Category badge */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[selectedNode.category] }} />
              <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: CATEGORY_COLORS[selectedNode.category] }}>
                {CATEGORY_LABELS[selectedNode.category]}
              </span>
            </div>

            {/* Title */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Título</label>
              <input
                value={nodeTitle}
                onChange={(e) => setNodeTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveNode()}
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-slate-200 outline-none focus:border-blue-500/50 focus:bg-white/8 transition-colors placeholder-slate-600"
                placeholder="Título del nodo"
              />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Descripción</label>
              <textarea
                value={nodeDesc}
                onChange={(e) => setNodeDesc(e.target.value)}
                rows={5}
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-slate-300 outline-none focus:border-blue-500/50 transition-colors resize-none leading-relaxed placeholder-slate-600"
                placeholder="Describí este nodo..."
              />
            </div>

            {/* Category selector */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Categoría</label>
              <div className="grid grid-cols-2 gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setNodeCategory(cat)}
                    className={cn(
                      "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all",
                      nodeCategory === cat
                        ? "border"
                        : "border border-white/5 text-slate-500 hover:text-slate-400 hover:border-white/10"
                    )}
                    style={
                      nodeCategory === cat
                        ? { background: `${CATEGORY_COLORS[cat]}18`, borderColor: `${CATEGORY_COLORS[cat]}60`, color: CATEGORY_COLORS[cat] }
                        : {}
                    }
                  >
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[cat] }} />
                    {CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            {/* Node Size */}
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Tamaño del Nodo</label>
              <div className="grid grid-cols-2 gap-2">
                {/* Width stepper */}
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-600 uppercase tracking-widest">Ancho</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onResizeNode(selectedNode.id, Math.max(120, (selectedNode.width ?? DEFAULT_NODE_WIDTH) - 20), selectedNode.height ?? DEFAULT_NODE_HEIGHT)}
                      className="w-6 h-6 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20 transition-colors flex-shrink-0"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="flex-1 text-center text-[11px] text-slate-400 tabular-nums">
                      {Math.round(selectedNode.width ?? DEFAULT_NODE_WIDTH)}
                    </span>
                    <button
                      onClick={() => onResizeNode(selectedNode.id, (selectedNode.width ?? DEFAULT_NODE_WIDTH) + 20, selectedNode.height ?? DEFAULT_NODE_HEIGHT)}
                      className="w-6 h-6 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20 transition-colors flex-shrink-0"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
                {/* Height stepper */}
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-600 uppercase tracking-widest">Alto</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onResizeNode(selectedNode.id, selectedNode.width ?? DEFAULT_NODE_WIDTH, Math.max(48, (selectedNode.height ?? DEFAULT_NODE_HEIGHT) - 20))}
                      className="w-6 h-6 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20 transition-colors flex-shrink-0"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="flex-1 text-center text-[11px] text-slate-400 tabular-nums">
                      {Math.round(selectedNode.height ?? DEFAULT_NODE_HEIGHT)}
                    </span>
                    <button
                      onClick={() => onResizeNode(selectedNode.id, selectedNode.width ?? DEFAULT_NODE_WIDTH, (selectedNode.height ?? DEFAULT_NODE_HEIGHT) + 20)}
                      className="w-6 h-6 flex items-center justify-center rounded border border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20 transition-colors flex-shrink-0"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              </div>
              {/* Quick size presets */}
              <div className="flex gap-1.5">
                {[
                  { label: "S", w: 160, h: 64 },
                  { label: "M", w: 220, h: 90 },
                  { label: "L", w: 280, h: 140 },
                  { label: "XL", w: 340, h: 200 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => onResizeNode(selectedNode.id, preset.w, preset.h)}
                    className="flex-1 py-1 rounded text-[10px] font-medium border border-white/8 text-slate-500 hover:text-slate-300 hover:border-white/20 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Connections list */}
            {nodeConnections.length > 0 && (
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500">
                  Conexiones ({nodeConnections.length})
                </label>
                <div className="space-y-1">
                  {nodeConnections.map((e) => {
                    const other = nodes.find((n) => n.id === (e.source === selectedNode.id ? e.target : e.source));
                    const isOut = e.source === selectedNode.id;
                    return (
                      <div key={e.id} className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-white/3 border border-white/5">
                        <span className="text-slate-600 text-[10px]">{isOut ? "→" : "←"}</span>
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: other ? CATEGORY_COLORS[other.category] : "#64748b" }} />
                        <span className="text-[11px] text-slate-400 flex-1 truncate">{other?.title ?? e.target}</span>
                        {e.label && <span className="text-[9px] text-slate-600 truncate max-w-[80px]">{e.label}</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleSaveNode}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-[12px] font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 hover:border-blue-500/40 transition-all"
              >
                <Check size={13} />
                Save Changes
              </button>
              <button
                onClick={() => onStartLink(selectedNode.id)}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-[12px] font-medium text-slate-400 bg-white/3 border border-white/8 hover:bg-white/6 hover:text-slate-200 transition-all"
              >
                <Link2 size={13} />
                Conectar con Otro Nodo
              </button>
              <button
                onClick={() => onDeleteNode(selectedNode.id)}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-[12px] font-medium text-red-400/70 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 hover:text-red-400 transition-all"
              >
                <Trash2 size={13} />
                Eliminar Nodo
              </button>
            </div>
          </>
        )}

        {/* ── EDGE EDITOR ─────────────────────────────────────── */}
        {selectedEdge && !selectedNode && (
          <>
            <div className="space-y-1">
              <div className="text-[10px] uppercase tracking-widest text-slate-500 mb-3">Conexión</div>
              <div className="flex items-center gap-2 p-3 rounded-md bg-white/3 border border-white/6">
                <div className="flex-1 text-center">
                  <div className="w-2 h-2 rounded-full mx-auto mb-1" style={{ background: edgeSourceNode ? CATEGORY_COLORS[edgeSourceNode.category] : "#64748b" }} />
                  <div className="text-[11px] text-slate-300 font-medium truncate">{edgeSourceNode?.title ?? selectedEdge.source}</div>
                  <div className="text-[9px] text-slate-600 mt-0.5">{edgeSourceNode ? CATEGORY_LABELS[edgeSourceNode.category] : ""}</div>
                </div>
                <div className="text-slate-600 text-lg">→</div>
                <div className="flex-1 text-center">
                  <div className="w-2 h-2 rounded-full mx-auto mb-1" style={{ background: edgeTargetNode ? CATEGORY_COLORS[edgeTargetNode.category] : "#64748b" }} />
                  <div className="text-[11px] text-slate-300 font-medium truncate">{edgeTargetNode?.title ?? selectedEdge.target}</div>
                  <div className="text-[9px] text-slate-600 mt-0.5">{edgeTargetNode ? CATEGORY_LABELS[edgeTargetNode.category] : ""}</div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] uppercase tracking-widest text-slate-500">Etiqueta / Nota</label>
              <input
                value={edgeLabel}
                onChange={(e) => setEdgeLabel(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveEdge()}
                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-slate-200 outline-none focus:border-blue-500/50 transition-colors placeholder-slate-600"
                placeholder="Describí la relación..."
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setEdgeDashed(!edgeDashed)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-md text-[11px] font-medium border transition-all",
                  edgeDashed ? "border-blue-500/40 text-blue-400 bg-blue-500/10" : "border-white/10 text-slate-500 hover:text-slate-300"
                )}
              >
                <svg width="20" height="2" className="flex-shrink-0">
                  <line x1="0" y1="1" x2="20" y2="1" stroke="currentColor" strokeWidth="1.5" strokeDasharray={edgeDashed ? "4,3" : "0"} />
                </svg>
                {edgeDashed ? "Discontinua (indirecta)" : "Continua (directa)"}
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleSaveEdge}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-[12px] font-medium text-blue-300 bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 transition-all"
              >
                <Check size={13} />
                Save Changes
              </button>
              <button
                onClick={() => onDeleteEdge(selectedEdge.id)}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-md text-[12px] font-medium text-red-400/70 bg-red-500/5 border border-red-500/10 hover:bg-red-500/10 hover:text-red-400 transition-all"
              >
                <Trash2 size={13} />
                Eliminar Conexión
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
