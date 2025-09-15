import { ReactNode } from 'react'
import { clsx } from 'clsx'

export function Badge({ children, color = 'zinc' }: { children: ReactNode; color?: 'zinc' | 'emerald' | 'blue' }) {
	const map: Record<string, string> = {
		zinc: 'bg-zinc-100 text-zinc-700',
		emerald: 'bg-emerald-50 text-emerald-700',
		blue: 'bg-blue-50 text-blue-700',
	}
	return <span className={clsx('inline-flex items-center rounded-full px-2 py-0.5 text-xs', map[color])}>{children}</span>
}
