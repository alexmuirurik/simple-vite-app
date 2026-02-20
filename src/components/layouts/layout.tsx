import type React from "react"
import Navbar from "./navbar"
import { useUser } from "../../hooks/useUser"

const Layout = ({ children }: { children: React.ReactNode }) => {
	const {data: user} = useUser()
	return (
		<div className="bg-neutral-100 min-h-screen">
			<Navbar user={user} />
			<div className="mx-auto max-w-7xl py-4 ">{children}</div>
		</div>
	)
}

export default Layout
