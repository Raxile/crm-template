import { cookies } from 'next/headers';
import { type NextRequest, NextResponse } from 'next/server';

const VALID_EMAIL = process.env.ADMIN_EMAIL ?? 'admin@crm.com';
const VALID_PASSWORD = process.env.ADMIN_PASSWORD ?? 'admin123';

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  if (email !== VALID_EMAIL || password !== VALID_PASSWORD) {
    return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set('login', 'true', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return NextResponse.json({ message: 'Login successful' });
}
