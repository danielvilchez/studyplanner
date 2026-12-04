import { Suspense } from 'react';
import { connection } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Task from '@/models/Task';
import DashboardSummary from '@/components/DashboardSummary';
import DeadlineDisplay from '@/components/DeadlineDisplay';
import { ITask } from '@/lib/typesAndInterfaces';
import { auth } from "@clerk/nextjs/server";

// 1. Move all the logic into an async component
async function DashboardContent() {
  await connection();
  await dbConnect();
  const { userId } = await auth();
  
  if (!userId) {
    return(
      <div className="space-y-8">
        <h1 className='font-bold text-xl text-primary dark:text-foreground mb-4 border-b pb-2'>Sign in to view your dashboard</h1>
      </div>
    )
  }
  const tasks = await Task.find({userId: userId}).lean();

  const pendingCount = tasks.filter((t: ITask) => t.status === 'Pending').length;
  const completedCount = tasks.filter((t: ITask) => t.status === 'Completed').length;
  
  const upcomingTasks = tasks
    .filter((t: ITask) => t.status === 'Pending' && t.dueDate)
    .sort((a: ITask, b: ITask) => a.dueDate!.getTime() - b.dueDate!.getTime());

  const recentTasks = tasks.slice(0, 3);

  return (
    <div className="space-y-8">
      <DashboardSummary 
        pending={pendingCount} 
        completed={completedCount} 
        upcoming={upcomingTasks.length} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-primary rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-xl text-primary dark:text-white mb-4 border-b pb-2">Upcoming Deadlines</h3>
          <DeadlineDisplay tasks={upcomingTasks} />
        </div>

        <div className="bg-white dark:bg-primary rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-xl text-primary dark:text-white mb-4 border-b pb-2">Recent Tasks</h3>
          <ul className="space-y-4">
            {recentTasks.map((task: ITask) => (
              <li key={task._id.toString()} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0 bg-primary/10 dark:bg-white rounded-lg p-2">
                <div>
                  <h4 className="font-semibold text-gray-900">{task.title}</h4>
                  <span className={`text-xs font-bold px-2 py-1 border-2 rounded-full ${
                    task.status === "Completed" ? 'bg-success/20 text-primary-darkened border-success' : 'bg-secondary/20 text-primary-darkened border-secondary'
                  }`}>
                    {task.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// 2. The main page component just renders the header and the Suspense boundary
export default function DashboardPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h2 className="font-bold text-3xl text-primary dark:text-gray-200">Dashboard</h2>
        <p className="text-gray-800 dark:text-gray-200 mt-2">Welcome back! Here is an overview of your academic workload.</p>
      </div>

      <Suspense fallback={<div className="animate-pulse h-40 bg-gray-200 rounded-xl"></div>}>
        <DashboardContent />
      </Suspense>
    </div>
  );
}
