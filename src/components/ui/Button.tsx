import type { ComponentProps } from 'react';

// Adapted from the shadcn/ui Button recipe for this site's semantic tokens.
export function Button({
  className = '',
  type = 'button',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      {...props}
      type={type}
      data-slot="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium text-foreground disabled:pointer-events-none disabled:opacity-50 ${className}`}
    />
  );
}
