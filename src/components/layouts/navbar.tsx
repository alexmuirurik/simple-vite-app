import { Link } from "react-router-dom"
import type { User } from "../../types/user"
import Logout from "./logout"
import { useLocation } from "react-router-dom"

const Navbar = ({
	user,
	setShowCreatePost,
}: {
	user?: User | null | undefined
	setShowCreatePost?: React.Dispatch<React.SetStateAction<boolean>>
}) => {
	const location = useLocation()
	const currLocation = location.pathname === "/"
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
						<Link to="/messages" className="text-blue-700 text-sm">
							Messages
						</Link>
						{user?.firstName && (
							<Link
								to="/profile"
								className="text-blue-700 text-sm"
							>
								Profile
							</Link>
						)}
					</div>
				</div>
				<div className="flex items-center gap-4">
					{user?.firstName ? (
						<>
							{currLocation && (
								<button
									className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-8 py-2 rounded cursor-pointer"
									onClick={() => setShowCreatePost?.(true)}
								>
									Create Post
								</button>
							)}
							<Logout />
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
