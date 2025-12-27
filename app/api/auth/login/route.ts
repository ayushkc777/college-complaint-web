import { NextResponse } from 'next/server'
import { loginSchema } from '@/lib/validation/auth-schema'

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const parsed = loginSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input', issues: parsed.error.format() }, { status: 400 })
  }

  // NOTE: This is a mock implementation for Sprint 1.
  // In a real app you'd verify credentials against your DB/auth provider.
  // For demonstration we'll accept any valid payload and return success.
  return NextResponse.json({ ok: true })
}
