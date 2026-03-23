"use client";

import React from "react";
import { CATEGORY_COLORS, CATEGORY_LABELS } from "@/lib/graph-data";
import type { NodeCategory } from "@/lib/graph-data";

const CATEGORIES: { category: NodeCategory; label: string }[] = [
  { category: "foundation", label: "Foundation" },
  { category: "person",     label: "Pioneer" },
  { category: "milestone",  label: "Milestone" },
  { category: "concept",    label: "Concept" },
  { category: "branch",     label: "Branch" },
  { category: "company",    label: "Company" },
  { category: "model",      label: "Model" },
  { category: "debate",     label: "Debate" },
];

interface LegendProps {
  className?: string;
}

export function Legend({ className }: LegendProps) {
  return (
    <div
      className={`rounded-xl border p-3 space-y-2 ${className ?? ""}`}
      style={{
        background: "rgba(9, 14, 28, 0.85)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderColor: "rgba(255,255,255,0.07)",
      }}
    >
      <div className="text-[9px] uppercase tracking-widest text-slate-600 font-medium mb-1">
        Legend
      </div>
      {CATEGORIES.map(({ category, label }) => (
        <div key={category} className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: CATEGORY_COLORS[category] }}
          />
          <span className="text-[10px] text-slate-500">{label}</span>
        </div>
      ))}
      <div className="pt-1 space-y-1.5" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="flex items-center gap-2">
          <svg width="20" height="6">
            <line x1="0" y1="3" x2="20" y2="3" stroke="rgba(148,163,184,0.5)" strokeWidth="1.5" />
          </svg>
          <span className="text-[10px] text-slate-500">Direct</span>
        </div>
        <div className="flex items-center gap-2">
          <svg width="20" height="6">
            <line x1="0" y1="3" x2="20" y2="3" stroke="rgba(148,163,184,0.3)" strokeWidth="1.5" strokeDasharray="4,3" />
          </svg>
          <span className="text-[10px] text-slate-500">Indirect</span>
        </div>
      </div>
    </div>
  );
}
