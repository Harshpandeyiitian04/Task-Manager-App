"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
    Search,
    Trash2,
    RefreshCw,
    ClipboardList,
    ArrowLeft
} from "lucide-react"

interface Task {
    _id: string
    title: string
    description: string
    status: string
}

// Renders the full task list view with filtering, pagination, and inline editing.
export default function TasksPage() {
    const router = useRouter()

    const [tasks, setTasks] = useState<Task[]>([])
    const [search, setSearch] = useState("")
    const [status, setStatus] = useState("")
    const [page, setPage] = useState(1)

    const [editingTask, setEditingTask] = useState<Task | null>(null)
    const [editTitle, setEditTitle] = useState("")
    const [editDescription, setEditDescription] = useState("")
    const [editStatus, setEditStatus] = useState("pending")

    // Fetches tasks using current pagination and filter state.
    const loadTasks = async () => {
        let url = `/api/tasks?page=${page}&limit=5`

        if (search) url += `&search=${search}`
        if (status) url += `&status=${status}`

        const res = await fetch(url)
        const data = await res.json()

        setTasks(data.tasks)
    }

    useEffect(() => {
        loadTasks()
    }, [page, status])

    // Deletes a task by ID and reloads the list.
    const deleteTask = async (id: string) => {
        await fetch(`/api/tasks/${id}`, {
            method: "DELETE"
        })

        loadTasks()
    }

    // Initializes edit mode with values from the selected task.
    const startEdit = (task: Task) => {
        setEditingTask(task)
        setEditTitle(task.title)
        setEditDescription(task.description)
        setEditStatus(task.status)
    }

    // Saves inline task edits and refreshes the list.
    const updateTask = async () => {
        if (!editingTask) return

        await fetch(`/api/tasks/${editingTask._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: editTitle,
                description: editDescription,
                status: editStatus
            })
        })

        setEditingTask(null)
        loadTasks()
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 py-10 px-6 text-gray-700">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2">
                        <ClipboardList size={28} className="text-blue-600" />
                        <h1 className="text-3xl font-bold text-gray-800">
                            All Tasks
                        </h1>
                    </div>

                    <button
                        onClick={() => router.push("/dashboard")}
                        className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </button>
                </div>

                <div className="relative mb-4">
                    <Search
                        size={18}
                        className="absolute left-3 top-3 text-gray-400"
                    />

                    <input
                        className="w-full border rounded-lg p-2 pl-10 focus:ring-2 focus:ring-blue-400 outline-none"
                        placeholder="Search tasks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    className="border p-2 rounded mb-6"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <div className="space-y-4">
                    {tasks.map((task) => {
                        const statusColor =
                            task.status === "completed"
                                ? "bg-green-100 text-green-700"
                                : task.status === "in-progress"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-gray-100 text-gray-700"

                        return (
                            <div
                                key={task._id}
                                className="bg-white rounded-xl shadow border p-5 flex justify-between items-center"
                            >
                                {editingTask?._id === task._id ? (
                                    <div className="flex flex-col gap-2 w-full mr-4">
                                        <input
                                            className="border p-2 rounded"
                                            value={editTitle}
                                            onChange={(e) => setEditTitle(e.target.value)}
                                        />

                                        <input
                                            className="border p-2 rounded"
                                            value={editDescription}
                                            onChange={(e) => setEditDescription(e.target.value)}
                                        />

                                        <select
                                            className="border p-2 rounded"
                                            value={editStatus}
                                            onChange={(e) => setEditStatus(e.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="in-progress">In Progress</option>
                                            <option value="completed">Completed</option>
                                        </select>

                                        <div className="flex gap-2 mt-2">
                                            <button
                                                onClick={updateTask}
                                                className="bg-blue-600 text-white px-3 py-1 rounded"
                                            >
                                                Save
                                            </button>

                                            <button
                                                onClick={() => setEditingTask(null)}
                                                className="bg-red-400 rounded-xl text-white px-3 py-1 rounded"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <h3 className="font-semibold text-lg">
                                                {task.title}
                                            </h3>

                                            <p className="text-gray-600 text-sm mb-2">
                                                {task.description}
                                            </p>

                                            <span className={`text-xs px-2 py-1 rounded ${statusColor}`}>
                                                {task.status}
                                            </span>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => startEdit(task)}
                                                className="flex items-center gap-1 bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                                            >
                                                <RefreshCw size={14} />
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteTask(task._id)}
                                                className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                                            >
                                                <Trash2 size={14} />
                                                Delete
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        )
                    })}
                </div>

                <div className="flex justify-center gap-4 mt-8">
                    <button
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    <button
                        onClick={() => setPage(page + 1)}
                        className="px-4 py-2 bg-gray-300 rounded"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    )
}
