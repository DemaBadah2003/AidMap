import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { UserStatus, VerificationTokenPurpose } from '@/lib/enums';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { token } = body;

  if (!token || typeof token !== 'string') {
    return NextResponse.json({ error: 'Token is missing' }, { status: 400 });
  }

  const verificationToken = await prisma.orm.public.VerificationToken
    .where((t) => t.token.eq(token))
    .where((t) => t.purpose.eq(VerificationTokenPurpose.EMAIL_VERIFY))
    .first();

  if (!verificationToken || verificationToken.expires < new Date()) {
    return NextResponse.json(
      { message: 'Invalid or expired token' },
      { status: 400 },
    );
  }

  try {
    await prisma.transaction(async (tx) => {
      await tx.orm.public.User.where({ id: verificationToken.identifier }).update({
        status: UserStatus.ACTIVE,
        emailVerifiedAt: new Date(),
      });

      await tx.orm.public.VerificationToken
        .where((t) => t.identifier.eq(verificationToken.identifier))
        .where((t) => t.purpose.eq(VerificationTokenPurpose.EMAIL_VERIFY))
        .deleteAll();
    });

    return NextResponse.json(
      { message: 'Email verified successfully!' },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 },
    );
  }
}
