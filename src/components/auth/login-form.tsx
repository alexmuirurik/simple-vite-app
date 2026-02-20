import { useState, type SubmitEvent } from "react"
import { unauthAxios } from "../../lib/axios"
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa"

const LoginForm = () => {
	const [showPassword, setShowPassword] = useState(false)
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [error, setError] = useState("")
	const [loading, setLoading] = useState(false)

	const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
		try {
			e.preventDefault()
			setLoading(true)
			if (!email || !password) {
				setLoading(false)
				return setError("Email and password are required")
			}

			const res = await unauthAxios.post("/auth/login", {
				email,
				password,
			})

			if (res.status !== 200) {
				setLoading(false)
				return setError(res.statusText)
			}

			if (res.data.token) {
				console.log(res.data.token)
				setLoading(false)
				localStorage.setItem("authToken", res.data.token)
				window.location.pathname = "/"
			}
		} catch (error: any) {
			setLoading(false)
			setError("Check your credentials and try again")
		}
	}
	return (
		<form className="space-y-4" onSubmit={handleSubmit}>
			<div className="flex flex-col gap-4">
				<label htmlFor="email">Email</label>
				<input
					type="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					className="border border-neutral-200 rounded-md px-4 py-2"
					id="email"
				/>
			</div>
			<div className="flex flex-col gap-4">
				<label htmlFor="password">Password</label>
				<div className="relative flex items-center">
					<input
						type={showPassword ? "text" : "password"}
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="border border-neutral-200 rounded-md px-4 py-2 w-full"
						id="password"
					/>
					{showPassword ? (
						<FaEyeSlash
							className="absolute right-4 text-neutral-600 cursor-pointer"
							onClick={() => setShowPassword(!showPassword)}
						/>
					) : (
						<FaEye
							className="absolute right-4 text-neutral-600 cursor-pointer"
							onClick={() => setShowPassword(!showPassword)}
						/>
					)}
				</div>
			</div>
			{error && <div className="text-red-600 text-center">{error}</div>}
			<div className="flex justify-end items-center">
				<button
					className="bg-blue-100 hover:bg-blue-200 flex justify-center items-center gap-2 text-blue-800 w-full px-16 py-2 rounded cursor-pointer"
					type="submit"
				>
					<span>Login</span>
					{loading && <FaSpinner className="animate-spin" />}
				</button>
			</div>
		</form>
	)
}

export default LoginForm
