import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please provide your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(6, 'Please enter a valid contact number.'),
  interestedIn: z.string().trim().min(1, 'Please select an area of interest.'),
  preferredLocation: z.string().trim().optional().default(''),
  budgetRange: z.string().trim().optional().default(''),
  message: z.string().trim().min(5, 'Please share a brief note about your requirements.'),
  propertySlug: z.string().trim().optional(),
  propertyTitle: z.string().trim().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm consent so our advisory team can respond to your enquiry.',
  }),
  website: z.string().optional().default(''),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = enquirySchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      )
    }

    // Honeypot spam protection
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId: 'UCP-FILTERED' }, { status: 200 })
    }

    const referenceId = `UCP-${Date.now().toString(36).toUpperCase()}`

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        message: 'Thank you. Your private consultation request has been received by our Dubai advisory team.',
      },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      { error: 'Unable to process your enquiry at this moment. Please try again.' },
      { status: 400 }
    )
  }
}
