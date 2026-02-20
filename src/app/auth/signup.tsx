import Layout from "../../components/layouts/layout"

const Signup = () => {
	return (
		<Layout>
			<div className="flex justify-center items-center mt-8">
				<div className="flex flex-col justify-center items-center border border-neutral-200 w-150 rounded-md p-4">
					<h1 className="text-2xl font-bold">Welcome Back</h1>
					<p className="text-sm">
						<span>Don't have an account?</span>
                        <span> Signup</span>
					</p>

				</div>
			</div>
		</Layout>
	)
}

export default Signup
