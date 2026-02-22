export type Post = {
    id: number
    title: string
    content: string
    published: boolean
}

export type PostResponse = {
    post: Post
}