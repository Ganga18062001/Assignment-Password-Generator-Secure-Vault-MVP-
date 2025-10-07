import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import dbConnect from '@/lib/mongodb';
import VaultItem from '@/models/VaultItem';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(_request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const items = await VaultItem.find({ userId: session.user.email }).sort({ createdAt: -1 });

    return NextResponse.json(items);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { title, encryptedUsername, encryptedPassword, url, encryptedNotes } = await request.json();

    if (!title || !encryptedUsername || !encryptedPassword) {
      return NextResponse.json({ error: 'Title, username, and password are required' }, { status: 400 });
    }

    await dbConnect();

    const item = await VaultItem.create({
      userId: session.user.email,
      title,
      encryptedUsername,
      encryptedPassword,
      url,
      encryptedNotes,
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
