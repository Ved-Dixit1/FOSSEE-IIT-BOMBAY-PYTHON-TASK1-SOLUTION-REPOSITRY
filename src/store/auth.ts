import { create } from 'zustand'

export type UserRole = 'coordinator' | 'instructor' | 'admin' | null

type AuthState = {
	isAuthenticated: boolean
	token: string | null
	role: UserRole
	userName: string | null
	login: (payload: { token: string; role: UserRole; userName: string }) => void
	logout: () => void
}

const STORAGE_KEY = 'wb_auth'

function loadInitial(): Pick<AuthState, 'isAuthenticated' | 'token' | 'role' | 'userName'> {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return { isAuthenticated: false, token: null, role: null, userName: null }
		const parsed = JSON.parse(raw)
		return {
			isAuthenticated: Boolean(parsed?.isAuthenticated),
			token: parsed?.token ?? null,
			role: parsed?.role ?? null,
			userName: parsed?.userName ?? null,
		}
	} catch {
		return { isAuthenticated: false, token: null, role: null, userName: null }
	}
}

export const useAuthStore = create<AuthState>((set, get) => ({
	...loadInitial(),
	login: ({ token, role, userName }) => {
		const next = { isAuthenticated: true, token, role, userName }
		localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
		set(next)
	},
	logout: () => {
		localStorage.removeItem(STORAGE_KEY)
		set({ isAuthenticated: false, token: null, role: null, userName: null })
	},
}))
