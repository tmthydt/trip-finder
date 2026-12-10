import { useEffect, useId, useRef, type ReactNode } from 'react';
import './Modal.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** 'center' = classic dialog; 'drawer' = slides in from the right */
  variant?: 'center' | 'drawer';
}

/**
 * Reference component: the pattern to copy for the others.
 *
 * Built on the native <dialog> element, so the browser provides focus
 * trapping, the inert background and Escape handling. React only syncs
 * the `open` prop to showModal()/close().
 */
export function Modal({ open, onClose, title, children, variant = 'center' }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`modal modal--${variant}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // Escape key: let the parent own the open state.
        event.preventDefault();
        onClose();
      }}
    >
      <header className="modal__header">
        <h2 id={titleId} className="modal__title">
          {title}
        </h2>
        <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
      </header>
      <div className="modal__body">{children}</div>
    </dialog>
  );
}
