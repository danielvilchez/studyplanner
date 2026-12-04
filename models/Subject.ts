import mongoose, { Schema } from 'mongoose';
import { ISubject } from '@/lib/typesAndInterfaces';

const SubjectSchema = new Schema<ISubject>(
    {
        name: { type: String, required: true, trim: true, maxLength: 80 },
        description: { type: String, trim: true, maxLength: 300 },
        userId: { type: String, required: true },
    },
    { timestamps: true }
);

const Subject =
    mongoose.models.Subject ||
    mongoose.model<ISubject>('Subject', SubjectSchema);

export default Subject;

export async function getAllSubjects(userId: string): Promise<ISubject[]> {
    return Subject.find({ userId: userId });
}

export async function getSubjectById(
    id: string,
    userId: string
): Promise<ISubject | null> {
    return Subject.findOne({ _id: id, userId });
}