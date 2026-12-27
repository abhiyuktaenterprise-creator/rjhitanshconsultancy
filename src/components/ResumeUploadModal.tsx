'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusTrap } from '@/lib/use-focus-trap';
import ApplicationForm from './ApplicationForm';

const OPEN_EVENT = 'rjh:open-resume-modal';

export function ResumeModalTrigger({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT))}
    >
      {children}
    </button>
  );
}

export default function ResumeUploadModal() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const requestClose = useCallback(() => {
    if (closing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(false);
      return;
    }
    setClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setClosing(false);
      setOpen(false);
    }, 180);
  }, [closing]);

  useFocusTrap(open, dialogRef, requestClose);

  useEffect(() => {
    const onOpen = () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setClosing(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(OPEN_EVENT, onOpen);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className={`rjh-modal-backdrop${closing ? ' is-closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div className={`rjh-modal${closing ? ' is-closing' : ''}`} ref={dialogRef}>
        <div className="rjh-modal__head">
          <div>
            <span className="eyebrow" style={{ marginBottom: 6 }}>Private Candidate Vault</span>
            <h2 id="resume-modal-title">Upload Your Resume</h2>
            <p>
              Share your details and CV (PDF, DOC, or DOCX · max 5 MB). Saved securely for review in
              our hiring portal.
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="rjh-modal__close"
            aria-label="Close resume upload popup"
            onClick={requestClose}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="rjh-modal__body">
          <ApplicationForm idPrefix="app-modal" />
        </div>
      </div>
    </div>
  );
}
