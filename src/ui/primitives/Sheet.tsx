import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';

export type SheetVariant = 'modal' | 'drawer' | 'full' | 'pop';

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  variant?: SheetVariant;
  title?: ReactNode;
  ariaLabel: string;
  headerLeft?: ReactNode;
  headerRight?: ReactNode;
  hideCloseButton?: boolean;
  footer?: ReactNode;
  bodyClassName?: string;
  rawBody?: boolean;
  children: ReactNode;
}

const activeSheets: string[] = [];

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

export function Sheet({
  open,
  onClose,
  variant = 'modal',
  title,
  ariaLabel,
  headerLeft,
  headerRight,
  hideCloseButton = false,
  footer,
  bodyClassName = '',
  rawBody = false,
  children,
}: SheetProps) {
  const sheetId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const triggerEl =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    activeSheets.push(sheetId);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const auto = panel.querySelector<HTMLElement>('[data-autofocus="true"]');
      const first = auto ?? panel.querySelector<HTMLElement>(FOCUSABLE);
      first?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeSheets[activeSheets.length - 1] !== sheetId) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const nodes = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
        ).filter((el) => el.offsetParent !== null);
        if (nodes.length === 0) return;
        const firstEl = nodes[0];
        const lastEl = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown, true);
      const idx = activeSheets.lastIndexOf(sheetId);
      if (idx >= 0) activeSheets.splice(idx, 1);
      if (activeSheets.length === 0) {
        document.body.style.overflow = prevOverflow;
      }
      if (triggerEl && document.contains(triggerEl)) {
        triggerEl.focus();
      }
    };
  }, [open, sheetId]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Đóng"
        className="scrim"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={`sheet ${variant}`}
      >
        <div className="sh-head">
          {headerLeft}
          <h2>{title}</h2>
          {headerRight}
          {!hideCloseButton && (
            <IconButton aria-label="Đóng" onClick={onClose}>
              <X size={20} strokeWidth={1.75} />
            </IconButton>
          )}
        </div>
        {rawBody ? (
          children
        ) : (
          <div className={`sh-body ${bodyClassName}`.trim()}>{children}</div>
        )}
        {footer && <div className="sh-foot">{footer}</div>}
      </div>
    </>
  );
}
