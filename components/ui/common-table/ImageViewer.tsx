"use client";

import { useEffect } from "react";

interface ImageViewerProps {
  open: boolean;
  src: string;
  title?: string;
  onClose: () => void;
}

const ImageViewer = ({ open, src, onClose }: ImageViewerProps) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        cursor: "zoom-out",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="preview"
        style={{
          maxWidth: "95vw",
          maxHeight: "95vh",
          objectFit: "contain",
          display: "block",
        }}
      />
    </div>
  );
};

export default ImageViewer;
