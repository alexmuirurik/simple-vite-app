import { Suspense } from "react"
import Layout from "../components/layouts/layout"
import Loading from "../components/layouts/loading"
import ProfileCard from "../components/cards/profile-card"

const Profile = () => {
	return (
		<Suspense fallback={<Loading />}>
			<Layout>
				<div className="flex items-center gap-2">
					<ProfileCard />
					<div className="border border-neutral-300 rounded-md p-4 w-4/12">
						<h1>Profile</h1>
					</div>
				</div>
			</Layout>
		</Suspense>
	)
}

export default Profile
