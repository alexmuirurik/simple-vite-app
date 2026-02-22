import { profiles } from "../../lib/profiles"
import type { User } from "../../types/user"

const UsersCard = ({
	users,
	active,
	setActive,
}: {
	users: User[] | null | undefined
	active: number
	setActive: React.Dispatch<React.SetStateAction<number>>
}) => {
	return (
		<div className="space-y-2">
			<div className="h-10 border-b border-neutral-300 p-2">
				<h2>Users</h2>
			</div>
			<div className="p-2">
				{users?.map((user) => {
					const isActive = user.id === active
					const proflePic = profiles.find(
						(profile) => profile.id === user.id,
					)?.avatar
					return (
						<div
							className={`${isActive ? "bg-teal-300" : ""} flex items-center gap-2 border border-neutral-200 rounded-md p-2 mb-1 cursor-pointer`}
							onClick={() => setActive(user.id)}
						>
							<div className="bg-teal-600 flex justify-center items-center h-12 w-12 rounded-full">
								<img
									src={proflePic}
									alt=""
									className="h-full w-full rounded-full"
								/>
							</div>
							<div className="space-y-1">
								<h2 className="text-xs font-semibold">{`${user.firstName} ${user.lastName}`}</h2>
								<p className="text-neutral-700 text-sm ">
									Start a conersion with {user.id}
								</p>
							</div>
						</div>
					)
				})}
			</div>
		</div>
	)
}

export default UsersCard
