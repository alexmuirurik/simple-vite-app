import type React from "react"
import Navbar from "./navbar"

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="relative bg-neutral-100 min-h-screen">
            <Navbar />
            <div className="mx-auto max-w-7xl py-4 ">{children}</div>
        </div>
    )
}

export default AuthLayout
