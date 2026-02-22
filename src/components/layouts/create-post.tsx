import ReactQuill from "react-quill-new"
import "react-quill-new/dist/quill.snow.css"
import {
	useState,
	type Dispatch,
	type SetStateAction,
	type SubmitEvent,
} from "react"
import { FaSpinner, FaX } from "react-icons/fa6"
import { authAxios } from "../../lib/axios"
import { useNavigate } from "react-router-dom"
import { usePosts } from "../../hooks/usePosts"

const CreatePost = ({
	showCreatePost,
	setShowCreatePost,
}: {
	showCreatePost: boolean
	setShowCreatePost: Dispatch<SetStateAction<boolean>>
}) => {
    const navigate = useNavigate()
    const post = usePosts()
    const [loading, setLoading] = useState(false)
	const [success, setSuccess] = useState("")
	const [error, setError] = useState("")
	const [title, setTitle] = useState("")
	const [body, setBody] = useState("")

	const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
		try {
			e.preventDefault()
			setError("")
			setSuccess("")
            setLoading(true)
			const res = await authAxios.post("/posts", {
				title,
				content: body,
                published: true,
			})

			if (res.status !== 200) {
				return setError("Error creating post")
			}

			setSuccess("Post created successfully")
			setTimeout(() => {
				setShowCreatePost(false)
				navigate('/')
                post.refetch()
                setBody('')
                setTitle('')
			}, 1000)
		} catch (error) {
			setError("Error creating post")
            console.log(error)
		} finally{
            setLoading(false)
        }
	}

	return (
		<div
			className={`absolute bg-neutral-500/50 ${showCreatePost ? "flex" : "hidden"} justify-center items-center h-screen w-screen top-0 left-0`}
		>
			<div className="bg-neutral-100 border border-neutral-300 rounded-md shadow-lg h-150 w-150">
				<div className="flex justify-between items-center p-4 border-b border-neutral-300">
					<h1>Create Post</h1>
					<FaX
						className="hover:bg-neutral-200 border border-neutral-300 rounded-sm p-1.5 h-6 w-9 cursor-pointer"
						onClick={() => setShowCreatePost(false)}
					/>
				</div>
				<div className="space-y-4 p-4">
					<form className="space-y-4" onSubmit={handleSubmit}>
						<div className="flex flex-col gap-4">
							<label htmlFor="title">Title</label>
							<input
								type="text"
								value={title}
								onChange={(e) => setTitle(e.target.value)}
								className="border border-neutral-300 rounded-md px-4 py-2"
								id="title"
							/>
						</div>
						<div className="flex flex-col gap-4">
							<label htmlFor="body">Body</label>
							<ReactQuill
								theme="snow"
								value={body}
								onChange={setBody}
								id="body"
								style={{
									height: 250,
									borderRadius: 5,
                                    marginBottom: 30,
                                    fontFamily: 'fantasy',
                                    lineHeight: 1.5,
								}}
							/>
						</div>
						{error && (
							<div className="text-red-600 text-center">
								{error}
							</div>
						)}
						{success && (
							<div className="text-green-600 text-center">
								{success}
							</div>
						)}
						<div className="flex justify-between">
							<button
								type="submit"
								className="bg-blue-100 hover:bg-blue-200 flex items-center justify-center gap-2 text-blue-800 border border-neutral-200 px-4 py-2 rounded cursor-pointer w-full"
							>
								<span className="font-bold">Create</span>
                                {loading && <FaSpinner className="animate-spin" />}
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
	)
}

export default CreatePost
