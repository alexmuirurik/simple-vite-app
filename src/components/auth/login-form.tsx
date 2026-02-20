import { useState, type SubmitEvent } from "react"
import { unauthAxios } from "../../lib/axios"

const LoginForm = () => {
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
				alert(res.data.token)
				window.location.reload()
			}
		} catch (error: any) {
			setLoading(false)
			setError(error.response.data.error || "Something went wrong")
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
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className="border border-neutral-200 rounded-md px-4 py-2"
					id="password"
				/>
			</div>
			{error && <div className="text-red-600">{error}</div>}
			<div className="flex justify-end items-center">
				<button
					type="submit"
					className="bg-blue-100 hover:bg-blue-200 text-blue-800 w-full px-16 py-2 rounded cursor-pointer"
				>
					<span className="font-bold">
						{loading ? "Loading..." : "Login"}
					</span>
				</button>
			</div>
		</form>
	)
}

export default LoginForm
