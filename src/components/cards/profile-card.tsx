import { useState } from "react"

const ProfileCard = () => {
    const [firstName, setFirstName] = useState("")
	const [lastName, setLastName] = useState("")
    
	return (
		<div className="border border-neutral-300 rounded-md p-4 space-y-4 w-full">
			<div className="flex items-center gap-2 border border-neutral-300 w-fit py-2 ps-2 pe-8">
				<div className="border border-neutral-300 rounded-full h-10 w-10">
					<img
                        className="border border-neutral-300 rounded-full h-10 w-10"
						src="https://i.pinimg.com/736x/62/fa/5c/62fa5c18b0a9879b8879e128c817d318.jpg"
						alt=""
					/>
				</div>
				<button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-8 py-2 rounded cursor-pointer">
					<span className="font-bold">Upload</span>
				</button>
			</div>
			<div className="flex items-center space-between gap-2 w-full">
				<div className="w-full">
					<label htmlFor="firstName">First Name</label>
					<div className="mt-2">
						<input
							type="text"
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							className="border border-neutral-200 rounded-md px-4 py-2 w-full"
							id="firstName"
						/>
					</div>
				</div>
				<div className="w-full">
					<label htmlFor="lastName">Last Name</label>
					<div className="mt-2">
						<input
							type="text"
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
							className="border border-neutral-200 rounded-md px-4 py-2 w-full"
							id="lastName"
						/>
					</div>
				</div>
			</div>
			<div className="w-full">
				<label htmlFor="email">Email</label>
				<div className="mt-2">
					<input
						className="border border-neutral-200 rounded-md px-4 py-2 w-full"
						disabled
					/>
				</div>
			</div>
		</div>
	)
}

export default ProfileCard
