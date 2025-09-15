import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export default function Profile() {
	const [comments, setComments] = useState([
		{ id: 1, author: 'Coordinator A', text: 'Great session on Django!', time: '2d ago' },
		{ id: 2, author: 'Coordinator B', text: 'Please share slides.', time: '5d ago' },
	])
	const [newComment, setNewComment] = useState('')

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
				<p className="text-sm text-zinc-600 mt-1">Your details and comments.</p>
			</div>
			<div className="grid gap-6 md:grid-cols-3">
				<div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-card">
					<div className="size-16 rounded-full bg-zinc-900 text-white grid place-items-center text-xl font-semibold">I</div>
					<div className="mt-3">
						<div className="font-medium">Instructor</div>
						<div className="text-sm text-zinc-600">instructor@example.com</div>
					</div>
				</div>
				<div className="md:col-span-2 rounded-xl border border-zinc-200 bg-white p-6 shadow-card">
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-semibold">Comments</h2>
						<form
							onSubmit={(e) => {
								e.preventDefault()
								if (!newComment.trim()) return
								setComments((prev) => [
									...prev,
									{ id: Date.now(), author: 'You', text: newComment, time: 'just now' },
								])
								setNewComment('')
							}}
							className="flex items-center gap-2"
						>
							<Input value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Add a comment" />
							<Button type="submit">Post</Button>
						</form>
					</div>
					<div className="mt-4 space-y-4">
						{comments.map((c) => (
							<div key={c.id} className="border border-zinc-200 rounded-lg p-3">
								<div className="text-sm font-medium">{c.author}</div>
								<div className="text-sm text-zinc-700 mt-1">{c.text}</div>
								<div className="text-xs text-zinc-500 mt-1">{c.time}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
