import mongoose, { Schema} from 'mongoose';

import { ITask } from '@/lib/typesAndInterfaces';

const TaskSchema = new Schema<ITask>({
  title: { type: String, required: true, trim: true, minLength: 5, maxLength: 80 },
  description: { type: String, trim: true, maxLength: 300 },
  dueDate: { type: Date, default: Date.now, min: new Date('2025-01-01') },
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending',
  },
  userId: { type: String, required: true },
}, { timestamps: true });

const Task = mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);

export default Task;

export async function getAllTasks(userId: string): Promise<ITask[]> {

  return Task.find({userId: userId});
}

export async function getTaskById(id: string): Promise<ITask | null> {
  return Task.findById(id);
}
