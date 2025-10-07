import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import dbConnect from '@/lib/mongodb';
import VaultItem from '@/models/VaultItem';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();

    const { id } = await params;
    const item = await VaultItem.findById(id);
    if (!item || item.userId !== session.user.email) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    await VaultItem.findByIdAndDelete(id);

    return NextResponse.json({ message: 'Item deleted' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
