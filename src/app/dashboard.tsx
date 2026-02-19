import Layout from "../components/layouts/layout"
import Hero from "../components/layouts/hero"
import {
	QueryClient,
	QueryClientProvider,
	useQuery,
} from "@tanstack/react-query"

const queryClient = new QueryClient()

const Dashboard = () => {
	return (
		<Layout>
			<Hero />
			<div className="flex gap-4">
				<div className="w-9/12">
					{
						<div className="App">
							<div className="mb-4">
								<h1>Hello Vite!</h1>
							</div>
							<div className="grid grid-cols-3 gap-4">
								{users.map((user) => (
									<div
										className="border rounded-md p-4"
										key={user.username}
									>
										<h2>{user.name}</h2>
										<p>{user.email}</p>
									</div>
								))}
							</div>
						</div>
					}
				</div>
				<div className="w-3/12">
					<div className="">
						<div className="mb-4">
							<h1>Hello Vite!</h1>
						</div>
						<div className="space-y-4">
							<div className="border rounded-md p-4">
								<h2>Sidebar</h2>
								<p>Sidebar</p>
							</div>
							<div className="border rounded-md p-4">
								<h2>Sidebar</h2>
								<p>Sidebar</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</Layout>
	)
}

export default Dashboard
