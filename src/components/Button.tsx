import { clsx } from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-coal text-white shadow-sm hover:bg-tomato focus-visible:ring-coal',
  secondary: 'bg-ember text-white shadow-sm hover:bg-tomato focus-visible:ring-ember',
  ghost: 'bg-transparent text-stone-700 hover:bg-stone-100 hover:text-coal focus-visible:ring-ember',
  danger: 'bg-red-700 text-white shadow-sm hover:bg-red-800 focus-visible:ring-red-700',
  outline:
    'border border-stone-200 bg-white text-coal shadow-sm hover:border-ember hover:text-ember focus-visible:ring-ember',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 text-sm',
  md: 'min-h-10 px-4 text-sm',
  lg: 'min-h-11 px-5 text-sm',
  icon: 'h-9 w-9 p-0',
}

export const buttonClassName = ({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}) =>
  clsx(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClassName({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}
