import Layout from "../components/layouts/layout"
import Hero from "../components/layouts/hero"
import { useUser } from "../hooks/useUser"
import Sidebar from "../components/layouts/sidebar"
import PostsCard from "../components/cards/posts-card"
import Loading from "../components/layouts/loading"
import { useNavigate } from "react-router-dom"

const Dashboard = () => {
	const navigate = useNavigate()
	const { data: user, isLoading } = useUser()

	if (!user) navigate("/login")
	return (
		<Layout>
			<Hero />
			<div className="flex gap-4">
				<div className="w-9/12 border border-neutral-200 rounded-md p-4">
					{isLoading ? <Loading /> : <PostsCard />}
				</div>
				<div className="w-3/12 border border-neutral-200 rounded-md p-4">
					<Sidebar />
				</div>
			</div>
		</Layout>
	)
}

export default Dashboard
