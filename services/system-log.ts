import prisma from '@/lib/prisma';

export interface SystemLogProps {
  event: string;
  userId: string;
  entityId?: string;
  entityType?: string;
  description?: string;
  ipAddress?: string;
  meta?: string;
}

type Orm = typeof prisma.orm;
/** A Prisma 8 transaction context, or nothing for the plain client. */
type QueryRunner = { orm: Orm };

export async function systemLog(
  {
    event,
    userId,
    entityId,
    entityType,
    description,
    ipAddress,
    meta,
  }: SystemLogProps,
  tx?: QueryRunner,
) {
  try {
    const orm: Orm = tx?.orm ?? prisma.orm;

    await orm.public.SystemLog.create({
      event,
      userId,
      entityId,
      entityType,
      description,
      ipAddress,
      meta,
    });
  } catch (error) {
    console.error('[LOG] Failed to log activity:', error);
  }
}
