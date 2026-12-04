'use client';

import Link from 'next/link';
import { useState } from 'react';
import Modal from '@/components/Modal';
import { deleteSubject } from '@/lib/actions';

interface SubjectCardProps {
    subject: {
        id: string;
        name: string;
        description: string;
    };
}

export default function SubjectCard({ subject }: SubjectCardProps) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h1 className="text-2xl font-bold text-primary mb-4">
                {subject.name}
            </h1>

            <p className="text-gray-600 mb-6">
                {subject.description || 'No description provided.'}
            </p>

            <div className="flex gap-3">
                <Link
                    href={`/subjects/${subject.id}/edit`}
                    className="bg-primary hover:bg-primary-darkened text-white font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    Edit Subject
                </Link>

                <button
                    type="button"
                    onClick={() => setDeleteModalOpen(true)}
                    className="bg-danger-darkened hover:bg-danger text-white font-bold py-2 px-4 rounded-lg"
                >
                    Delete Subject
                </button>

                <Link
                    href="/subjects"
                    className="border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    Back to Subjects
                </Link>
            </div>

            <Modal
                open={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
            >
                <h2 className="text-xl font-semibold dark:text-primary">
                    Are you sure you want to delete this subject?
                </h2>

                <form
                    action={deleteSubject.bind(null, subject.id)}
                    className="flex justify-between items-center my-2 text-white gap-4"
                >
                    <button
                        type="submit"
                        className="bg-danger-darkened hover:bg-danger rounded-md p-4"
                    >
                        Yes
                    </button>

                    <button
                        type="button"
                        onClick={() => setDeleteModalOpen(false)}
                        className="bg-secondary-darkened hover:bg-secondary rounded-md p-4"
                    >
                        No
                    </button>
                </form>
            </Modal>
        </div>
    );
}