import { useEffect, useState } from 'react';

type ToastListener = (message: string) => void;
const listeners = new Set<ToastListener>();

export function showToast(message: string): void {
  for (const fn of listeners) {
    fn(message);
  }
}

export function Toast() {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: number | undefined;
    const handler: ToastListener = (nextMsg) => {
      setMessage(nextMsg);
      setVisible(true);
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setVisible(false);
      }, 1800);
    };
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`qd-toast ${visible ? 'on' : ''}`.trim()}
    >
      {message}
    </div>
  );
}
