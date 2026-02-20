import { Link } from "react-router-dom"
import LoginForm from "../../components/auth/login-form"
import Layout from "../../components/layouts/layout"
import { useUser } from "../../hooks/useUser"
import Loading from "../../components/layouts/loading"

const Login = () => {
	const { data: user, isLoading } = useUser()
	if (!isLoading && user) return (window.location.pathname = "/")

	return (
		<Layout>
			<div className="flex justify-center items-center mt-8">
				<div className="flex flex-col justify-center items-center border border-neutral-200 w-120 rounded-md p-4">
					<div className="div">
						<h1 className="text-2xl font-bold">Welcome Back</h1>
						<div className="flex items-center gap-1 text-sm">
							<span>Don't have an account?</span>
							<Link
								className="text-blue-600 font-semibold"
								to="/signup"
							>
								Signup
							</Link>
						</div>
					</div>
					<div className="w-full">
						{isLoading ? <Loading /> : <LoginForm />}
					</div>
				</div>
			</div>
		</Layout>
	)
}

export default Login
