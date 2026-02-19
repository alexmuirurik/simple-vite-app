import { Link } from "react-router-dom"

const Navbar = () => {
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
					<button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded cursor-pointer">
						<span className="font-bold">Login</span>
					</button>
					<button className="bg-blue-800 hover:bg-blue-700 text-white px-4 py-2 rounded cursor-pointer">
						<span className="font-bold">Sign Up</span>
					</button>
				</div>
			</div>
		</nav>
	)
}

export default Navbar
