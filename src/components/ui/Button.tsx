import type { ComponentProps } from 'react';

const variants = {
  primary:
    'border border-transparent bg-action text-action-text hover:underline',
  outline: 'border border-control bg-background text-foreground hover:bg-panel',
  ghost: 'text-foreground',
};

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants;
}

// Adapted from the shadcn/ui Button recipe for this site's semantic tokens.
export function Button({
  className = '',
  type = 'button',
  variant = 'ghost',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      data-slot="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium underline-offset-4 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
    />
  );
}
