"use client";

import React from "react";
import { Plus, Link2, ZoomIn, ZoomOut, Maximize2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolbarProps {
  zoom: number;
  isLinkMode: boolean;
  onAddNode: () => void;
  onToggleLinkMode: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
  onReset: () => void;
}

export function Toolbar({
  zoom,
  isLinkMode,
  onAddNode,
  onToggleLinkMode,
  onZoomIn,
  onZoomOut,
  onFitView,
  onReset,
}: ToolbarProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Primary actions */}
      <div
        className="flex items-center gap-1 p-1 rounded-xl border"
        style={{
          background: "rgba(9, 14, 28, 0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <ToolButton
          icon={<Plus size={15} />}
          label="Agregar Nodo"
          onClick={onAddNode}
          shortcut="N"
          primary
        />
        <ToolButton
          icon={<Link2 size={15} />}
          label={isLinkMode ? "Cancelar Conexión" : "Conectar Nodos"}
          onClick={onToggleLinkMode}
          shortcut="L"
          active={isLinkMode}
          activeColor="rgba(96,165,250,0.15)"
          activeBorder="rgba(96,165,250,0.4)"
          activeText="#93c5fd"
        />
      </div>

      {/* Zoom controls */}
      <div
        className="flex items-center gap-1 p-1 rounded-xl border"
        style={{
          background: "rgba(9, 14, 28, 0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <ToolButton icon={<ZoomOut size={15} />} label="Alejar" onClick={onZoomOut} />
        <div
          className="px-2.5 text-[11px] font-mono text-slate-400 min-w-[44px] text-center"
          style={{ letterSpacing: "0.02em" }}
        >
          {Math.round(zoom * 100)}%
        </div>
        <ToolButton icon={<ZoomIn size={15} />} label="Acercar" onClick={onZoomIn} />
        <div style={{ width: 1, height: 16, background: "rgba(255,255,255,0.08)", margin: "0 2px" }} />
        <ToolButton icon={<Maximize2 size={14} />} label="Ajustar Vista" onClick={onFitView} />
        <ToolButton icon={<RotateCcw size={14} />} label="Reiniciar" onClick={onReset} />
      </div>
    </div>
  );
}

interface ToolButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  shortcut?: string;
  primary?: boolean;
  active?: boolean;
  activeColor?: string;
  activeBorder?: string;
  activeText?: string;
}

function ToolButton({
  icon,
  label,
  onClick,
  shortcut,
  primary,
  active,
  activeColor,
  activeBorder,
  activeText,
}: ToolButtonProps) {
  return (
    <button
      onClick={onClick}
      title={shortcut ? `${label} (${shortcut})` : label}
      className={cn(
        "relative flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-[12px] font-medium transition-all",
        primary
          ? "text-slate-200 bg-white/8 hover:bg-white/12 border border-white/12"
          : "text-slate-400 hover:text-slate-200 hover:bg-white/8",
        active ? "" : ""
      )}
      style={
        active
          ? {
              background: activeColor,
              borderColor: activeBorder,
              color: activeText,
              border: `1px solid ${activeBorder}`,
            }
          : {}
      }
    >
      {icon}
      {primary && <span>{label}</span>}
    </button>
  );
}
