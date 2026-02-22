import { authAxios } from "../lib/axios"
import { useSuspenseQuery } from "@tanstack/react-query"
import type { User } from "../types/user"

const fetchUser = async (): Promise<User | null> => {
	if (!localStorage.getItem("authToken")) return null
	const res = await authAxios.get("/user")
	if(res.status !== 200) return null
	return res.data
}

export const useUser = () => {
	return useSuspenseQuery({
		queryKey: ["user"],
		queryFn: fetchUser,
		retry: false,
	})
}
