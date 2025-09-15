import { create } from 'zustand'

export type ColorPalette = 'blue' | 'red' | 'green' | 'purple' | 'orange' | 'teal' | 'pink' | 'indigo' | 'amber' | 'emerald' | 'rose' | 'cyan' | 'violet'

type ThemeState = {
	isDark: boolean
	color: ColorPalette
	toggleDark: () => void
	setColor: (c: ColorPalette) => void
}

const STORAGE_KEY = 'wb_theme'

function applyTheme(isDark: boolean, color: ColorPalette) {
	const el = document.documentElement
	el.dataset.theme = isDark ? 'dark' : 'light'
	el.dataset.color = color
}

function loadInitial(): Pick<ThemeState, 'isDark' | 'color'> {
	try {
		const raw = localStorage.getItem(STORAGE_KEY)
		if (!raw) return { isDark: false, color: 'blue' }
		const parsed = JSON.parse(raw)
		return { isDark: Boolean(parsed?.isDark), color: (parsed?.color || 'blue') as ColorPalette }
	} catch {
		return { isDark: false, color: 'blue' }
	}
}

export const useThemeStore = create<ThemeState>((set, get) => {
	const init = loadInitial()
	queueMicrotask(() => applyTheme(init.isDark, init.color))
	return {
		...init,
		toggleDark: () => {
			const next = { isDark: !get().isDark, color: get().color }
			localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
			applyTheme(next.isDark, next.color)
			set(next)
		},
		setColor: (color) => {
			const next = { isDark: get().isDark, color }
			localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
			applyTheme(next.isDark, next.color)
			set(next)
		},
	}
})
