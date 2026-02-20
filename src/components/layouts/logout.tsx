const Logout = () => {
	const handleLogout = () => {
		localStorage.removeItem("authToken")
		window.location.reload()
	}
	return (
		<button
			className="bg-blue-900 hover:bg-blue-800 text-blue-100 px-8 py-2 rounded cursor-pointer"
			onClick={handleLogout}
		>
			Logout
		</button>
	)
}

export default Logout
