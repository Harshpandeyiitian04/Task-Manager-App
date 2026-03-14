"use client"

import { useRouter } from "next/navigation"
import { CheckCircle, Rocket, Shield } from "lucide-react"

export default function Home() {

  const router = useRouter()

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 flex items-center justify-center px-6">

      <div className="max-w-5xl w-full text-center">

        {/* Hero */}

        <h1 className="text-5xl font-bold mb-6 text-gray-800">
          Task Manager
        </h1>

        <p className="text-lg text-gray-600 mb-10">
          Organize your tasks, boost productivity, and stay in control of your work.
        </p>

        {/* Buttons */}

        <div className="flex justify-center gap-4 mb-16">

          <button
            onClick={() => router.push("/login")}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
          >
            Login
          </button>

          <button
            onClick={() => router.push("/register")}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
          >
            Register
          </button>

        </div>

        {/* Features */}

        <div className="grid md:grid-cols-3 gap-6 ">

          <div className="bg-white p-6 rounded-xl shadow border">

            <Rocket className="mx-auto mb-3 text-blue-600" size={28} />

            <h3 className="font-semibold text-lg mb-2 text-gray-400">
              Fast Task Management
            </h3>

            <p className="text-gray-500 text-sm">
              Create, update, and manage tasks instantly with a simple dashboard.
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow border">

            <CheckCircle className="mx-auto mb-3 text-green-600" size={28} />

            <h3 className="font-semibold text-lg mb-2 text-gray-400">
              Organized Workflow
            </h3>

            <p className="text-gray-500 text-sm">
              Filter, search, and categorize tasks to keep your workflow organized.
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow border">

            <Shield className="mx-auto mb-3 text-purple-600" size={28} />

            <h3 className="font-semibold text-lg mb-2 text-gray-400">
              Secure Authentication
            </h3>

            <p className="text-gray-500 text-sm">
              Protected with JWT authentication and secure HTTP-only cookies.
            </p>

          </div>

        </div>

      </div>

    </div>

  )

}