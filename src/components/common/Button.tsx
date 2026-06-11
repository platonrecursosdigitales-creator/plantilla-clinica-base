/**
 * Button.tsx
 * Botón reutilizable con variantes.
 */

import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
type Size    = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?:  Variant;
  size?:     Size;
  icon?:     string;
  iconAlt?:  string;
  glow?:     boolean;
  fullWidth?: boolean;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button'; href?: never };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<Variant, string> = {
  primary:   'bg-brand-primary text-white hover:bg-brand-secondary shadow-soft',
  secondary: 'bg-brand-accent text-brand-primary hover:bg-blue-300',
  outline:   'border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white',
  ghost:     'text-brand-primary hover:bg-brand-surface',
  whatsapp:  'bg-[#25d366] text-white hover:bg-[#1ebe5d]',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button(props: ButtonProps) {
  const {
    variant  = 'primary',
    size     = 'md',
    icon,
    iconAlt  = '',
    glow     = false,
    fullWidth = false,
    className = '',
    children,
    ...rest
  } = props;

  const classes = [
    'inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300',
    variantClasses[variant],
    sizeClasses[size],
    glow ? 'btn-cta-pulse' : '',
    fullWidth ? 'w-full' : '',
    'hover:-translate-y-0.5 active:translate-y-0',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {icon && <img src={icon} alt={iconAlt} width={18} height={18} className="flex-shrink-0" />}
      {children}
    </>
  );

  if (props.as === 'a') {
    const { as: _a, variant: _v, size: _s, icon: _i, iconAlt: _ia, glow: _g, fullWidth: _fw, ...anchorRest } = rest as ButtonAsAnchor;
    return <a className={classes} {...anchorRest}>{content}</a>;
  }

  const { as: _a, variant: _v, size: _s, icon: _i, iconAlt: _ia, glow: _g, fullWidth: _fw, ...btnRest } = rest as ButtonAsButton;
  return <button className={classes} {...btnRest}>{content}</button>;
}
