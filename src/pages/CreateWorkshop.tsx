import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { useState } from 'react'
import '../styles/forms.css'

export default function CreateWorkshop() {
	const [created, setCreated] = useState(false)
	return (
		<div className="max-w-2xl">
			<h1 className="text-2xl font-semibold tracking-tight">Create Workshop</h1>
			<p className="text-sm text-zinc-600 mt-1">Define schedule and capacities.</p>
			<form onSubmit={(e) => { e.preventDefault(); setCreated(true) }} className="form-grid">
				<label className="form-label full">
					<span>Title</span>
					<Input />
				</label>
				<label className="form-label">
					<span>Start Date</span>
					<Input type="date" />
				</label>
				<label className="form-label">
					<span>End Date</span>
					<Input type="date" />
				</label>
				<label className="form-label">
					<span>Capacity</span>
					<Input type="number" min={1} />
				</label>
				<label className="form-label">
					<span>Location</span>
					<Input />
				</label>
				<label className="form-label full">
					<span>Notes</span>
					<textarea rows={4} className="textarea" />
				</label>
				<div className="full">
					<Button type="submit">Create</Button>
					{created && <span className="ml-3 text-sm text-emerald-600">Workshop created</span>}
				</div>
			</form>
		</div>
	)
}
