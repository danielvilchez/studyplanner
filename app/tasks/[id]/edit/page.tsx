import EditTaskForm from '@/components/EditTaskForm';
import { getTaskById } from '@/models/Task';
import { connection } from 'next/server';
import { auth } from "@clerk/nextjs/server";
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound, redirect } from "next/navigation";

type TaskPageProps  = {
  params: Promise<{ id: string }>;
};



async function EditTaskDisplay({ params }: TaskPageProps){
    const {id} = await params;
    
    await connection();
    
    const task = await getTaskById(id);

    if(!task){
        notFound();
    }

    const { userId } = await auth();
    
    if (!userId) {
            redirect("/sign-in")
        }
    
    if(task.userId != userId){
        return(
        <div className="max-w-4xl mx-auto flex flex-col justify-center gap-4 text-center py-10 ">
            <h1 className="text-4xl text-danger">You do not have permission to edit that task</h1>
            <Link href="/" className='p-4 bg-secondary-darkened text-white text-xl font-semibold text-lg rounded-md shadow-md shadow-gray-600 transition-colors hover:bg-primary'>Go Home?</Link>
        </div>
        )
    }


    const taskForClient = {
    _id: task._id.toString(),
    title: task.title,
    description: task.description ?? '',
    dueDate: task.dueDate ? task.dueDate.toISOString().slice(0, 10) : '',
    status: task.status,
    userId: task.userId,
    };

    return(
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl text-primary dark:text-foreground">Edit Task:</h1>
            <EditTaskForm {...taskForClient}/>
        </div>
    )
}


export default async function EditTaskPage({ params }: TaskPageProps){
    return (
        <Suspense fallback={<div className="max-w-4xl mx-auto"><h1 className="text-4xl text-primary dark:text-foreground">Loading...</h1></div>}>
            <EditTaskDisplay params={params} />
        </Suspense>
    )
}