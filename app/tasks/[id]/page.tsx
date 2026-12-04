import Link from 'next/link';
import TaskCard from "@/components/TaskCard";
import { getTaskById } from "@/models/Task";
import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { connection } from 'next/server'
import { notFound, redirect } from "next/navigation";


type TaskPageProps  = {
  params: Promise<{ id: string }>;
};

async function TaskDisplay({ params }: TaskPageProps){
    const {id} = await params;
    const { userId } = await auth();
    
    if (!userId) {
        redirect("/sign-in")
    }
    
    await connection();
    

    const task = await getTaskById(id);


    if(!task){
        notFound();
    }

    if(task.userId != userId){
        return(
        <div className="max-w-4xl mx-auto flex flex-col justify-center gap-4 text-center py-10 ">
            <h1 className="text-4xl text-danger">You do not have permission to view that task</h1>
            <Link href="/" className='p-4 bg-secondary-darkened text-white text-xl font-semibold text-lg rounded-md shadow-md shadow-gray-600 transition-colors hover:bg-primary'>Go Home?</Link>
        </div>
        )
    }

    const taskForClient = {
    _id: task._id.toString(),
    title: task.title,
    description: task.description ?? '',
    dueDate: task.dueDate?.toISOString() ?? "",
    status: task.status,
    userId: task.userId,
    };

    return(
        <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl text-primary dark:text-foreground">{taskForClient.title}</h1>
            <TaskCard {...taskForClient}/>
        </div>
    )
}


export default function TaskPage({ params }: TaskPageProps){
    
    

    return (<div >
        <Suspense fallback={<div className="max-w-4xl mx-auto"><p>Plese wait...</p></div>}>
            <TaskDisplay params={params}/>
        </Suspense>
        </div>
        
    )
    
}