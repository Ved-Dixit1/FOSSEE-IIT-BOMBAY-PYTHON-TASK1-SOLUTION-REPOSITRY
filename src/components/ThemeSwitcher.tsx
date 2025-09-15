import { useThemeStore, type ColorPalette } from '../store/theme'

const palettes: ColorPalette[] = ['blue','red','green','purple','orange','teal','pink','indigo','amber','emerald','rose','cyan','violet']

export default function ThemeSwitcher() {
	const { isDark, toggleDark, color, setColor } = useThemeStore()
	return (
		<div className="flex items-center gap-3">
			<button onClick={toggleDark} className="h-9 px-3 rounded-md border" aria-label="Toggle theme">
				{isDark ? 'Dark' : 'Light'}
			</button>
			<div className="flex items-center gap-2 overflow-x-auto max-w-[60vw]">
				{palettes.map((p) => (
					<button
						key={p}
						onClick={() => setColor(p)}
						className={`w-6 h-6 rounded-full border ${p === color ? 'ring-2 ring-black' : ''}`}
						style={{ background: `var(--brand)` }}
						data-color={p}
					/>
				))}
			</div>
		</div>
	)
}
