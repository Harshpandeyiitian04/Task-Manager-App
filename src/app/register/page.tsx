"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, Mail, Lock, Loader2 } from "lucide-react"

export default function Register() {

    const router = useRouter()

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleChange = (e: any) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: any) => {

        e.preventDefault()
        setLoading(true)
        setError("")

        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        })

        if (res.ok) {
            router.push("/login")
        } else {
            setError("Registration failed")
        }

        setLoading(false)
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100">

            <div className="w-full max-w-md">

                <div className="bg-white shadow-xl rounded-2xl p-8 border">

                    <h1 className="text-3xl font-bold text-center mb-2">
                        Create Account
                    </h1>

                    <p className="text-gray-500 text-center mb-6">
                        Register to manage your tasks
                    </p>

                    {error && (
                        <p className="text-red-500 text-sm mb-4 text-center">
                            {error}
                        </p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4 text-black">

                        {/* Name */}

                        <div className="relative">

                            <User className="absolute left-3 top-3 text-gray-400" size={18} />

                            <input
                                name="name"
                                placeholder="Full Name"
                                className="w-full border rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-400 outline-none"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Email */}

                        <div className="relative">

                            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />

                            <input
                                name="email"
                                type="email"
                                placeholder="Email address"
                                className="w-full border rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-400 outline-none"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Password */}

                        <div className="relative">

                            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />

                            <input
                                name="password"
                                type="password"
                                placeholder="Password"
                                className="w-full border rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-400 outline-none"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Button */}

                        <button
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 font-medium flex justify-center items-center gap-2 transition"
                        >

                            {loading && <Loader2 className="animate-spin" size={18} />}

                            {loading ? "Creating account..." : "Register"}

                        </button>

                    </form>

                    {/* Footer */}

                    <p className="text-sm text-center text-gray-500 mt-6">

                        Already have an account?

                        <span
                            onClick={() => router.push("/login")}
                            className="text-blue-600 cursor-pointer ml-1 font-medium"
                        >
                            Login
                        </span>

                    </p>

                </div>

            </div>

        </div>

    )

}