import { FaSpinner } from "react-icons/fa"

const Loading = () => {
	return (
		<div className="flex justify-center items-center h-screen w-screen">
			<FaSpinner className="text-xl text-teal-600 animate-spin" />
		</div>
	)
}

export default Loading
