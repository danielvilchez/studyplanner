import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Subject from '@/models/Subject';
import { auth } from '@clerk/nextjs/server';

export async function POST(request: Request) {
    try {
        await dbConnect();

        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Missing User Id' },
                { status: 401 }
            );
        }

        const body = await request.json();

        if (!body.name?.trim()) {
            return NextResponse.json(
                { error: 'Subject name is required' },
                { status: 400 }
            );
        }

        const newSubject = await Subject.create({
            name: body.name,
            description: body.description,
            userId: userId,
        });

        return NextResponse.json(newSubject, { status: 201 });
    } catch (error) {
        console.error('Error creating subject:', error);

        return NextResponse.json(
            { error: 'Failed to create subject' },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        await dbConnect();

        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json(
                { error: 'Missing User Id' },
                { status: 401 }
            );
        }

        const subjects = await Subject.find({ userId: userId });

        return NextResponse.json(subjects);
    } catch (error) {
        console.error('Error fetching subjects:', error);

        return NextResponse.json(
            { error: 'Failed to fetch subjects' },
            { status: 500 }
        );
    }
}