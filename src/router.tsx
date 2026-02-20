import { Routes, Route } from "react-router-dom"
import Dashboard from "./app/dashboard"
import About from "./app/about"
import Post from "./app/post"
import Messages from "./app/messages"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Login from "./app/auth/login"
import Signup from "./app/auth/signup"

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
		},
	},
})

const Router = () => (
	<QueryClientProvider client={queryClient}>
		<Routes>
			<Route path="/" element={<Dashboard />} />
			<Route path="/about" element={<About />} />
			<Route path="/users" element={<Messages />} />
			<Route path="/post" element={<Post />} />
			<Route path="/login" element={<Login />} />
			<Route path="/signup" element={<Signup />} />
		</Routes>
	</QueryClientProvider>
)

export default Router
