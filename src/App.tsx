import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Workshops from './pages/Workshops'
import ProposeWorkshop from './pages/ProposeWorkshop'
import CreateWorkshop from './pages/CreateWorkshop'
import Profile from './pages/Profile'
import Login from './pages/Login'
import { useAuthStore } from './store/auth'

function Protected({ children }: { children: JSX.Element }) {
	const { isAuthenticated } = useAuthStore()
	if (!isAuthenticated) return <Navigate to="/login" replace />
	return children
}

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/login" element={<Login />} />
				<Route
					path="/"
					element={
						<Protected>
							<AppLayout>
								<Dashboard />
							</AppLayout>
						</Protected>
					}
				/>
				<Route
					path="/dashboard"
					element={
						<Protected>
							<AppLayout>
								<Dashboard />
							</AppLayout>
						</Protected>
					}
				/>
				<Route
					path="/workshops"
					element={
						<Protected>
							<AppLayout>
								<Workshops />
							</AppLayout>
						</Protected>
					}
				/>
				<Route
					path="/propose"
					element={
						<Protected>
							<AppLayout>
								<ProposeWorkshop />
							</AppLayout>
						</Protected>
					}
				/>
				<Route
					path="/create"
					element={
						<Protected>
							<AppLayout>
								<CreateWorkshop />
							</AppLayout>
						</Protected>
					}
				/>
				<Route
					path="/profile"
					element={
						<Protected>
							<AppLayout>
								<Profile />
							</AppLayout>
						</Protected>
					}
				/>
			</Routes>
		</BrowserRouter>
	)
}
