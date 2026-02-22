import type { User } from "../../types/user"
import ChatsCard from "./chats-card"

const MessageCard = ({
	users,
	active,
}: {
	users: User[] | null | undefined
	active: number
}) => {
    const user = users?.find(user => user.id === active)
	return (
		<div className="flex flex-col justify-between h-full">
			<div className="border-b border-neutral-300 p-2">
				<h2>{ user?.firstName ?? "Select a user "}</h2>
			</div>
			<div className="border-b border-neutral-200 h-full p-4">
				<ChatsCard />
			</div>
			<div className="flex items-center gap-2 h-12 p-2">
				<input
					className="border border-neutral-200 rounded-md w-full p-2"
					type="text"
					placeholder="Type a message..."
				/>
				<button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-8 py-2 rounded-md cursor-pointer">
					<span className="font-bold">Send</span>
				</button>
			</div>
		</div>
	)
}

export default MessageCard
