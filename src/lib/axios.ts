import axios from "axios"

const authAxios = axios.create({
	baseURL: "http://localhost:3000/api/v1",
	headers: {
		"Authorization": `Bearer ${localStorage.getItem("authToken")}`,
	}
})


const unauthAxios = axios.create({
	baseURL: "http://localhost:3000/api/v1",
})

export { authAxios, unauthAxios }
