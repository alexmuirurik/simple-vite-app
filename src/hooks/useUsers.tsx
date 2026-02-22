import { useSuspenseQuery } from "@tanstack/react-query"
import type { User } from "../types/user"
import { authAxios } from "../lib/axios"

const fetchUsers = async (): Promise<User[] | null> => {
	if (!localStorage.getItem("authToken")) return null
    console.log(localStorage.getItem("authToken"))
	const res = await authAxios.get("/users")
	if (res.status === 200) return res.data
	return null
}

export const useUsers = () => {
	return useSuspenseQuery({
		queryKey: ["users"],
		queryFn: fetchUsers,
		retry: false,
	})
}
