import { useQuery } from "@tanstack/react-query"

const fetchPosts = async () => {
    const res = await fetch("/posts")
    if(res.status === 200) return res.json()
    return null
}

export const usePosts = () => {
    return useQuery({
        queryKey: ["posts"],
        queryFn: fetchPosts,
        retry: false,
    })
}