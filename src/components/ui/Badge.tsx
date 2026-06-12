interface BadgeProps {
  number: string | number;
  className?: string;
}

export function Badge({ number, className = '' }: BadgeProps) {
  return (
    <div
      className={`
        inline-flex items-center justify-center
        w-14 h-14 min-w-14
        bg-navy text-white
        font-cta text-3xl
        rounded-xl
        shadow-lg shadow-navy/40
        ${className}
      `}
    >
      {number}
    </div>
  );
}
