import { type ComponentPropsWithoutRef, type CSSProperties, type FC } from 'react';
import { cn } from '@/lib/utils';

export interface AnimatedShinyTextProps extends ComponentPropsWithoutRef<'span'> {
  shimmerWidth?: number;
}

export const AnimatedShinyText: FC<AnimatedShinyTextProps> = ({
  children,
  className,
  shimmerWidth = 100,
  ...props
}) => {
  return (
    <span
      style={
        {
          '--shiny-width': `${shimmerWidth}px`,
        } as CSSProperties
      }
      className={cn(
        'mx-auto text-neutral-700 dark:text-neutral-300',
        'animate-shiny-text bg-clip-text bg-no-repeat',
        'bg-gradient-to-r from-transparent via-black/80 via-50% to-transparent dark:via-white/90',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
