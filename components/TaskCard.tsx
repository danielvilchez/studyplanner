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
    <div className="my-1 w-full h-full rounded-lg bg-white dark:bg-white/80 border border-secondary/50 border-t-20 border-t-secondary flex justify-between">
        <section className="basis-xl p-5 flex flex-col gap-2 text-foreground dark:text-background">
            <p>{task.description}</p>
            <h2 className="font-semibold text-2xl">Status:</h2>
            <section className="flex gap-2 bg-secondary/10 p-2 rounded flex flex-col">
                <span className="block">{task.status == "Completed" ? <strong className="bg-success p-2 rounded">Completed</strong> : <strong className="text-red-500">Pending </strong>}</span>
                <p>Due: {task.dueDate ? task.dueDate.toLocaleString() : "No due date"}</p>
            </section>
        </section>
        <aside className="bg-primary/10 dark:bg-white border-l-primary/50 border-l-2 p-5 flex flex-col">
            <Link href={`/tasks/${task._id}/edit`} className="rounded-lg text-foreground dark:text-background bg-operation/40 font-bold py-2 px-4 rounded hover:bg-operation hover:text-white text-center">
                Edit Task
            </Link>
            <div className="mt-2" >
                <button type="button" onClick={() => setDeleteModalOpen(true)} className="rounded-lg text-foreground dark:text-background bg-danger/40 font-bold py-2 px-4 rounded hover:bg-danger hover:text-white text-center">
                    Delete Task
                </button>

                <Modal open={deleteModalOpen} onClose={() => setDeleteModalOpen(false)}>
                    <h2 className="text-xl font-semibold dark:text-background">Are you sure you want to delete this task?</h2>
                    <form action={deleteTask.bind(null, task._id)}  className="flex justify-between items-center my-2 text-white gap-4">
                        
                        <button type="submit" className="bg-danger-darkened rounded-md p-4 text-white hover:bg-danger font-bold">
                            Yes
                        </button>

                        <button type="button" onClick={() => setDeleteModalOpen(false)} className="bg-secondary-darkened rounded-md p-4 text-white hover:bg-secondary font-bold">
                            No
                        </button>
                    </form>

                </Modal>

            </div>
        </aside>

        


    </div>
    )
}