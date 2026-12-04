"use client";

import { editTask, TaskState } from "@/lib/actions";
import { useActionState } from "react";

const initialState: TaskState = { message: null, errors: {} };

type EditTaskFormProps = {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  status: string;
  userId: string;
};

export default function EditTaskForm(task: EditTaskFormProps) {
  const [state, formAction] = useActionState(editTask, initialState);

  return (
    <form
      action={formAction}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 max-w-xl mx-auto"
    >
      <h2 className="text-2xl font-bold text-primary mb-6">Edit Task</h2>

      <input type="hidden" value={task._id} name="id" id="id" />

      <div>
        {state.errors?.id && (
          <p className="bg-red-100 text-foreground dark:text-background p-1 rounded">
            {state.errors.id}
          </p>
        )}
        {state.errors?.userId && (
          <p className="bg-red-100 text-foreground dark:text-background p-1 rounded">
            {state.errors.userId}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-800 mb-1"
          >
            Title <span className="text-red-800">*</span>
          </label>
          {state.errors?.title && (
            <p className="bg-red-100 text-foreground dark:text-background p-1 rounded">
              {state.errors.title}
            </p>
          )}
          <input
            type="text"
            name="title"
            id="title"
            defaultValue={task.title}
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 bg-white focus:ring-2 focus:ring-secondary focus:outline-none"
            placeholder="e.g., Read Chapter 4"
            required
          />
        </div>

        <div className="space-y-4">
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-800 mb-1"
          >
            Description
          </label>
          {state.errors?.description && (
            <p className="bg-red-100 text-foreground dark:text-background rounded">
              {state.errors.description}
            </p>
          )}
          <textarea
            name="description"
            id="description"
            defaultValue={task.description}
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 bg-white focus:ring-2 focus:ring-secondary focus:outline-none"
            rows={3}
            maxLength={300}
            placeholder="Add some details..."
          />
        </div>

        <div className="space-y-4">
          <label
            htmlFor="status"
            className="block text-sm font-medium text-gray-800 mb-1"
          >
            Status
          </label>
          {state.errors?.status && (
            <p className="bg-red-100 text-foreground dark:text-background p-1 rounded">
              {state.errors.status}
            </p>
          )}
          <select
            defaultValue={task.status === "Completed" ? "Completed" : "Pending"}
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 bg-white focus:ring-2 focus:ring-secondary focus:outline-none"
            name="status"
            id="status"
          >
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="space-y-4">
          <label
            htmlFor="due_date"
            className="block text-sm font-medium text-gray-800 mb-1"
          >
            Due Date
          </label>
          {state.errors?.dueDate && (
            <p className="bg-red-100 text-foreground dark:text-background p-1 rounded">
              {state.errors.dueDate}
            </p>
          )}
          <input
            type="date"
            defaultValue={task.dueDate}
            name="due_date"
            id="due_date"
            className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 bg-white focus:ring-2 focus:ring-secondary focus:outline-none"
          />
        </div>

        <button
          type="submit"
          name="submit"
          id="submit"
          className="w-full bg-primary hover:bg-primary-darkened text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          Submit
        </button>
      </div>
    </form>
  );
}