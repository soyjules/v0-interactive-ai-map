"use client";

import React, { useState, useCallback } from "react";
import type { GraphNode, GraphEdge, NodeCategory } from "@/lib/graph-data";
import { CATEGORY_COLORS, CATEGORY_LABELS, initialNodes, initialEdges } from "@/lib/graph-data";
import { X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface AddNodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (node: Omit<GraphNode, "id">) => void;
  canvasCenter: { x: number; y: number };
}

const CATEGORIES: NodeCategory[] = [
  "foundation", "concept", "milestone", "company", "model", "debate", "branch", "person",
];

export function AddNodeModal({ isOpen, onClose, onAdd, canvasCenter }: AddNodeModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<NodeCategory>("concept");

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd({
      title: title.trim(),
      description,
      category,
      x: canvasCenter.x + (Math.random() - 0.5) * 200,
      y: canvasCenter.y + (Math.random() - 0.5) * 200,
    });
    setTitle("");
    setDescription("");
    setCategory("concept");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="absolute inset-0 bg-black/60"
        style={{ backdropFilter: "blur(4px)" }}
      />
      <div
        className="relative w-[420px] rounded-xl border p-6 space-y-5"
        style={{
          background: "rgba(9, 14, 28, 0.97)",
          borderColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(24px)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Nuevo Nodo
          </span>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded-md text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-colors"
          >
            <X size={14} />
          </button>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-slate-500">Título</label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-slate-200 outline-none focus:border-blue-500/50 transition-colors placeholder-slate-600"
            placeholder="ej. GPT-4, Redes Neuronales..."
          />
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-slate-500">Descripción (opcional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-slate-300 outline-none focus:border-blue-500/50 transition-colors resize-none leading-relaxed placeholder-slate-600"
            placeholder="Describí este nodo..."
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-slate-500">Categoría</label>
          <div className="grid grid-cols-2 gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={cn(
                  "flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all border",
                  category === cat ? "" : "border-white/5 text-slate-500 hover:text-slate-400 hover:border-white/10"
                )}
                style={
                  category === cat
                    ? {
                        background: `${CATEGORY_COLORS[cat]}18`,
                        borderColor: `${CATEGORY_COLORS[cat]}60`,
                        color: CATEGORY_COLORS[cat],
                      }
                    : {}
                }
              >
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[cat] }} />
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-md text-[13px] font-medium text-blue-300 bg-blue-500/15 border border-blue-500/30 hover:bg-blue-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <Check size={14} />
          Agregar Nodo
        </button>
      </div>
    </div>
  );
}
