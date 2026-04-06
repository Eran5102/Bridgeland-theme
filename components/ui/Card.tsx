import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Remove default padding */
  noPadding?: boolean;
}

export default function Card({
  children,
  className = '',
  noPadding = false,
  ...rest
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 hover:-translate-y-1 transform ${
        noPadding ? '' : 'p-6'
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
