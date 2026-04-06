import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, forwardRef } from 'react';

type Variant = 'primary' | 'outline' | 'white' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-maroon text-white hover:bg-maroon-dark shadow-sm hover:shadow-md',
  outline:
    'border-2 border-maroon text-maroon hover:bg-maroon hover:text-white',
  white:
    'bg-white text-maroon hover:bg-gray-100 shadow-sm',
  ghost:
    'text-maroon hover:bg-maroon/10',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-base',
  lg: 'px-7 py-3 text-lg',
};

const baseClasses =
  'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-maroon/50 disabled:opacity-50 disabled:cursor-not-allowed';

/* ------------------------------------------------------------------ */
/* Button element                                                      */
/* ------------------------------------------------------------------ */
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  as?: 'button';
}

/* ------------------------------------------------------------------ */
/* Anchor element                                                      */
/* ------------------------------------------------------------------ */
interface AnchorProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  as: 'a';
}

export type Props = ButtonProps | AnchorProps;

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
  ({ variant = 'primary', size = 'md', className = '', as, ...rest }, ref) => {
    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    if (as === 'a') {
      const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          {...anchorProps}
        />
      );
    }

    const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...buttonProps}
      />
    );
  },
);

Button.displayName = 'Button';
export default Button;
