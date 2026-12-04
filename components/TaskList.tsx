import Link from "next/link";
import { dbConnect } from "@/lib/dbConnect";
import { getAllTasks } from "@/models/Task";
import type { ITask } from "@/lib/typesAndInterfaces";
import { connection } from 'next/server';
import { auth } from "@clerk/nextjs/server";


const taskListContainerClass = "bg-background border-primary/50 border-1 p-4 rounded-lg min-h-50";


function TaskListCard({task}: {task: ITask}){
//Define list card to display task
    
    return(
        <div className="my-1 bg-secondary/10 dark:bg-white/90 p-1 rounded-sm ">
            <h3 className="text-secondary dark:text-primary-darkened font-semibold text-xl">
                    {task.title}{" "}
            </h3>
            
            <div className="flex sm:flex-col md:flex-row gap-4 justify-between p-1 text-primary">
                <section>
                    <p>
                        {task.description}
                    </p>
                    <div>
                        {task.status == "Completed" ? 
                        <div>
                            <strong>Completed</strong>
                        </div>
                            : 
                        <div>
                            <strong >Pending: </strong>
                            {task.dueDate ? `Due: ${task.dueDate.toLocaleString()} ` : " "}
                        </div>
                        }   
                    </div>
                </section>

                <Link href={`/tasks/${task._id}`} className="bg-accent-darkened font-bold text-2xl p-2 rounded-md text-white transition-colors transition-200 hover:bg-secondary h-full">View Task</Link>   
            </div>
        </div>
    )
}


export function TaskListPlaceholder(){
  return (
    <div className={taskListContainerClass}>
            <ul className="flex flex-col grow justify-stretch h-full mt-10">
                <li>
                    <h1 className="text-primary dark:text-foreground text-4xl text-center">Nothing to see here...</h1>    
                </li>
            
            </ul>
            
        </div>
  );
}



export default async function TaskList(){
    await connection();
    await dbConnect();
    const { userId } = await auth();
    if (!userId) {
        return (<div className={taskListContainerClass}>
            
            <ul className="flex flex-col grow justify-stretch h-full mt-10">
                <li>
                    <h1 className="text-primary dark:text-foreground text-4xl text-center">Sign in to view your tasks.</h1>    
                </li>
            
            </ul>
            
        </div>)
    }
    
    const tasks = await getAllTasks(userId);

    if(tasks.length > 0){
        
        return (
            <div className={taskListContainerClass}>
                <ul className="flex flex-col grow">
                    {tasks.map((task:ITask, index)=>{
                        return <li key={index} >
                                <TaskListCard task={task}/>
                            </li>
                    })}
                </ul>
            </div>
        )
    } else{
        return (<TaskListPlaceholder/>);
    }
}