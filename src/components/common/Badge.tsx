import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  tone?: 'default' | 'accent' | 'success' | 'warn';
  className?: string;
}

export function Badge({ children, tone = 'default', className = '' }: BadgeProps) {
  return <span className={`badge badge--${tone} ${className}`}>{children}</span>;
}