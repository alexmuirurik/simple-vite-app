import { Link } from "react-router-dom"
import SignupForm from "../../components/auth/signup-form"
import AuthLayout from "../../components/layouts/auth-layout"

const Signup = () => {
	return (
		<AuthLayout>
			<div className="flex justify-center items-center mt-8">
				<div className="flex flex-col justify-center items-center border border-neutral-200 w-150 rounded-md p-4">
					<h1 className="text-2xl font-bold">Welcome Back</h1>
					<div className="flex items-center gap-1 text-sm">
						<span>Already have an account?</span>
						<Link className="text-blue-600 font-bold" to="/login">
							Login
						</Link>
					</div>
					<SignupForm />
				</div>
			</div>
		</AuthLayout>
	)
}

export default Signup
