export type User = {
    id: number
    email: string
    firstName: string
    lastName: string
}

export type UserResponse = {
    user: User
    token: string
}