import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Subject from '@/models/Subject';
import { auth } from '@clerk/nextjs/server';
import mongoose from 'mongoose';

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        await dbConnect();

        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json(
                { error: 'Invalid subject ID' },
                { status: 400 }
            );
        }

        const body = await request.json();

        if (typeof body.name !== 'string' || !body.name.trim()) {
            return NextResponse.json(
                { error: 'Subject name is required' },
                { status: 400 }
            );
        }

        const updatedSubject = await Subject.findOneAndUpdate(
            { _id: id, userId },
            {
                name: body.name.trim(),
                description: typeof body.description === 'string'
                    ? body.description.trim()
                    : '',
            },
            { new: true, runValidators: true }
        );

        if (!updatedSubject) {
            return NextResponse.json(
                { error: 'Subject not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(updatedSubject);

    } catch (error) {
        console.error('Error updating subject:', error);

        return NextResponse.json(
            { error: 'Failed to update subject' },
            { status: 500 }
        );
    }
}