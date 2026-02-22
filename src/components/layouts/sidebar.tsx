const Sidebar = () => {
	return (
		<>
			<div className="p-4">
				<h1>Hello Vite!</h1>
			</div>
			<div className="border-t border-neutral-300 space-y-4 p-4">
				<div className="border border-neutral-300 rounded-md overflow-hidden">
					<img
						className="object-cover"
						src="https://i.pinimg.com/736x/8a/c5/ff/8ac5ff29475d75d8449ae054b0cba3d2.jpg"
						alt=""
					/>
				</div>
				<div className="border border-neutral-300 rounded-md overflow-hidden">
					<img
						className="object-cover"
						src="https://i.pinimg.com/736x/45/c9/51/45c951bebdc17beb65da360523dac542.jpg"
						alt=""
					/>
				</div>
			</div>
		</>
	)
}

export default Sidebar
