import { InputHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
	return (
		<input
			ref={ref}
			className={clsx(
				'h-10 w-full rounded-md border border-zinc-300 px-3 focus:outline-none focus:ring-2 focus:ring-zinc-900',
				className
			)}
			{...props}
		/>
	)
})
Input.displayName = 'Input'
