import { authAxios } from "../lib/axios"
import { useQuery } from "@tanstack/react-query"

const fetchUser = async () => {
	const res = await authAxios.get("/user")
	return res.data
}

export const useUser = () => {
	return useQuery({
		queryKey: ["user"],
		queryFn: fetchUser,
		retry: false,
	})
}
