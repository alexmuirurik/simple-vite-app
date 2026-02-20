import { useState, type SubmitEvent } from "react"
import { unauthAxios } from "../../lib/axios"
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa"
import { useNavigate } from "react-router-dom"

const SignupForm = () => {
    const navigate = useNavigate()
	const [firstName, setFirstName] = useState("")
	const [lastName, setLastName] = useState("")
	const [showPassword, setShowPassword] = useState(false)
	const [confirmPassword, setConfirmPassword] = useState("")
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [error, setError] = useState("")
	const [success, setSuccess] = useState("")
	const [loading, setLoading] = useState(false)

	const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
		e.preventDefault()
		setLoading(true)
		try {
			const res = await unauthAxios.post("/auth/register", {
				firstName,
				lastName,
				email,
				password,
			})

			if (res.status !== 200) {
				return setError("Invalid credentials")
			}

			setSuccess("User created successfully login to continue")
			setTimeout(() => {
			    navigate('/login')
			}, 1000)
			setLoading(false)
		} catch (error) {
			setError("Error signing up please try again")
			setLoading(false)
		}
	}

	return (
		<form className="space-y-4 mt-4 w-full" onSubmit={handleSubmit}>
			<div className="flex items-center space-between gap-2 w-full">
				<div className="w-full">
					<label htmlFor="firstName">First Name</label>
					<div className="mt-2">
						<input
							type="text"
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							className="border border-neutral-200 rounded-md px-4 py-2 w-full"
							id="firstName"
						/>
					</div>
				</div>
				<div className="w-full">
					<label htmlFor="lastName">Last Name</label>
					<div className="mt-2">
						<input
							type="text"
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
							className="border border-neutral-200 rounded-md px-4 py-2 w-full"
							id="lastName"
						/>
					</div>
				</div>
			</div>
			<div className="w-full">
				<label htmlFor="email">Email</label>
				<div className="mt-2">
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="border border-neutral-200 rounded-md px-4 py-2 w-full"
						id="email"
					/>
				</div>
			</div>
			<div className="flex items-center justify-between gap-2 w-full">
				<div className="w-full">
					<label htmlFor="password">Password</label>
					<div className="relative flex items-center mt-2">
						<input
							type={showPassword ? "text" : "password"}
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className={`border ${confirmPassword === password ? "border-teal-600" : "border-red-600"} rounded-md px-4 py-2 w-full`}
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
				<div className="w-full">
					<label htmlFor="confirm_password">Confirm Password</label>
					<div className="relative flex items-center mt-2">
						<input
							type={showPassword ? "text" : "password"}
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							className={`border ${confirmPassword === password ? "border-teal-600" : "border-red-600"} rounded-md px-4 py-2 w-full`}
							id="confirm_password"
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
			</div>
			{error && <div className="text-red-600 text-center">{error}</div>}
			{success && (
				<div className="text-green-600 text-center">{success}</div>
			)}
			<div className="flex justify-end items-center">
				<button
					className="bg-blue-100 hover:bg-blue-200 flex justify-center items-center gap-2 text-blue-800 w-full px-16 py-2 rounded cursor-pointer"
					type="submit"
				>
					<span>Signup</span>
					{loading && <FaSpinner className="animate-spin" />}
				</button>
			</div>
		</form>
	)
}

export default SignupForm
