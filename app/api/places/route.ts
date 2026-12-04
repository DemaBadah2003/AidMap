import type { Prisma } from '@prisma/client'
import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

const TILE_SIZE = 0.02
const CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000
const OVERPASS_TIMEOUT_MS = 20_000
const RETRY_DELAY_MS = 2_000
const RETRYABLE_HTTP_STATUSES = new Set([429, 406, 502, 503, 504])
const OVERPASS_ENDPOINTS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass-api.de/api/interpreter',
]
const inFlightTileRequests = new Map<string, Promise<OverpassData | null>>()

type OverpassData = Prisma.InputJsonObject & {
  elements: Prisma.InputJsonArray
}

function isOverpassData(value: unknown): value is OverpassData {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  return 'elements' in value && Array.isArray(value.elements)
}

const wait = (milliseconds: number) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds))

async function fetchOverpass(query: string): Promise<OverpassData | null> {
  for (const [index, endpoint] of OVERPASS_ENDPOINTS.entries()) {
    let shouldWaitBeforeFallback = false

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
          'User-Agent': 'AidMap/1.0 (contact: demabadah4@gmail.com)',
        },
        body: `data=${encodeURIComponent(query)}`,
        cache: 'no-store',
        signal: AbortSignal.timeout(OVERPASS_TIMEOUT_MS),
      })

      if (!response.ok) {
        console.error(`Overpass returned HTTP ${response.status} from ${endpoint}`)
        shouldWaitBeforeFallback = RETRYABLE_HTTP_STATUSES.has(response.status)
      } else {
        const payload: unknown = await response.json()
        if (isOverpassData(payload)) return payload
        console.error(`Overpass returned an invalid response from ${endpoint}`)
      }
    } catch (error) {
      console.error(`Overpass request failed for ${endpoint}:`, error)
    }

    if (shouldWaitBeforeFallback && index < OVERPASS_ENDPOINTS.length - 1) {
      await wait(RETRY_DELAY_MS)
    }
  }

  return null
}

export async function GET(request: NextRequest) {
  const latParam = request.nextUrl.searchParams.get('lat')
  const lngParam = request.nextUrl.searchParams.get('lng')
  const lat = Number(latParam)
  const lng = Number(lngParam)

  if (
    latParam === null ||
    lngParam === null ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng) ||
    lat < -90 ||
    lat > 90 ||
    lng < -180 ||
    lng > 180
  ) {
    return NextResponse.json({ error: 'Valid lat and lng query parameters are required' }, { status: 400 })
  }

  const tileLat = Math.floor(lat / TILE_SIZE)
  const tileLng = Math.floor(lng / TILE_SIZE)
  const tileId = `${tileLat}_${tileLng}`

  let cachedTile
  try {
    cachedTile = await prisma.placeTile.findUnique({ where: { id: tileId } })
  } catch (error) {
    console.error('Failed to read place tile cache:', error)
    return NextResponse.json({ error: 'Unable to read places cache' }, { status: 500 })
  }

  if (cachedTile && Date.now() - cachedTile.fetchedAt.getTime() < CACHE_MAX_AGE_MS) {
    return NextResponse.json(cachedTile.data)
  }

  const south = (tileLat * TILE_SIZE).toFixed(2)
  const west = (tileLng * TILE_SIZE).toFixed(2)
  const north = ((tileLat + 1) * TILE_SIZE).toFixed(2)
  const east = ((tileLng + 1) * TILE_SIZE).toFixed(2)
  const bbox = `${south},${west},${north},${east}`
  const query = `
[out:json][timeout:25];
(
  nwr["amenity"~"^(hospital|clinic|school|pharmacy|doctors|drinking_water|community_centre|social_centre|marketplace)$"](${bbox});
  nwr["office"="ngo"](${bbox});
  nwr["social_facility"](${bbox});
  nwr["shop"="supermarket"](${bbox});
);
out center tags;
`

  let inFlightRequest = inFlightTileRequests.get(tileId)
  if (!inFlightRequest) {
    inFlightRequest = (async () => {
      const data = await fetchOverpass(query)
      if (!data) return null

      await prisma.placeTile.upsert({
        where: { id: tileId },
        create: { id: tileId, data },
        update: { data, fetchedAt: new Date() },
      })
      return data
    })()
    inFlightTileRequests.set(tileId, inFlightRequest)
  }

  let overpassData: OverpassData | null
  try {
    overpassData = await inFlightRequest
  } catch (error) {
    console.error('Failed to refresh place tile cache:', error)
    return NextResponse.json({ error: 'Unable to save places cache' }, { status: 500 })
  } finally {
    if (inFlightTileRequests.get(tileId) === inFlightRequest) {
      inFlightTileRequests.delete(tileId)
    }
  }

  if (overpassData) return NextResponse.json(overpassData)
  if (cachedTile && isOverpassData(cachedTile.data)) {
    return NextResponse.json({ ...cachedTile.data, stale: true })
  }
  return NextResponse.json({ elements: [], stale: true })
}
