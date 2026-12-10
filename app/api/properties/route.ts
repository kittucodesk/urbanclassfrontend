import { NextRequest, NextResponse } from 'next/server'
import { cms } from '@/lib/cms'
import { parseNumericPrice } from '@/lib/site-data'

function parseSizeSqFt(size: string, sizeNumeric?: number): number {
  if (typeof sizeNumeric === 'number' && !Number.isNaN(sizeNumeric)) return sizeNumeric
  const digits = size.replace(/[^0-9]/g, '')
  return digits ? Number(digits) : 0
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const category = searchParams.get('category') || ''
    const type = searchParams.get('type') || ''
    const location = searchParams.get('location') || ''
    const query = searchParams.get('q') || ''
    const minPrice = Number(searchParams.get('minPrice') || '0')
    const maxPrice = Number(searchParams.get('maxPrice') || '0')
    const minSize = Number(searchParams.get('minSize') || '0')
    const beds = Number(searchParams.get('beds') || '0')
    const baths = Number(searchParams.get('baths') || '0')
    const furnishing = searchParams.get('furnishing') || ''
    const developer = searchParams.get('developer') || ''
    const completionStatus = searchParams.get('completionStatus') || ''
    const sort = searchParams.get('sort') || 'featured'
    const page = Math.max(1, Number(searchParams.get('page') || '1'))
    const limit = Math.min(24, Math.max(1, Number(searchParams.get('limit') || '6')))

    const allPublished = (await cms.getEntries('properties')).filter(
      (entry) => entry.data.status === 'published'
    )

    const categoryScoped = category
      ? allPublished.filter((p) => p.data.category.toLowerCase() === category.toLowerCase())
      : allPublished

    const facets = {
      locations: Array.from(new Set(categoryScoped.map((p) => p.data.location))).sort(),
      types: Array.from(new Set(categoryScoped.map((p) => p.data.type))).sort(),
      developers: Array.from(
        new Set(categoryScoped.map((p) => p.data.developer).filter((d): d is string => Boolean(d)))
      ).sort(),
    }

    let filtered = categoryScoped.filter((entry) => {
      const p = entry.data
      const numericPrice = parseNumericPrice(p.price, p.priceNumeric)
      const numericSize = parseSizeSqFt(p.size, p.sizeNumeric)

      if (query) {
        const q = query.toLowerCase()
        const hay = `${p.title} ${p.location} ${p.type} ${p.description}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      if (type && p.type.toLowerCase() !== type.toLowerCase()) return false
      if (location && !p.location.toLowerCase().includes(location.toLowerCase())) return false
      if (minPrice > 0 && numericPrice < minPrice) return false
      if (maxPrice > 0 && numericPrice > maxPrice) return false
      if (minSize > 0 && numericSize < minSize) return false
      if (beds > 0 && p.bedrooms < beds) return false
      if (baths > 0 && p.bathrooms < baths) return false
      if (furnishing && (p.furnishing || 'Unfurnished').toLowerCase() !== furnishing.toLowerCase()) {
        return false
      }
      if (developer && (p.developer || '').toLowerCase() !== developer.toLowerCase()) return false
      if (
        completionStatus &&
        (p.completionStatus || 'Ready').toLowerCase() !== completionStatus.toLowerCase()
      ) {
        return false
      }
      return true
    })

    filtered = [...filtered].sort((a, b) => {
      const priceA = parseNumericPrice(a.data.price, a.data.priceNumeric)
      const priceB = parseNumericPrice(b.data.price, b.data.priceNumeric)
      if (sort === 'price-asc') return priceA - priceB
      if (sort === 'price-desc') return priceB - priceA
      if (sort === 'beds-desc') return b.data.bedrooms - a.data.bedrooms
      const featA = a.data.featured ? 1 : 0
      const featB = b.data.featured ? 1 : 0
      return featB - featA
    })

    const total = filtered.length
    const totalPages = Math.max(1, Math.ceil(total / limit))
    const safePage = Math.min(page, totalPages)
    const start = (safePage - 1) * limit
    const items = filtered.slice(start, start + limit)

    return NextResponse.json({
      items,
      total,
      page: safePage,
      limit,
      totalPages,
      facets,
    })
  } catch (error) {
    console.error('Error querying properties:', error)
    return NextResponse.json({ error: 'Unable to retrieve properties.' }, { status: 500 })
  }
}
