import { NextRequest, NextResponse } from 'next/server';
import {
  adminExists,
  getAdmin,
  registerAdmin,
  verifyPassword,
} from '@/lib/admin';
import {
  createSession,
  deleteSession,
  verifySession,
} from '@/lib/session';

export async function GET() {
  const [authenticated, hasAdmin] = await Promise.all([
    verifySession(),
    adminExists(),
  ]);
  return NextResponse.json({ authenticated, hasAdmin });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, username, password, name } = body as {
      action?: 'login' | 'register' | 'logout';
      username?: string;
      password?: string;
      name?: string;
    };

    if (action === 'logout') {
      await deleteSession();
      return NextResponse.json({ authenticated: false });
    }

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required.' },
        { status: 400 }
      );
    }

    if (action === 'register') {
      const exists = await adminExists();
      if (exists) {
        return NextResponse.json(
          { error: 'Account already exists. Please login.' },
          { status: 409 }
        );
      }
      if (password.length < 6) {
        return NextResponse.json(
          { error: 'Password must be at least 6 characters.' },
          { status: 400 }
        );
      }
      await registerAdmin(
        username.trim(),
        password,
        '',
        (name || 'Akash Kumar').trim(),
        '+91 8580051079',
        'akashsingh91554@gmail.com',
        'Full Stack Developer'
      );
      await createSession(username.trim());
      return NextResponse.json({ authenticated: true, hasAdmin: true });
    }

    if (action === 'login') {
      const admin = await getAdmin();
      if (!admin || admin.username !== username.trim()) {
        return NextResponse.json(
          { error: 'Invalid username or password.' },
          { status: 401 }
        );
      }
      const valid = await verifyPassword(password, admin.passwordHash);
      if (!valid) {
        return NextResponse.json(
          { error: 'Invalid username or password.' },
          { status: 401 }
        );
      }
      await createSession(admin.username);
      return NextResponse.json({ authenticated: true, hasAdmin: true });
    }

    return NextResponse.json({ error: 'Invalid action.' }, { status: 400 });
  } catch (error) {
    console.error('Auth session error:', error);
    return NextResponse.json(
      { error: 'Authentication failed.' },
      { status: 500 }
    );
  }
}
