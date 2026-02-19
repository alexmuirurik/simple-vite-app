const Hero = () => {
	return (
		<div className="flex flex-col justify-center items-center py-6 space-y-4 w-full">
			<span>Hero</span>
			<h1 className="text-4xl font-bold">Discover our latest news</h1>
			<div className="w-8/12">
				<h3 className="text-lg text-center">
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
					non risus. Suspendisse lectus tortor, dignissim sit amet,
					adipiscing nec, ultricies sed, dolor.
				</h3>
			</div>
			<div className="flex justify-center items-center gap-4">
				<input
					className="border border-neutral-200 rounded-md px-4 py-2"
					type="text"
					placeholder="Search..."
				/>
				<button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 rounded cursor-pointer">
					<span className="font-bold">Search</span>
				</button>
			</div>
		</div>
	)
}

export default Hero
