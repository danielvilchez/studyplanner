'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';

export default function CreateSubjectForm() {
    const { isLoaded, isSignedIn } = useUser();
    const router = useRouter();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isLoaded) return <p>Loading...</p>;
    if (!isSignedIn) return <p>Please sign in to create a subject.</p>;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!name.trim()) {
            setError('Subject name is required.');
            return;
        }

        setIsSubmitting(true);

        try {
            const res = await fetch('/api/subjects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    description,
                }),
            });

            if (!res.ok) {
                throw new Error('Failed to create subject');
            }

            setName('');
            setDescription('');

            router.push('/subjects');
            router.refresh();
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 max-w-xl mx-auto"
        >
            <h2 className="text-2xl font-bold text-primary mb-6">
                Create New Subject
            </h2>

            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-medium">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">
                        Subject Name <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={80}
                        required
                        className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 bg-white focus:ring-2 focus:ring-secondary focus:outline-none"
                        placeholder="e.g., Mathematics"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={300}
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg p-2 text-gray-900 bg-white focus:ring-2 focus:ring-secondary focus:outline-none"
                        placeholder="Add some details..."
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-darkened text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
                >
                    {isSubmitting ? 'Creating...' : 'Create Subject'}
                </button>
            </div>
        </form>
    );
}