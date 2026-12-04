"use server";

import {Types } from 'mongoose';
import Task, { getTaskById } from '@/models/Task';
import { notFound, redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { auth } from "@clerk/nextjs/server";
import mongoose from "mongoose";

export type TaskState = {
    errors?: {
        id?: string; 
        title?: string;
        description?: string;
        dueDate?: string;
        status?: string;
        userId?: string;
    };
    message?: string | null;
  };

export async function editTask(previousState: TaskState, formData: FormData): Promise<TaskState>{
    
    const taskId = formData.get("id");
    const { userId } = await auth();

    try{
        
        
        if (!userId) {
            return {message: 'No user ID for authentication.'};
            
            
        }

        

        if(!taskId){
            return {message: 'Missing or Invalid id'};
            
        }
        
        const task = await getTaskById(taskId.toString());

        if(!task){
            notFound();
        }

        if(task.userId != userId){
            return {message: 'You are not Authorized to delete that task.'};
        }

        const editedTask = new Task ({
            id: taskId,
            title: formData.get("title"),
            description: formData.get("description") ?? "",
            dueDate: formData.get("due_date") ?? Date.now,
            status: formData.get("status"),
            userId: task.userId
        });

        await editedTask.validate();
        task.title = editedTask.title;
        task.description = editedTask.description;
        task.dueDate = new Date(editedTask.dueDate);
        task.status = editedTask.status;
        
        await task.save();
        

    } catch(error){
        console.error(error);
        if (error instanceof mongoose.Error.ValidationError) {
        const errors = Object.fromEntries(
            Object.entries(error.errors).map(([field, issue]) => [
            field,
            `${issue.message}`,
            ])
      );

      return {errors: errors, message: "Failed to Update Task" };
    }

    throw error;
  }

    revalidatePath("/tasks");
    redirect(`/tasks/${taskId}`);

}


export async function deleteTask(id: Types.ObjectId | string){
    
    try{
        const { userId } = await auth();
        if (!userId) {
            throw new Error("No user ID for authentication");
        }
        const task = await getTaskById(id.toString());
        if(!task){ notFound(); }
        
        if(task.userId == userId){
            await Task.findOneAndDelete({_id: id})
        }
        else{
            throw new Error("You are not Authorized to delete that task");
        }
        
    }catch(error){
        console.error(error);
        throw new Error("Failed to delete task");
    }
    revalidatePath("/tasks");
    redirect(`/tasks`);

}