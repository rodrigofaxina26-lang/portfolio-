"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ImageOff, ZoomIn, ZoomOut } from "lucide-react";

export interface ScreenshotItem {
  src: string;
  caption: string;
  screen: string;
}

export interface ProjectModalData {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  screenshots: ScreenshotItem[];
}

interface ProjectModalProps {
  project: ProjectModalData | null;
  onClose: () => void;
}

function Screenshot({
  src,
  alt,
  onZoom,
}: {
  src: string;
  alt: string;
  onZoom: () => void;
}) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-text-subtle">
        <ImageOff size={32} />
        <p className="text-sm text-text-muted">Imagem não encontrada</p>
        <p className="text-xs text-text-subtle">{src}</p>
      </div>
    );
  }

  return (
    <div
      className="group relative h-full w-full cursor-zoom-in"
      onClick={onZoom}
      title="Clique para ampliar"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
        onError={() => setError(true)}
      />
      {/* Zoom hint */}
      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg border border-border-subtle bg-background/80 px-2.5 py-1.5 text-[11px] font-medium text-text-subtle opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
        <ZoomIn size={12} />
        Ampliar
      </div>
    </div>
  );
}

function ZoomOverlay({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const zoomIn = () => setScale((s) => Math.min(s + 0.5, 4));
  const zoomOut = () => {
    const next = Math.max(scale - 0.5, 1);
    setScale(next);
    if (next === 1) setPos({ x: 0, y: 0 });
  };
  const reset = () => { setScale(1); setPos({ x: 0, y: 0 }); };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale <= 1) return;
    setDragging(true);
    setDragStart({ x: e.clientX - pos.x, y: e.clientY - pos.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    setPos({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
  };

  const handleMouseUp = () => setDragging(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Controls */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <button
          onClick={zoomOut}
          disabled={scale <= 1}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-white/70 backdrop-blur-sm transition-all hover:border-white/30 hover:text-white disabled:opacity-30"
        >
          <ZoomOut size={16} />
        </button>
        <span className="rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm">
          {Math.round(scale * 100)}%
        </span>
        <button
          onClick={zoomIn}
          disabled={scale >= 4}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-white/70 backdrop-blur-sm transition-all hover:border-white/30 hover:text-white disabled:opacity-30"
        >
          <ZoomIn size={16} />
        </button>
        {scale > 1 && (
          <button
            onClick={reset}
            className="rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm transition-all hover:text-white"
          >
            Reset
          </button>
        )}
        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-black/60 text-white/70 backdrop-blur-sm transition-all hover:border-white/30 hover:text-white"
        >
          <X size={16} />
        </button>
      </div>

      {/* Hint */}
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/30">
        Scroll para zoom · Arrastar para mover · ESC para fechar
      </p>

      {/* Image */}
      <div
        className="relative overflow-hidden"
        style={{
          cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
          width: "90vw",
          height: "85vh",
        }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          draggable={false}
          style={{
            transform: `scale(${scale}) translate(${pos.x / scale}px, ${pos.y / scale}px)`,
            transition: dragging ? "none" : "transform 0.2s ease",
            width: "100%",
            height: "100%",
            objectFit: "contain",
            userSelect: "none",
          }}
          onClick={scale === 1 ? zoomIn : undefined}
        />
      </div>
    </motion.div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [current, setCurrent] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const prev = useCallback(() => {
    if (!project) return;
    setCurrent((c) => (c - 1 + project.screenshots.length) % project.screenshots.length);
  }, [project]);

  const next = useCallback(() => {
    if (!project) return;
    setCurrent((c) => (c + 1) % project.screenshots.length);
  }, [project]);

  useEffect(() => {
    setCurrent(0);
    setZoomed(false);
  }, [project]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      }
      if (!zoomed) {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }
    };
    if (project) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose, prev, next, zoomed]);

  return (
    <>
      <AnimatePresence>
        {project && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border-default bg-background shadow-2xl"
              style={{ maxHeight: "90vh" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4 bg-surface">
                <div>
                  <p className="text-xs text-text-subtle">{project.subtitle}</p>
                  <h2 className="text-base font-bold text-text-primary">{project.title}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-overlay-2 text-text-muted transition-all hover:border-border-default hover:text-text-primary"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Screenshot viewer */}
              <div className="relative flex-1 overflow-hidden bg-surface-2" style={{ minHeight: 0 }}>
                {project.screenshots.length > 0 ? (
                  <>
                    <div className="flex h-[420px] items-center justify-center p-4 sm:h-[460px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={current}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.2 }}
                          className="h-full w-full"
                        >
                          <Screenshot
                            src={project.screenshots[current].src}
                            alt={project.screenshots[current].caption}
                            onZoom={() => setZoomed(true)}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {project.screenshots.length > 1 && (
                      <>
                        <button
                          onClick={prev}
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-text-muted backdrop-blur-sm transition-all hover:border-border-default hover:text-text-primary"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={next}
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface/80 text-text-muted backdrop-blur-sm transition-all hover:border-border-default hover:text-text-primary"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex h-64 items-center justify-center text-text-subtle">
                    <p className="text-sm">Nenhuma imagem disponível</p>
                  </div>
                )}
              </div>

              {/* Caption */}
              {project.screenshots.length > 0 && (
                <div className="border-t border-border-subtle bg-surface px-6 py-3">
                  <p className="text-xs font-semibold text-blue-400">
                    {project.screenshots[current].screen}
                  </p>
                  <p className="text-xs text-text-muted">
                    {project.screenshots[current].caption}
                  </p>
                </div>
              )}

              {/* Thumbnails */}
              {project.screenshots.length > 1 && (
                <div className="flex gap-2 overflow-x-auto border-t border-border-subtle bg-surface px-5 py-3">
                  {project.screenshots.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all ${
                        i === current
                          ? "border-blue-500/60 opacity-100"
                          : "border-border-subtle opacity-40 hover:opacity-70"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt={s.screen} className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Dots */}
              {project.screenshots.length > 1 && (
                <div className="flex justify-center border-t border-border-subtle bg-surface py-2">
                  <div className="flex items-center gap-1.5">
                    {project.screenshots.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`rounded-full transition-all ${
                          i === current
                            ? "h-1.5 w-4 bg-blue-500"
                            : "h-1.5 w-1.5 bg-border-default hover:bg-border-strong"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Zoom overlay */}
      <AnimatePresence>
        {zoomed && project && project.screenshots[current] && (
          <ZoomOverlay
            src={project.screenshots[current].src}
            alt={project.screenshots[current].caption}
            onClose={() => setZoomed(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
