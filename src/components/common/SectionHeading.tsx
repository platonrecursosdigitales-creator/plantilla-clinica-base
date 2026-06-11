/**
 * SectionHeading.tsx
 * Encabezado de sección con kicker, título y subtítulo.
 */

interface SectionHeadingProps {
  kicker?:   string;
  title:     string;
  subtitle?: string;
  align?:    'left' | 'center' | 'right';
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align     = 'center',
  className = '',
  titleClassName = '',
}: SectionHeadingProps) {
  const alignClass = {
    left:   'text-left items-start',
    center: 'text-center items-center',
    right:  'text-right items-end',
  }[align];

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {kicker && (
        <span className="inline-block text-sm font-semibold uppercase tracking-widest text-brand-accent px-3 py-1 bg-brand-surface rounded-full w-fit">
          {kicker}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-text leading-tight ${titleClassName}`}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-brand-muted max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
