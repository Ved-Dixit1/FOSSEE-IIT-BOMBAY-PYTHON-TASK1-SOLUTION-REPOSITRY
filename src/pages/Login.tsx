import { FormEvent, useState } from 'react'
import { useAuthStore } from '../store/auth'
import { useNavigate } from 'react-router-dom'

export default function Login() {
	const { login } = useAuthStore()
	const navigate = useNavigate()
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	async function onSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault()
		setError(null)
		setLoading(true)
		const form = new FormData(e.currentTarget)
		const username = String(form.get('username') || '')
		const password = String(form.get('password') || '')
		try {
			// TODO: integrate with backend auth endpoint
			await new Promise((r) => setTimeout(r, 600))
			login({ token: 'dev-token', role: 'admin', userName: username || 'User' })
			navigate('/dashboard', { replace: true })
		} catch (err) {
			setError('Invalid credentials')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="min-h-[calc(100dvh-56px)] grid place-items-center">
			<form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-md">
				<h1 className="text-xl font-semibold">Welcome back</h1>
				<p className="text-sm text-zinc-600 mt-1">Sign in to manage workshops</p>
				<div className="mt-6 space-y-4">
					<label className="grid gap-1 text-sm">
						<span className="text-zinc-700">Username</span>
						<input name="username" required className="h-10 rounded-md border border-zinc-300 px-3 focus:outline-none focus:ring-2 focus:ring-zinc-900" />
					</label>
					<label className="grid gap-1 text-sm">
						<span className="text-zinc-700">Password</span>
						<input name="password" type="password" required className="h-10 rounded-md border border-zinc-300 px-3 focus:outline-none focus:ring-2 focus:ring-zinc-900" />
					</label>
				</div>
				{error && <div className="mt-3 text-sm text-red-600">{error}</div>}
				<button disabled={loading} className="mt-6 w-full h-10 rounded-md bg-zinc-900 text-white hover:bg-zinc-800 disabled:opacity-50">
					{loading ? 'Signing in…' : 'Sign in'}
				</button>
			</form>
		</div>
	)
}
