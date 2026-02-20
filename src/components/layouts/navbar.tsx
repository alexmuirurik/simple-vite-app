import { Link } from "react-router-dom"
import type { User } from "../../types/user"

const Navbar = ({ user }: { user: User | null }) => {
	console.log(user)
	return (
		<nav className="bg-white py-2 border-y border-neutral-300 rounded-2xl">
			<div className="flex justify-between items-center mx-auto max-w-7xl">
				<div className="flex items-center gap-8">
					<h1 className="text-md text-green-600 font-bold italic">
						{user?.firstName ? user.firstName : "ViteApp"}
					</h1>
					<div className="flex items-center gap-4">
						<Link to="/" className="text-blue-700 text-sm">
							Home
						</Link>
						<Link to="/about" className="text-blue-700 text-sm">
							Messages
						</Link>
						<Link to="/users" className="text-blue-700 text-sm">
							Users
						</Link>
					</div>
				</div>
				<div className="flex items-center gap-4">
					{user?.firstName ? (
						<>
							<button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-8 py-2 rounded cursor-pointer">
								Create Post
							</button>
							<button className="bg-blue-900 hover:bg-blue-800 text-blue-100 px-8 py-2 rounded cursor-pointer">
								Logout
							</button>
						</>
					) : (
						<>
							<Link
								to="/login"
								className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-8 py-2 rounded cursor-pointer"
							>
								Login
							</Link>
							<Link
								to="/signup"
								className="bg-blue-900 hover:bg-blue-800 text-blue-100 px-8 py-2 rounded cursor-pointer"
							>
								Signup
							</Link>
						</>
					)}
				</div>
			</div>
		</nav>
	)
}

export default Navbar
