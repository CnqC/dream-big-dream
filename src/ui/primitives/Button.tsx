import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'link';
  block?: boolean;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  block = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  if (variant === 'link') {
    return (
      <button type={type} className={`link ${className}`.trim()} {...rest}>
        {children}
      </button>
    );
  }

  return (
    <button
      type={type}
      className={`btn ${variant} ${block ? 'block' : ''} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
}
