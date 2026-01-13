import { MongoClient } from 'mongodb';
import { NextResponse } from 'next/server';

const MONGODB_URI = 'mongodb+srv://ekeleejames_db_user:ikWmAt7LuSlFVtfr@leap-initiative.hzcilga.mongodb.net/?appName=Leap-initiative';

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (!email) {
            return NextResponse.json(
                { success: false, message: 'Email is required' },
                { status: 400 }
            );
        }

        // Connect to MongoDB
        const client = await MongoClient.connect(MONGODB_URI);
        const db = client.db('leap_db');
        const collection = db.collection('emails');

        // Check if email already exists
        const existingEmail = await collection.findOne({ email });
        if (existingEmail) {
            await client.close();
            return NextResponse.json(
                { success: false, message: 'Email already registered' },
                { status: 409 }
            );
        }

        // Insert new email
        await collection.insertOne({
            email,
            registeredAt: new Date().toISOString()
        });

        await client.close();

        return NextResponse.json(
            { success: true, message: 'Registration successful' },
            { status: 200 }
        );

    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { success: false, message: 'Server error' },
            { status: 500 }
        );
    }
}