import { useSuspenseQuery } from "@tanstack/react-query"
import { authAxios } from "../lib/axios"
import type { Post } from "../types/post"

const fetchPosts = async (): Promise<Post[] | null> => {
    const res = await authAxios.get("/posts")
    if(res.status !== 200) return null
    return res.data
}

export const usePosts = () => {
    return useSuspenseQuery({
        queryKey: ["posts"],
        queryFn: fetchPosts,
        retry: false,
    })
}