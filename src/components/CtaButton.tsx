import { ArrowRight } from 'lucide-react';

interface CtaButtonProps {
  pulse?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  href?: string;
  label?: string;
  className?: string;
}

export function CtaButton({
  pulse = false,
  fullWidth = false,
  onClick,
  href = '#oferta',
  label = 'QUERO O BRASIL ESTRANHO',
  className = '',
}: CtaButtonProps) {
  const baseClasses = [
    'inline-flex items-center justify-center gap-2.5',
    'rounded-[4px] bg-[#F2C230] hover:bg-[#FFD043] active:translate-y-px',
    'px-7 py-4 min-h-[54px]',
    'font-display text-[1.15rem] sm:text-[1.25rem] uppercase tracking-[0.04em] text-[#25231F]',
    'shadow-[0_10px_28px_rgba(242,194,48,0.22)] transition-all duration-200',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C230]',
    'whitespace-nowrap cursor-pointer',
    pulse ? 'btn-cta-pulse' : '',
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClasses}>
        <span>{label}</span>
        <ArrowRight className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
      </button>
    );
  }

  return (
    <a href={href} className={baseClasses}>
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 shrink-0 stroke-[2.5]" aria-hidden="true" />
    </a>
  );
}
