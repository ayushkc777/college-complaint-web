import { NextResponse } from 'next/server'
import { registerSchema } from '@/lib/validation/auth-schema'

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const parsed = registerSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input', issues: parsed.error.format() }, { status: 400 })
  }

  // NOTE: This is a mock register endpoint (Sprint 1). In production you'd store the user and return tokens.
  return NextResponse.json({ ok: true })
}
