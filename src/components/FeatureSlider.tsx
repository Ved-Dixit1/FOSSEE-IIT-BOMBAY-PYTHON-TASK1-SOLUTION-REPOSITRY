import { useEffect, useState } from 'react'

const slides = [
	{ title: 'Create workshops faster', desc: 'Plan and publish in minutes with friendly forms.' },
	{ title: 'Track attendance', desc: 'Stay on top of attendee insights and comments.' },
	{ title: 'Collaborate with teams', desc: 'Coordinate with instructors and coordinators seamlessly.' },
]

export default function FeatureSlider() {
	const [idx, setIdx] = useState(0)
	useEffect(() => {
		const t = setInterval(() => setIdx((v) => (v + 1) % slides.length), 4000)
		return () => clearInterval(t)
	}, [])
	return (
		<div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-md">
			<div className="min-h-20 transition-all">
				<h3 className="text-lg font-semibold">{slides[idx].title}</h3>
				<p className="text-sm text-zinc-600 mt-1">{slides[idx].desc}</p>
			</div>
			<div className="mt-4 flex items-center gap-2">
				{slides.map((_, i) => (
					<button key={i} aria-label={`Go to slide ${i+1}`} onClick={() => setIdx(i)} className={`w-2.5 h-2.5 rounded-full ${i === idx ? 'bg-zinc-900' : 'bg-zinc-300'}`} />
				))}
			</div>
		</div>
	)
}
