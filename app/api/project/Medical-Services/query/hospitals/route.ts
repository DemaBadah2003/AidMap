import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

const VALID_REGIONS = ['NORTH', 'SOUTH', 'EAST', 'WEST'] as const

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const region = searchParams.get('region')

  try {
    let q = prisma.orm.public.Hospital
      .select('id', 'name', 'region', 'phone')
      .orderBy((h) => h.name.asc())
    if (region && VALID_REGIONS.includes(region as any)) {
      q = q.where((h) => h.region.eq(region))
    }
    const hospitals = await q.all()
    return NextResponse.json(hospitals)
  } catch (e) {
    console.error('GET /query/hospitals error:', e)
    return NextResponse.json({ error: 'Failed to fetch hospitals' }, { status: 500 })
  }
}
