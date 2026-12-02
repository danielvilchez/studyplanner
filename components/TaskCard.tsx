"use client"
import Link from "next/link";
import { deleteTask } from "@/lib/actions";
import { useState } from "react";
import  Modal from "@/components/Modal";


type TaskCardProps = {
    _id: string,
    title: string,
    description: string,
    dueDate: string,
    status: string,
    userId: string,
}

export default function TaskCard(task: TaskCardProps){
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    

    return (
    <div className="my-1 w-full h-full rounded-lg bg-white border border-secondary/50 border-t-20 border-t-secondary flex justify-between">
        <section className="basis-xl p-5 flex flex-col gap-2">
            <p>{task.description}</p>
            <h2 className="font-semibold text-2xl">Status:</h2>
            <section className="flex gap-2 bg-secondary/10 p-2 rounded flex flex-col">
                <span className="block">{task.status == "Completed" ? <strong className="text-success">Completed</strong> : <strong className="text-red-500">Pending </strong>}</span>
                <p>Due: {task.dueDate ? task.dueDate.toLocaleString() : "No due date"}</p>
            </section>
        </section>
        <aside className="bg-primary/10 border-l-primary/50 border-l-2 p-5 flex flex-col">
            <Link href={`/tasks/${task._id}/edit`} className="bg-operation text-white py-2 px-4 rounded hover:bg-operation/80">
                Edit Task
            </Link>
            <div className="mt-2" >
                <button type="button" onClick={() => setDeleteModalOpen(true)} className="bg-danger text-white py-2 px-4 rounded hover:bg-danger/80">
                    Delete Task
                </button>

                <Modal open={deleteModalOpen} onClose={() => setDeleteModalOpen(false)}>
                    <h2 className="text-xl font-semibold">Are you sure you want to delete this task?</h2>
                    <form action={deleteTask.bind(null, task._id)}  className="flex justify-between items-center my-2 text-white gap-4">
                        
                        <button type="submit" className="bg-danger hover:bg-danger-darkened rounded-md p-4">
                            Yes
                        </button>

                        <button type="button" onClick={() => setDeleteModalOpen(false)} className="bg-secondary hover:bg-secondary-darkened rounded-md p-4">
                            No
                        </button>
                    </form>

                </Modal>

            </div>
        </aside>

        


    </div>
    )
}