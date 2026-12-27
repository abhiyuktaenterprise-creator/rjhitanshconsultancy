'use client';

import { useEffect, useRef } from 'react';
import { useFocusTrap } from '@/lib/use-focus-trap';

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  busy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(open, boxRef, onCancel);

  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="rjh-modal-backdrop"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-desc"
      onClick={(e) => {
        if (e.target === e.currentTarget && !busy) onCancel();
      }}
    >
      <div className="rjh-modal rjh-confirm" ref={boxRef}>
        <div className="rjh-modal__body">
          <h3 id="confirm-dialog-title" style={{ marginBottom: 8, color: 'var(--color-forest)' }}>
            {title}
          </h3>
          <p id="confirm-dialog-desc" style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.94rem' }}>
            {message}
          </p>
          <div className="rjh-confirm__actions">
            <button ref={cancelRef} type="button" className="btn btn--outline btn--sm" onClick={onCancel} disabled={busy}>
              Cancel
            </button>
            <button type="button" className="btn btn--primary btn--sm" onClick={onConfirm} disabled={busy}>
              {busy && <span className="btn-spinner" aria-hidden="true" />}
              {busy ? 'Working...' : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
