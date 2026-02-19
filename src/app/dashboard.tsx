import Layout from "../components/layouts/layout"
import Hero from "../components/layouts/hero"
import { useUser } from "../hooks/useUser"
import Sidebar from "../components/layouts/sidebar"
import PostsCard from "../components/cards/posts-card"
import LoginForm from "../components/auth/login-form"

const Dashboard = () => {
	const { data: user, isLoading } = useUser()
	return (
		<Layout>
			<Hero />
			<div className="flex gap-4">
				<div className="w-9/12 border border-neutral-200 rounded-md p-4">
					{isLoading ? (
						<h1>Loading...</h1>
					) : user ? (
						<PostsCard />
					) : (
						<LoginForm />
					)}
				</div>
				<div className="w-3/12 border border-neutral-200 rounded-md p-4">
					<Sidebar />
				</div>
			</div>
		</Layout>
	)
}

export default Dashboard
