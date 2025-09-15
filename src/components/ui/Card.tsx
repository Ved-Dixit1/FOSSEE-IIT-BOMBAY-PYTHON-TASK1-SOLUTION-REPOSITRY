import { ReactNode } from 'react'

export function Card({ children }: { children: ReactNode }) {
	return <div className="rounded-xl border border-zinc-200 bg-white shadow-md">{children}</div>
}

export function CardHeader({ children, className = '' }: { children: ReactNode; className?: string }) {
	return <div className={`px-4 pt-4 ${className}`}>{children}</div>
}

export function CardContent({ children, className = '' }: { children: ReactNode; className?: string }) {
	return <div className={`px-4 pb-4 ${className}`}>{children}</div>
}

export function CardTitle({ children }: { children: ReactNode }) {
	return <h3 className="text-sm font-semibold text-zinc-900">{children}</h3>
}

export function CardDescription({ children }: { children: ReactNode }) {
	return <p className="text-xs text-zinc-600 mt-1">{children}</p>
}
