import { Link, NavLink } from 'react-router-dom'
import { Menu, LogOut } from 'lucide-react'
import { useAuthStore } from '../store/auth'
import { Button } from './ui/Button'
import '../styles/layout.css'
import ThemeSwitcher from './ThemeSwitcher'

export default function Navbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
	const { isAuthenticated, userName, logout } = useAuthStore()
	return (
		<header className="sticky top-0 z-30 app-header">
			<div className="container-px mx-auto h-14 flex items-center gap-4">
				<button aria-label="Toggle Menu" onClick={onToggleSidebar} className="inline-flex md:hidden p-2 rounded-md hover:bg-zinc-100">
					<Menu className="size-5" />
				</button>
				<Link to="/" className="font-semibold tracking-tight text-zinc-900">Workshop Booking</Link>
				<nav className="hidden md:flex items-center nav-links ml-6 text-sm">
					<NavItem to="/dashboard">Dashboard</NavItem>
					<NavItem to="/workshops">Workshops</NavItem>
					<NavItem to="/propose">Propose</NavItem>
					<NavItem to="/create">Create</NavItem>
				</nav>
				<div className="ml-auto flex items-center gap-3">
					<ThemeSwitcher />
					{isAuthenticated ? (
						<>
							<div className="hidden sm:flex items-center gap-2 text-sm text-zinc-700">
								<div className="user-avatar">
									{userName?.[0]?.toUpperCase() || 'U'}
								</div>
								<span className="max-w-[10rem] truncate">{userName}</span>
							</div>
							<Button onClick={logout} className="inline-flex items-center gap-2">
								<LogOut className="size-4" /> Logout
							</Button>
						</>
					) : (
						<Button asChild>
							<Link to="/login">Login</Link>
						</Button>
					)}
				</div>
			</div>
		</header>
	)
}

function NavItem({ to, children }: { to: string; children: React.ReactNode }) {
	return (
		<NavLink
			to={to}
			className={({ isActive }) => `px-3 py-1.5 rounded-md ${isActive ? 'bg-zinc-900 text-white' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'}`}
		>
			{children}
		</NavLink>
	)
}
