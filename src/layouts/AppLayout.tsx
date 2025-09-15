import { ReactNode, useState } from 'react'
import Navbar from '../components/Navbar'
import { Link, NavLink } from 'react-router-dom'
import { CalendarPlus, Home, MessageSquare, NotebookPen, PieChart } from 'lucide-react'

export default function AppLayout({ children }: { children: ReactNode }) {
	const [sidebarOpen, setSidebarOpen] = useState(false)
	return (
		<div className="min-h-full">
			<Navbar onToggleSidebar={() => setSidebarOpen((v) => !v)} />
			<div className="flex">
				<aside className={`fixed md:sticky top-14 h-[calc(100dvh-56px)] w-64 bg-white border-r border-zinc-200 p-4 overflow-y-auto z-20 transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
					<div className="text-xs font-semibold text-zinc-500 mb-3">Overview</div>
					<nav className="grid gap-1">
						<NavItem to="/dashboard" icon={<Home className="size-4" />}>Dashboard</NavItem>
						<NavItem to="/workshops" icon={<PieChart className="size-4" />}>Workshops</NavItem>
						<NavItem to="/propose" icon={<NotebookPen className="size-4" />}>Propose Workshop</NavItem>
						<NavItem to="/create" icon={<CalendarPlus className="size-4" />}>Create Workshop</NavItem>
						<NavItem to="/profile" icon={<MessageSquare className="size-4" />}>Profile & Comments</NavItem>
					</nav>
				</aside>
				<main className="flex-1 md:ml-64 w-full">
					<div className="container-px py-6">
						{children}
					</div>
				</main>
			</div>
		</div>
	)
}

function NavItem({ to, icon, children }: { to: string; icon: ReactNode; children: ReactNode }) {
	return (
		<NavLink
			to={to}
			className={({ isActive }) => `inline-flex items-center gap-3 px-3 py-2 rounded-md text-sm ${isActive ? 'bg-zinc-900 text-white' : 'text-zinc-700 hover:bg-zinc-100'}`}
		>
			<span className="text-zinc-500">{icon}</span>
			{children}
		</NavLink>
	)
}
