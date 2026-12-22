'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

type ModalProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  size?: 'md' | 'wide' | 'split';
  children: ReactNode;
};

/** Native <dialog>, so focus trapping, Escape and focus restoration come from the browser. */
export function Modal({ open, onClose, label, size = 'md', children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-label={label}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {open && (
        <div className={`modal-card${size === 'md' ? '' : ` modal-card--${size}`}`}>
          <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
            <Icon name="xmark" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
