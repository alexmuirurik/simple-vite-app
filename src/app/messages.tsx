import { useState } from "react"
import MessageCard from "../components/cards/message-card"
import UsersCard from "../components/cards/users-card"
import Layout from "../components/layouts/layout"
import { useUsers } from "../hooks/useUsers"

const Messages = () => {
	const [active, setActive] = useState(0)
	const { data: users } = useUsers()
	return (
		<Layout>
			<div className="flex border border-neutral-300 rounded-md h-160">
				<div className="border-e border-neutral-300 w-4/12 h-full overflow-y-scroll">
					<UsersCard
						users={users}
						active={active}
						setActive={setActive}
					/>
				</div>
				<div className="w-8/12 h-full">
					<MessageCard users={users} active={active} />
				</div>
			</div>
		</Layout>
	)
}

export default Messages
