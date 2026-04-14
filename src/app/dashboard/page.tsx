"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Trash2, RefreshCw, LogOut, ListTodo } from "lucide-react"

interface Task {
    _id: string
    title: string
    description: string
    status: string
}

// Renders the dashboard with task creation, editing, deletion, and logout actions.
export default function Dashboard() {
    const router = useRouter()

    const [tasks, setTasks] = useState<Task[]>([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [status, setStatus] = useState("pending")
    const [editingTask, setEditingTask] = useState<Task | null>(null)

    // Fetches tasks from the API and stores them in component state.
    const loadTasks = async () => {
        const res = await fetch("/api/tasks")
        const data = await res.json()
        setTasks(data.tasks)
    }

    useEffect(() => {
        loadTasks()
    }, [])

    // Creates a new task from form values and refreshes the task list.
    const createTask = async () => {
        if (!title) return alert("Task title required")

        await fetch("/api/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, description, status })
        })

        setTitle("")
        setDescription("")
        setStatus("pending")

        loadTasks()
    }

    // Deletes a task by ID and reloads the latest task list.
    const deleteTask = async (id: string) => {
        try {
            const res = await fetch(`/api/tasks/${id}`, {
                method: "DELETE"
            })

            const data = await res.json()
            console.log(data)

            loadTasks()
        } catch (err) {
            console.log(err)
        }
    }

    // Updates the currently selected task and resets the edit form state.
    const updateTask = async () => {
        if (!editingTask) return

        await fetch(`/api/tasks/${editingTask._id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description,
                status
            })
        })

        setEditingTask(null)
        setTitle("")
        setDescription("")
        setStatus("pending")

        loadTasks()
    }

    // Logs the user out and sends them back to the login page.
    const logout = async () => {
        await fetch("/api/auth/logout", { method: "POST" })
        router.push("/login")
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 py-10 px-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-2">
                        <ListTodo size={28} className="text-blue-600" />

                        <h1 className="text-3xl font-bold text-gray-800">
                            Task Dashboard
                        </h1>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => router.push("/tasks")}
                            className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
                        >
                            All Tasks
                        </button>

                        <button
                            onClick={logout}
                            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow p-6 mb-8 border text-gray-700">
                    <h2 className="font-semibold mb-4 text-lg">
                        Create New Task
                    </h2>

                    <input
                        className="border p-2 rounded w-full mb-3"
                        placeholder="Task title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <input
                        className="border p-2 rounded w-full mb-3"
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <select
                        className="border p-2 rounded w-full mb-4"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>

                    <div className="flex grid-cols-2">
                        <button
                            onClick={editingTask ? updateTask : createTask}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                        >
                            <Plus size={18} />
                            {editingTask ? "Update Task" : "Add Task"}
                        </button>
                        {editingTask && (
                            <button
                                onClick={() => {
                                    setEditingTask(null)
                                    setTitle("")
                                    setDescription("")
                                    setStatus("pending")
                                }}
                                className="ml-3 bg-red-400 rounded-xl px-4 py-2 rounded text-white"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>

                {tasks.length === 0 && (
                    <div className="text-center text-gray-500 mt-10">
                        No tasks yet. Create your first task 🚀
                    </div>
                )}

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
                                className="bg-white rounded-xl shadow border p-5 flex justify-between items-center "
                            >
                                <div>
                                    <h3 className="font-semibold text-lg text-gray-400">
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
                                        onClick={() => {
                                            setEditingTask(task)
                                            setTitle(task.title)
                                            setDescription(task.description)
                                            setStatus(task.status)
                                        }}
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
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
