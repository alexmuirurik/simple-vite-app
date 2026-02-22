import Layout from "../components/layouts/layout"
import Hero from "../components/layouts/hero"
import Sidebar from "../components/layouts/sidebar"
import PostsCard from "../components/cards/posts-card"

const Dashboard = () => {
	return (
		<Layout>
			<Hero />
			<div className="flex gap-4">
				<div className="w-9/12 border border-neutral-200 rounded-md">
					<PostsCard />
				</div>
				<div className="w-3/12 border border-neutral-200 rounded-md">
					<Sidebar />
				</div>
			</div>
		</Layout>
	)
}

export default Dashboard
