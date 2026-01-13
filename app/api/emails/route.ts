import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

// Simple token verification (matches frontend)
const verifyToken = (token: string) => {
    try {
        const decoded = JSON.parse(atob(token));
        return decoded.exp > Date.now() && decoded.role === 'admin';
    } catch {
        return false;
    }
};

interface EmailDocument {
    _id: string;
    email: string;
    registeredAt: string;
}

export async function GET(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization');

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return NextResponse.json(
                { success: false, message: 'No authorization token provided' },
                { status: 401 }
            );
        }

        const token = authHeader.split(' ')[1];

        if (!verifyToken(token)) {
            return NextResponse.json(
                { success: false, message: 'Invalid or expired token' },
                { status: 401 }
            );
        }

        const client = await clientPromise;
        const db = client.db('leap_db');
        const emailsCollection = await db.collection('emails')
            .find({})
            .sort({ registeredAt: -1 })
            .toArray();

        return NextResponse.json({
            success: true,
            emails: emailsCollection.map((doc: any) => ({
                email: doc.email,
                registeredAt: doc.registeredAt
            }))
        });

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal server error' },
            { status: 500 }
        );
    }
}