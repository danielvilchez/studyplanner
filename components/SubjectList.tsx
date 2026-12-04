import { connection } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { dbConnect } from '@/lib/dbConnect';
import { getAllSubjects } from '@/models/Subject';
import Link from 'next/link';

export function SubjectListPlaceholder() {
    return <p className="text-gray-800 dark:text-gray-200">Loading subjects...</p>;
}

export default async function SubjectList() {
    await connection();

    await dbConnect();

    const { userId } = await auth();

    if (!userId) {
        return <p>Please sign in to view your subjects.</p>;
    }

    const subjects = await getAllSubjects(userId);

    if (subjects.length === 0) {
        return (
            <p className="text-gray-800 dark:text-gray-200">
                You have not created any subjects yet.
            </p>
        );
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {subjects.map((subject) => (
                <Link
                    key={subject._id.toString()}
                    href={`/subjects/${subject._id.toString()}`}
                    className="block bg-white p-5 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
                >
                    <h3 className="text-lg font-bold text-primary">
                        {subject.name}
                    </h3>

                    {subject.description && (
                        <p className="text-gray-600 mt-2">
                            {subject.description}
                        </p>
                    )}
                </Link>
            ))}
        </div>
    );
}