"use server";

import { Types } from 'mongoose';
import Task, { getTaskById } from '@/models/Task';
import Subject, { getSubjectById } from '@/models/Subject';
import { notFound, redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { auth } from "@clerk/nextjs/server";



export async function editTask(formData: FormData) {

    const taskId = formData.get("id");
    const { userId } = await auth();

    try {


        if (!userId) {
            throw new Error("No user ID for authentication");
        }



        if (!taskId) {
            throw new Error("Missing or Invalid id");
        }

        const task = await getTaskById(taskId.toString());

        if (!task) {
            notFound();
        }

        if (task.userId != userId) {
            throw new Error("You are not Authorized to delete that task");
        }

        const editedTask = new Task({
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


    } catch (error) {
        console.error(error);
        throw new Error(`Failed to edit task ${error}`);
    }

    revalidatePath("/tasks");
    redirect(`/tasks/${taskId}`);

}


export async function deleteTask(id: Types.ObjectId | string) {

    try {
        const { userId } = await auth();
        if (!userId) {
            throw new Error("No user ID for authentication");
        }
        const task = await getTaskById(id.toString());
        if (!task) { notFound(); }

        if (task.userId == userId) {
            await Task.findOneAndDelete({ _id: id })
        }
        else {
            throw new Error("You are not Authorized to delete that task");
        }

    } catch (error) {
        console.error(error);
        throw new Error("Failed to delete task");
    }
    revalidatePath("/tasks");
    redirect(`/tasks`);

}

export async function deleteSubject(id: Types.ObjectId | string) {
    try {
        const { userId } = await auth();

        if (!userId) {
            throw new Error("No user ID for authentication");
        }

        const subject = await getSubjectById(id.toString());

        if (!subject) {
            notFound();
        }

        if (subject.userId !== userId) {
            throw new Error("You are not authorized to delete this subject");
        }

        await Subject.findOneAndDelete({ _id: id });

    } catch (error) {
        console.error(error);
        throw new Error("Failed to delete subject");
    }

    revalidatePath("/subjects");
    redirect("/subjects");
}