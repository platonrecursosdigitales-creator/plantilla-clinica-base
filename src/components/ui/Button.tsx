import { type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { MessageCircle, Phone, MapPin, Calendar } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'outline' | 'outline-white' | 'ghost' | 'call' | 'location';

type BaseButtonProps = {
  variant?: ButtonVariant;
  children: ReactNode;
  icon?: boolean;
  size?: 'sm' | 'md' | 'lg';
};

type ButtonAsAnchor = BaseButtonProps & Omit<HTMLMotionProps<"a">, "ref"> & { href: string };
type ButtonAsButton = BaseButtonProps & Omit<HTMLMotionProps<"button">, "ref"> & { href?: never };

export type ButtonProps = ButtonAsAnchor | ButtonAsButton;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-electric text-white hover:bg-electric-alt shadow-lg shadow-electric/25 hover:shadow-electric/40',
  secondary:
    'bg-navy text-white hover:bg-navy-secondary shadow-lg shadow-navy/30',
  whatsapp:
    'bg-navy text-white hover:bg-navy-secondary shadow-lg shadow-navy/30',
  outline:
    'border-2 border-electric text-electric hover:bg-electric hover:text-white bg-transparent',
  'outline-white':
    'border-2 border-white/60 text-white hover:bg-white hover:text-navy bg-transparent',
  ghost:
    'text-electric hover:bg-electric/10 bg-transparent',
  call:
    'bg-white text-navy hover:bg-gray-blue shadow-md border border-gray-soft',
  location:
    'bg-white text-electric hover:bg-gray-blue shadow-md border border-gray-soft',
};

const iconMap: Record<string, typeof MessageCircle> = {
  whatsapp: MessageCircle,
  call: Phone,
  location: MapPin,
  primary: Calendar,
};

const sizeStyles: Record<string, string> = {
  sm: 'px-4 py-2 text-lg',
  md: 'px-6 py-3 text-xl',
  lg: 'px-8 py-4 text-2xl',
};

export function Button({
  variant = 'primary',
  children,
  icon = true,
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const IconComponent = iconMap[variant];

  const commonProps = {
    whileHover: { scale: 1.03, y: -2 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 17 } as any,
    className: `
      inline-flex items-center justify-center gap-2.5
      font-cta tracking-wider uppercase rounded-xl cursor-pointer
      transition-colors duration-200
      ${sizeStyles[size]}
      ${variantStyles[variant]}
      ${className}
      ${(props as any).disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
    `
  };

  const innerContent = (
    <>
      {icon && IconComponent && <IconComponent className="w-5 h-5" />}
      {children}
    </>
  );

  if (props.href) {
    return (
      <motion.a {...commonProps} {...(props as HTMLMotionProps<"a">)}>
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button {...commonProps} {...(props as HTMLMotionProps<"button">)}>
      {innerContent}
    </motion.button>
  );
}
