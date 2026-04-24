import { NextResponse } from 'next/server'

// In-memory store (persists for the session; replace with DB in production)
const leads = []

export async function POST(request) {
  try {
    const body = await request.json()

    // Validate required fields
    const { name, email, company } = body
    if (!name || !email || !company) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and company are required.' },
        { status: 400 }
      )
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Invalid email address.' },
        { status: 400 }
      )
    }

    // Store lead
    const lead = {
      id: `lead_${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
    }
    leads.push(lead)

    console.log(`[Lead Captured] ${name} | ${email} | ${company}`)

    return NextResponse.json(
      { success: true, message: 'Lead captured successfully', leadId: lead.id },
      { status: 201 }
    )
  } catch (err) {
    console.error('[Lead API Error]', err)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Admin: view all leads
export async function GET() {
  return NextResponse.json({ success: true, count: leads.length, leads })
}
