"use client";

import { useRef, useCallback, useEffect } from "react";

interface UseCanvasInteractionProps {
  zoom: number;
  pan: { x: number; y: number };
  onZoomChange: (z: number) => void;
  onPanChange: (p: { x: number; y: number }) => void;
  minZoom?: number;
  maxZoom?: number;
}

export function useCanvasInteraction({
  zoom,
  pan,
  onZoomChange,
  onPanChange,
  minZoom = 0.15,
  maxZoom = 3,
}: UseCanvasInteractionProps) {
  const isPanning = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);

  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { panRef.current = pan; }, [pan]);

  const onMouseDown = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Only start pan on middle-click or shift+left-click or on canvas bg
      if (e.button === 1 || e.shiftKey) {
        isPanning.current = true;
        lastMouse.current = { x: e.clientX, y: e.clientY };
        e.preventDefault();
      }
    },
    []
  );

  const startPan = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    isPanning.current = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isPanning.current) return;
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      lastMouse.current = { x: e.clientX, y: e.clientY };
      onPanChange({
        x: panRef.current.x + dx,
        y: panRef.current.y + dy,
      });
    },
    [onPanChange]
  );

  const onMouseUp = useCallback(() => {
    isPanning.current = false;
  }, []);

  const onWheel = useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.001;
      const newZoom = Math.max(minZoom, Math.min(maxZoom, zoomRef.current + delta * zoomRef.current));

      // Zoom towards cursor
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const scaleDiff = newZoom / zoomRef.current;
      onPanChange({
        x: mouseX - (mouseX - panRef.current.x) * scaleDiff,
        y: mouseY - (mouseY - panRef.current.y) * scaleDiff,
      });
      onZoomChange(newZoom);
    },
    [onZoomChange, onPanChange, minZoom, maxZoom]
  );

  return { onMouseDown, onMouseMove, onMouseUp, onWheel, startPan };
}
