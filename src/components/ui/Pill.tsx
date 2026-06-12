import { type ReactNode } from 'react';

interface PillProps {
  children: ReactNode;
  variant?: 'white' | 'aqua' | 'navy' | 'electric';
  className?: string;
}

const pillStyles = {
  white: 'bg-white text-electric shadow-md border border-gray-soft/50',
  aqua: 'bg-aqua/15 text-aqua border border-aqua/30',
  navy: 'bg-navy text-white shadow-md',
  electric: 'bg-electric/10 text-electric border border-electric/20',
};

export function Pill({ children, variant = 'white', className = '' }: PillProps) {
  return (
    <span
      className={`
        inline-flex items-center px-4 py-1.5
        text-sm font-bold rounded-full
        ${pillStyles[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
