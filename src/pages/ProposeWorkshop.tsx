import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { useState } from 'react'
import '../styles/forms.css'

export default function ProposeWorkshop() {
	const [submitted, setSubmitted] = useState(false)
	return (
		<div className="max-w-2xl">
			<h1 className="text-2xl font-semibold tracking-tight">Propose a Workshop</h1>
			<p className="text-sm text-zinc-600 mt-1">Share your availability and details.</p>
			<form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="form-grid">
				<label className="form-label full">
					<span>Title</span>
					<Input />
				</label>
				<label className="form-label">
					<span>Preferred Date</span>
					<Input type="date" />
				</label>
				<label className="form-label">
					<span>Location</span>
					<Input />
				</label>
				<label className="form-label full">
					<span>Description</span>
					<textarea rows={4} className="textarea" />
				</label>
				<Button type="submit">Submit proposal</Button>
				{submitted && <div className="text-sm text-emerald-600">Proposal submitted</div>}
			</form>
		</div>
	)
}
