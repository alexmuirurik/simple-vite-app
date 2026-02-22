const chats = [
	{
		id: 1,
		senderName: "John Doe",
		receiverName: "Jane Doe",
		message:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.",
		date: "10:00 AM",
	},
	{
		id: 2,
		senderName: "Jane Doe",
		receiverName: "John Doe",
		message:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.",
		date: "10:00 AM",
	},
	{
		id: 3,
		senderName: "John Doe",
		receiverName: "Jane Doe",
		message:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor.",
		date: "10:00 AM",
	},
]

const ChatsCard = () => {
	return (
		<div className={`space-y-4`}>
			{chats.map((chat) => {
				const isSent = chat.senderName === "John Doe"
				return (
					<div
						className={`border border-neutral-300 rounded-md p-4 w-fit ${isSent ? "bg-green-100 ml-auto" : "bg-red-100"}`}
						key={chat.id}
					>
						<div className="flex items-start justify-between gap-2">
							<img
								src="https://i.pinimg.com/736x/62/fa/5c/62fa5c18b0a9879b8879e128c817d318.jpg"
								alt=""
								className="h-8 w-8 rounded-full"
							/>
							<div>
								<h2 className="text-sm font-semibold">
									{chat.senderName}
								</h2>
								<p className="text-neutral-700 text-sm">
									{chat.message.slice(0, 50)}
								</p>
							</div>
							<p className="text-neutral-700 text-xs italic">
								{chat.date}
							</p>
						</div>
					</div>
				)
			})}
		</div>
	)
}

export default ChatsCard
