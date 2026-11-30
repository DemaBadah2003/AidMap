import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma';
import authOptions from '@/app/api/auth/[...nextauth]/auth-options';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json(
        { message: 'Unauthorized' },
        { status: 401 },
      );
    }

    const user = await prisma.orm.public.User
      .select(
        'id',
        'name',
        'email',
        'avatar',
        'language',
        'theme',
        'country',
        'timezone',
        'status',
        'createdAt',
      )
      .first({ id: userId });

    if (!user) {
      return NextResponse.json(
        { message: 'User not found.' },
        { status: 404 },
      );
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error('GET /api/profile-page error:', error);

    return NextResponse.json(
      { message: 'Failed to load profile.' },
      { status: 500 },
    );
  }
}