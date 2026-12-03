import { connection } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { dbConnect } from '@/lib/dbConnect';
import { getSubjectById } from '@/models/Subject';
import { notFound } from 'next/navigation';
import EditSubjectForm from '@/components/EditSubjectForm';

export default async function EditSubjectPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const { id } = await params;

    await dbConnect();

    const { userId } = await auth();

    if (!userId) {
        return <p>Please sign in to edit this subject.</p>;
    }

    const subject = await getSubjectById(id);

    if (!subject || subject.userId !== userId) {
        notFound();
    }

    const serializedSubject = {
        id: subject._id.toString(),
        name: subject.name,
        description: subject.description || '',
    };

    return (
        <div className="py-8">
            <EditSubjectForm subject={serializedSubject} />
        </div>
    );
}