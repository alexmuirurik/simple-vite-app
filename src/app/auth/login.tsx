import { useNavigate } from "react-router-dom"
import LoginForm from "../../components/auth/login-form"
import Layout from "../../components/layouts/layout"
import { useUser } from "../../hooks/useUser"
import Loading from "../../components/layouts/loading"

const Login = () => {
    const navigate = useNavigate()
    const {data: user, isLoading} = useUser()

    if (!isLoading && user) return navigate('/')

	return (
		<Layout>
			<div className="flex justify-center items-center mt-8">
				<div className="flex flex-col justify-center items-center border border-neutral-200 w-120 rounded-md p-4">
					<div className="div">
						<h1 className="text-2xl font-bold">Welcome Back</h1>
						<p className="text-sm">
							<span>Don't have an account?</span>
							<span> Signup</span>
						</p>
					</div>
					<div className="w-full">
						{isLoading ? (
							<Loading />
						) : (
							<LoginForm />
						)}
					</div>
				</div>
			</div>
		</Layout>
	)
}

export default Login
