import { Link } from "react-router-dom"
import type { User } from "../../types/user"

const Navbar = ({ user }: { user: User | null }) => {
	return (
		<nav className="bg-white py-2 border-y border-neutral-300 rounded-2xl">
			<div className="flex justify-between items-center mx-auto max-w-7xl">
				<div className="flex items-center gap-8">
					<h1 className="text-md text-green-600 font-bold italic">
						ViteApp
					</h1>
					<div className="flex items-center gap-4">
						<Link to="/" className="text-blue-700 font-semibold">
							Home
						</Link>
						<Link
							to="/about"
							className="text-blue-700 font-semibold"
						>
							About
						</Link>
						<Link
							to="/users"
							className="text-blue-700 font-semibold"
						>
							Users
						</Link>
					</div>
				</div>

				<div className="flex items-center gap-4">
					Hello {user?.firstName}
				</div>
			</div>
		</nav>
	)
}

export default Navbar
