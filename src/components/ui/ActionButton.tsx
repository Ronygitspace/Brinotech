import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export type ButtonVariant = 'primary' | 'dark' | 'outline-light' | 'outline-dark' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'btn-specular bg-[#fbac3b] text-[#0f172a] hover:bg-[#f59e0b] border border-[#fbac3b] shadow-[0_10px_24px_-6px_rgba(251,172,59,0.45)] hover:shadow-[0_14px_30px_-6px_rgba(251,172,59,0.58)] font-semibold',
  dark:
    'btn-specular bg-[#0f172a] text-white hover:bg-[#1e293b] border border-[#0f172a] shadow-[0_10px_24px_-8px_rgba(15,23,42,0.45)] font-semibold',
  'outline-light':
    'bg-white/5 text-white border border-white/30 hover:bg-white hover:text-[#0f172a] hover:border-white backdrop-blur-sm font-semibold',
  'outline-dark':
    'bg-white text-[#0f172a] border border-slate-300 hover:border-[#0f172a] hover:bg-slate-50 font-semibold',
  danger:
    'bg-red-600 text-white border border-red-600 hover:bg-red-700 font-semibold',
  ghost:
    'bg-transparent text-slate-700 hover:text-[#0f172a] hover:bg-slate-100 border border-transparent font-medium',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-xs rounded-lg gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-lg gap-2',
  lg: 'min-h-[50px] px-7 py-3 text-sm rounded-xl gap-2.5',
};

export function ActionButton(props: ButtonAsButton | ButtonAsLink) {
  const { navigate } = useSite();
  const {
    variant = 'primary',
    size = 'md',
    showArrow = false,
    className = '',
    children,
  } = props;

  const classes = [
    'group inline-flex items-center justify-center whitespace-nowrap shrink-0 font-[var(--font-display)] tracking-[-0.01em] transition-colors duration-200 cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  const content = (
    <span className="relative z-10 inline-flex items-center justify-center gap-2">
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </span>
  );

  if (typeof props.href === 'string') {
    const { href, target, rel, onClick } = props;
    const isExternal = /^(https?:\/\/|mailto:|tel:)/i.test(href) || target === '_blank';
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 460, damping: 28 }}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented || isExternal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
            return;
          }
          e.preventDefault();
          navigate(href);
        }}
      >
        {content}
      </motion.a>
    );
  }

  const {
    variant: _v,
    size: _s,
    showArrow: _a,
    className: _c,
    children: _ch,
    type = 'button',
    ...btnRest
  } = props;

  return (
    <motion.button
      type={type}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 460, damping: 28 }}
      {...(btnRest as Record<string, unknown>)}
    >
      {content}
    </motion.button>
  );
}
