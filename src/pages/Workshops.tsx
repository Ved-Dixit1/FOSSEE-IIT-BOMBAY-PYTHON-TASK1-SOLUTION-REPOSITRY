import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import '../styles/workshops.css'
import { Link } from 'react-router-dom'

type Workshop = { id: string; title: string; date: string; location: string; status: 'upcoming' | 'completed' }

const MOCK: Workshop[] = [
	{ id: 'W-001', title: 'Python Basics', date: '2025-09-20', location: 'Online', status: 'upcoming' },
	{ id: 'W-002', title: 'Data Analysis', date: '2025-09-22', location: 'Mumbai', status: 'upcoming' },
	{ id: 'W-003', title: 'Django Bootcamp', date: '2025-08-10', location: 'Pune', status: 'completed' },
]

export default function Workshops() {
	return (
		<div className="space-y-6">
			<div className="workshops-header">
				<div>
					<h1 className="text-2xl font-semibold tracking-tight">Workshops</h1>
					<p className="text-sm text-zinc-600 mt-1">Browse and manage workshops.</p>
				</div>
				<div className="workshops-actions">
					<Input placeholder="Search" className="w-56" />
					<Button asChild>
						<Link to="/create">New</Link>
					</Button>
				</div>
			</div>

			<div className="workshops-table">
				<div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 text-sm text-zinc-600">
					<div className="col-span-3">Title</div>
					<div className="col-span-3">Date</div>
					<div className="col-span-3">Location</div>
					<div className="col-span-3 text-right">Status</div>
				</div>
				<div className="divide-y divide-zinc-200">
					{MOCK.map((w) => (
						<div key={w.id} className="workshops-row grid grid-cols-1 md:grid-cols-12 gap-4 px-4 py-4 transition-colors">
							<div className="md:col-span-3 font-medium">{w.title}</div>
							<div className="md:col-span-3 text-zinc-700">{w.date}</div>
							<div className="md:col-span-3 text-zinc-700">{w.location}</div>
							<div className="md:col-span-3 md:text-right">
								<Badge color={w.status === 'upcoming' ? 'emerald' : 'zinc'}>{w.status}</Badge>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
