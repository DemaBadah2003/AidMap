import { NextRequest, NextResponse } from 'next/server'
import { or } from '@prisma/orm-postgres/orm-client'
import prisma from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const departmentId = searchParams.get('departmentId')

  if (!departmentId) {
    return NextResponse.json({ error: 'departmentId required' }, { status: 400 })
  }

  try {
    // Get department to find hospitalId
    const department = await prisma.orm.public.Department
      .select('hospitalId')
      .first({ id: departmentId })

    if (!department) {
      return NextResponse.json({ error: 'Department not found' }, { status: 404 })
    }

    const [services, doctors] = await Promise.all([
      prisma.orm.public.Service
        .where({ departmentId })
        .select('id', 'name', 'price', 'isAvailable')
        .orderBy((s) => s.name.asc())
        .all(),
      // Return doctors assigned to this department OR doctors of the hospital with no department
      prisma.orm.public.Doctor
        .where((d) => d.hospitalId.eq(department.hospitalId))
        .where((d) => or(d.departmentId.eq(departmentId), d.departmentId.isNull()))
        .select('id', 'name', 'specialty', 'workSchedule', 'phone')
        .orderBy((d) => d.name.asc())
        .all(),
    ])

    return NextResponse.json({ services, doctors })
  } catch (e) {
    console.error('department-detail error:', e)
    return NextResponse.json({ error: 'Failed to fetch department detail' }, { status: 500 })
  }
}
