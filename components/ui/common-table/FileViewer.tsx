'use client';

import { useEffect, useState } from 'react';
import type { FileType } from './types';

interface FileViewerProps {
  open: boolean;
  src: string;
  type: FileType | string;
  title?: string;
  onClose: () => void;
}

const safeParseJson = (raw: string): string => {
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return raw;
  }
};

const FileViewer = ({ open, src, type, onClose }: FileViewerProps) => {
  const [textContent, setTextContent] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    if (type === 'text' || type === 'json') {
      fetch(src)
        .then((res) => res.text())
        .then((txt) => setTextContent(txt))
        .catch(() => setTextContent('Failed to load file'));
    }
  }, [open, src, type]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '95vw',
          maxHeight: '95vh',
          padding: 20,
          background: 'white',
          borderRadius: 8,
          overflow: 'auto',
        }}
      >
        {type === 'image' && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={src}
            alt="preview"
            style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain' }}
          />
        )}
        {type === 'pdf' && (
          <iframe
            src={src}
            title="PDF Preview"
            style={{ width: '90vw', height: '90vh', border: 'none' }}
          />
        )}
        {type === 'text' && (
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 14 }}>{textContent}</pre>
        )}
        {type === 'json' && (
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              background: '#f5f5f5',
              padding: 10,
              borderRadius: 6,
              fontSize: 14,
            }}
          >
            {safeParseJson(textContent)}
          </pre>
        )}
        {type === 'unknown' && (
          <div className="text-center">
            <p>Preview not supported.</p>
            <a href={src} download className="text-blue-600 underline">
              Download File
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileViewer;
