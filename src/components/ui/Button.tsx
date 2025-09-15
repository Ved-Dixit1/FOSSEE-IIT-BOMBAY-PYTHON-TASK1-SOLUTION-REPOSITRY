import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { clsx } from 'clsx'
import { ButtonHTMLAttributes, forwardRef } from 'react'

const buttonStyles = cva(
	'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 disabled:pointer-events-none disabled:opacity-50',
	{
		variants: {
			variant: {
				primary: 'bg-zinc-900 text-white hover:bg-zinc-800',
				secondary: 'bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-50',
				ghost: 'hover:bg-zinc-100 text-zinc-800',
				destructive: 'bg-red-600 text-white hover:bg-red-500',
			},
			size: {
				sm: 'h-8 px-3',
				md: 'h-10 px-4',
				lg: 'h-11 px-5',
			},
		},
		defaultVariants: {
			variant: 'primary',
			size: 'md',
		},
	}
)

export interface ButtonProps
	extends ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonStyles> {
	asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild, ...props }, ref) => {
		const Comp = asChild ? Slot : 'button'
		return <Comp ref={ref as any} className={clsx(buttonStyles({ variant, size }), className)} {...props} />
	}
)
Button.displayName = 'Button'
