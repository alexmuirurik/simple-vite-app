import type React from "react"
import Navbar from "./navbar"
import { useUser } from "../../hooks/useUser"
import CreatePost from "./create-post"
import { useState } from "react"

const Layout = ({ children }: { children: React.ReactNode }) => {
	const { data: user } = useUser()
	const [showCreatePost, setShowCreatePost] = useState(false)

	return (
		<div className="relative bg-neutral-100 min-h-screen">
			<Navbar user={user} setShowCreatePost={setShowCreatePost} />
			<div className="mx-auto max-w-7xl py-4 ">{children}</div>
			<CreatePost
				showCreatePost={showCreatePost}
				setShowCreatePost={setShowCreatePost}
			/>
		</div>
	)
}

export default Layout
