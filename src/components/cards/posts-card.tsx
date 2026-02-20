import { usePosts } from "../../hooks/usePosts"

const PostsCard = () => {
	const { data: posts, isLoading } = usePosts()
	console.log(posts)
	return (
		<div className="grid grid-cols-3 gap-4">
			{isLoading ? (
				<h1>Loading...</h1>
			) : posts ? (
				posts.map((post: any) => (
					<div
						className="relative border border-neutral-300 rounded-md space-y-2"
						key={post.id}
					>
						<img
							src={'https://images.pexels.com/photos/35802454/pexels-photo-35802454.jpeg'}
							alt="avatar"
							className="h-40 w-full object-cover rounded-t-md"
						/>
						<div className="space-y-2 p-2">
							<h2 className="font-semibold">
								{post.title}
							</h2>
							<p className="text-neutral-700 text-sm ">
								{post.body}
							</p>
						</div>
					</div>
				))
			) : (
				<h1>No posts found</h1>
			)}
		</div>
	)
}

export default PostsCard
