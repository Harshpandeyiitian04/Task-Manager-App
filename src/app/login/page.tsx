"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react"

export default function Login() {

    const router = useRouter()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = async (e: any) => {

        e.preventDefault()
        setLoading(true)
        setError("")

        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })

        if (res.ok) {
            router.push("/dashboard")
        } else {
            setError("Invalid email or password")
        }

        setLoading(false)
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100">

            <div className="w-full max-w-md">

                <div className="bg-white shadow-xl rounded-2xl p-8 border">

                    <h1 className="text-3xl font-bold text-center mb-2">
                        Welcome Back
                    </h1>

                    <p className="text-gray-500 text-center mb-6">
                        Login to continue managing your tasks
                    </p>

                    {error && (
                        <p className="text-red-500 text-sm mb-4 text-center">
                            {error}
                        </p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4 text-black">

                        {/* Email */}

                        <div className="relative">

                            <Mail
                                className="absolute left-3 top-3 text-gray-400"
                                size={18}
                            />

                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-400 outline-none"
                                required
                            />

                        </div>

                        {/* Password */}

                        <div className="relative">

                            <Lock
                                className="absolute left-3 top-3 text-gray-400"
                                size={18}
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border rounded-lg p-2 pl-10 pr-10 focus:ring-2 focus:ring-blue-400 outline-none"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-2.5 text-gray-400"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>

                        </div>

                        {/* Login Button */}

                        <button
                            disabled={loading}
                            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 font-medium flex justify-center items-center gap-2 transition"
                        >

                            {loading && <Loader2 className="animate-spin" size={18} />}

                            {loading ? "Logging in..." : "Login"}

                        </button>

                    </form>

                    {/* Footer */}

                    <p className="text-sm text-center text-gray-500 mt-6">

                        Don't have an account?

                        <span
                            onClick={() => router.push("/register")}
                            className="text-blue-600 cursor-pointer ml-1 font-medium"
                        >
                            Register
                        </span>

                    </p>

                </div>

            </div>

        </div>

    )

}