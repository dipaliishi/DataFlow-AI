import { ButtonHTMLAttributes, ReactNode, memo } from 'react';

interface PremiumButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  isSuccess?: boolean;
  icon?: ReactNode;
}

const PremiumButton = memo(function PremiumButton({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  isSuccess = false,
  icon,
  className = '',
  disabled,
  ...props
}: PremiumButtonProps) {
  // Base classes for structure and micro-interactions
  const baseClasses = `
    group relative inline-flex items-center justify-center gap-2 rounded-lg font-body font-semibold tracking-wide
    transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    active:scale-[0.98]
  `;

  // Size classes
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  // Variant classes (matching brand colors)
  const variantClasses = {
    primary: 'bg-forsythia text-noir hover:bg-saffron shadow-sm hover:shadow focus-visible:ring-forsythia',
    secondary: 'bg-mint/30 text-noir hover:bg-mint/50 focus-visible:ring-mint',
    outline: 'border border-expedition/20 text-noir hover:border-expedition/40 hover:bg-mint/10 focus-visible:ring-expedition',
    danger: 'bg-white border border-red-500/20 text-red-600 hover:bg-red-50 focus-visible:ring-red-500',
  };

  const isDisabled = disabled || isLoading || isSuccess;

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {/* Background glow effect on hover for primary */}
      {variant === 'primary' && !isDisabled && (
        <span className="absolute inset-0 rounded-lg bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 mix-blend-overlay pointer-events-none" />
      )}

      {/* Button Content Context */}
      <span className={`flex items-center gap-2 transition-opacity duration-200 ${isLoading || isSuccess ? 'opacity-0' : 'opacity-100'}`}>
        {icon}
        {children}
      </span>

      {/* Loading Spinner State */}
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center animate-fade-in">
          <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </span>
      )}

      {/* Success Checkmark State */}
      {isSuccess && (
        <span className="absolute inset-0 flex items-center justify-center animate-fade-in text-noir">
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </span>
      )}
    </button>
  );
});

export default PremiumButton;
