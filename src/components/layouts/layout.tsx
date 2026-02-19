import type React from "react"
import Navbar from "./navbar"

const Layout = ({children}: {children: React.ReactNode}) => {
	return (
		<div className="bg-neutral-100">
            <Navbar />
			<div className="mx-auto max-w-7xl py-4 ">
				{children}
			</div>
		</div>
	)
}

export default Layout