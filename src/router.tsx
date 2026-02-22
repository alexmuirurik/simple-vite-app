import { Routes, Route } from "react-router-dom"
import Dashboard from "./app/dashboard"
import Post from "./app/post"
import Messages from "./app/messages"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Login from "./app/auth/login"
import Signup from "./app/auth/signup"
import Profile from "./app/profile"

const queryClient = new QueryClient()

const Router = () => (
	<QueryClientProvider client={queryClient}>
		<Routes>
			<Route path="/" element={<Dashboard />} />
			<Route path="/messages" element={<Messages />} />
			<Route path="/profile" element={<Profile />} />
			<Route path="/post" element={<Post />} />
			<Route path="/login" element={<Login />} />
			<Route path="/signup" element={<Signup />} />
		</Routes>
	</QueryClientProvider>
)

export default Router
