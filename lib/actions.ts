"use server";

import { Types } from 'mongoose';
import Task, { getTaskById } from '@/models/Task';
import Subject, { getSubjectById } from '@/models/Subject';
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

export async function editTask(
    previousState: TaskState,
    formData: FormData
): Promise<TaskState> {

    const taskId = formData.get("id");
    const { userId } = await auth();

    if (!userId) {
        return { message: 'No user ID for authentication.' };
    }

    if (!taskId || typeof taskId !== "string") {
        return { message: 'Missing or Invalid id' };
    }

    const task = await getTaskById(taskId);

    if (!task) {
        notFound();
    }

    if (task.userId !== userId) {
        return { message: 'You are not authorized to edit this task.' };
    }

    const status = formData.get("status")?.toString();

    if (status !== "Pending" && status !== "Completed") {
        return {
            errors: { status: "Invalid task status" },
            message: "Failed to Update Task"
        };
    }

    // Update the existing task instead of creating a new document.
    task.title = formData.get("title")?.toString() ?? "";
    task.description = formData.get("description")?.toString() ?? "";
    task.dueDate = formData.get("due_date")
        ? new Date(formData.get("due_date")!.toString())
        : new Date();

    task.status = status;

    try {
        await task.save();
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            const errors = Object.fromEntries(
                Object.entries(error.errors).map(([field, issue]) => [
                    field,
                    issue.message,
                ])
            ) as TaskState["errors"];

            return {
                errors: errors,
                message: "Failed to Update Task"
            };
        }

        throw error;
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

        if (!task) {
            notFound();
        }

        if (task.userId === userId) {
            await Task.findOneAndDelete({ _id: id });
        } else {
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
