import type { NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function proxy(request: NextRequest) {
  return updateSession(request)
}

// Only the admin panel has sessions. Public pages must not wait for an auth
// request; the admin APIs check the session themselves (lib/adminApi.ts).
export const config = { matcher: '/admin/:path*' }
