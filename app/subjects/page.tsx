import Link from 'next/link';
import { Suspense } from 'react';
import SubjectList, {
    SubjectListPlaceholder,
} from '@/components/SubjectList';

export default function SubjectsPage() {
    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="font-bold text-3xl text-primary dark:text-foreground">
                    My Subjects
                </h1>

                <Link
                    href="/subjects/new"
                    className="bg-primary hover:bg-primary-darkened text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    Create Subject
                </Link>
            </div>

            <Suspense fallback={<SubjectListPlaceholder />}>
                <SubjectList />
            </Suspense>
        </div>
    );
}