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

        if (!taskId || typeof taskId !== "string") {
            throw new Error("Missing or Invalid id");
        }

        const task = await getTaskById(taskId);

        if (!task) {
            notFound();
        }

        if (task.userId !== userId) {
            throw new Error("You are not authorized to edit this task");
        }

        // Update the existing task instead of creating a new document.
        task.title = formData.get("title")?.toString() ?? "";
        task.description = formData.get("description")?.toString() ?? "";
        task.dueDate = formData.get("due_date")
            ? new Date(formData.get("due_date")!.toString())
            : new Date();
        const status = formData.get("status")?.toString();

        if (status !== "Pending" && status !== "Completed") {
            throw new Error("Invalid task status");
        }

        task.status = status;

        await task.save();

    } catch (error) {
        console.error(error);
        throw new Error(`Failed to edit task: ${error}`);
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

        const subject = await getSubjectById(id.toString(), userId);

        if (!subject) {
            notFound();
        }

        await Subject.findOneAndDelete({ _id: id });

    } catch (error) {
        console.error(error);
        throw new Error("Failed to delete subject");
    }

    revalidatePath("/subjects");
    redirect("/subjects");
}