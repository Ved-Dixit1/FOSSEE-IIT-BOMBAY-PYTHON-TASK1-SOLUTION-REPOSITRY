import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import '../styles/dashboard.css'
import { Link } from 'react-router-dom'
import FeatureSlider from '../components/FeatureSlider'

export default function Dashboard() {
	return (
		<div className="space-y-6">
			<div className="rounded-xl border border-zinc-200 bg-gradient-to-r from-zinc-50 to-white p-5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
						<p className="text-sm text-zinc-600 mt-1">Here’s a quick look at your workshops and activity.</p>
					</div>
					<div className="flex items-center gap-2">
						<Button variant="secondary" asChild>
							<Link to="/workshops">Explore</Link>
						</Button>
						<Button asChild>
							<Link to="/create">New Workshop</Link>
						</Button>
					</div>
				</div>
			</div>

			<div className="dashboard-stats">
				<StatCard title="This Month" value="8" subtitle="Workshops" />
				<StatCard title="Upcoming" value="3" subtitle="Next 7 days" />
				<StatCard title="Attendees" value="126" subtitle="Total" />
				<StatCard title="Comments" value="14" subtitle="New" />
			</div>

			<div className="dashboard-grid">
				<Card>
					<CardHeader>
						<CardTitle>Upcoming schedule</CardTitle>
						<CardDescription>Next sessions and responsibilities</CardDescription>
					</CardHeader>
					<CardContent>
						<ul className="space-y-3 text-sm">
							<li className="flex items-center justify-between">
								<span className="text-zinc-700">Python Basics</span>
								<span className="text-zinc-500">Sep 20</span>
							</li>
							<li className="flex items-center justify-between">
								<span className="text-zinc-700">Data Analysis</span>
								<span className="text-zinc-500">Sep 22</span>
							</li>
						</ul>
					</CardContent>
				</Card>

				<Card className="lg:col-span-2">
					<CardHeader>
						<CardTitle>Engagement</CardTitle>
						<CardDescription>Attendance and comments trend</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="chart-placeholder">Chart placeholder</div>
					</CardContent>
				</Card>

				<FeatureSlider />
			</div>
		</div>
	)
}

function StatCard({ title, value, subtitle }: { title: string; value: string; subtitle: string }) {
	return (
		<Card className="dashboard-card">
			<CardHeader>
				<div className="text-sm text-zinc-500">{title}</div>
				<div className="mt-2 flex items-baseline gap-2">
					<div className="text-3xl font-semibold">{value}</div>
					<div className="text-xs text-zinc-500">{subtitle}</div>
				</div>
			</CardHeader>
		</Card>
	)
}
