import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { verifySession } from '@/lib/session';

const DEFAULT_AVATAR = '/developer_portrait.png';

export async function GET() {
  try {
    const mongo = await connectToDatabase();
    if (!mongo) {
      return NextResponse.json({ avatarUrl: DEFAULT_AVATAR, persisted: false });
    }
    const doc = await mongo.db
      .collection('profile_settings')
      .findOne({ key: 'avatar' });
    return NextResponse.json({
      avatarUrl: doc?.avatarUrl || DEFAULT_AVATAR,
      persisted: true,
    });
  } catch (error) {
    console.error('Failed to fetch profile avatar:', error);
    return NextResponse.json({ avatarUrl: DEFAULT_AVATAR, persisted: false });
  }
}

export async function POST(request: NextRequest) {
  const isAuthenticated = await verifySession();
  if (!isAuthenticated) {
    return NextResponse.json(
      { error: 'Please login first to change profile image.' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { avatarUrl } = body as { avatarUrl?: string };

    if (!avatarUrl || typeof avatarUrl !== 'string') {
      return NextResponse.json(
        { error: 'Invalid image payload.' },
        { status: 400 }
      );
    }

    const isAllowed =
      avatarUrl === DEFAULT_AVATAR ||
      avatarUrl.startsWith('data:image/') ||
      avatarUrl.startsWith('https://');
    if (!isAllowed || avatarUrl.length > 500_000) {
      return NextResponse.json(
        { error: 'Image is invalid or too large.' },
        { status: 400 }
      );
    }

    const mongo = await connectToDatabase();
    if (mongo) {
      await mongo.db.collection('profile_settings').updateOne(
        { key: 'avatar' },
        { $set: { key: 'avatar', avatarUrl, updatedAt: new Date() } },
        { upsert: true }
      );
      return NextResponse.json({ ok: true, avatarUrl, persisted: true });
    }

    return NextResponse.json({ ok: true, avatarUrl, persisted: false });
  } catch (error) {
    console.error('Failed to update profile avatar:', error);
    return NextResponse.json(
      { error: 'Failed to update profile avatar.' },
      { status: 500 }
    );
  }
}
