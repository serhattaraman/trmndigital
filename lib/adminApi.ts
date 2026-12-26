import 'server-only'
import { revalidatePath } from 'next/cache'
import { NextResponse } from 'next/server'
import { isAdmin } from './admin'
import { createClient } from './supabase/server'

type Db = Awaited<ReturnType<typeof createClient>>

/** An error whose message is meant for the admin user. */
export class AdminError extends Error {
  constructor(message: string, readonly status = 400) { super(message) }
}

/** Runs an admin API action after checking the session, with one error format. */
export async function adminRoute(action: (db: Db) => Promise<Record<string, unknown>>) {
  const db = await createClient()
  const { data: { user } } = await db.auth.getUser()
  if (!isAdmin(user)) return NextResponse.json({ error: 'Yetkisiz erişim' }, { status: 401 })
  try {
    return NextResponse.json(await action(db))
  } catch (error) {
    if (error instanceof AdminError) return NextResponse.json({ error: error.message }, { status: error.status })
    const code = (error as { code?: string }).code
    if (code === '23505') return NextResponse.json({ error: 'Bu slug başka bir projede kullanılıyor.' }, { status: 409 })
    console.error(`[admin] ${code ?? (error instanceof Error ? error.name : 'unknown')}`)
    return NextResponse.json({ error: 'İşlem tamamlanamadı. Lütfen tekrar deneyin.' }, { status: 500 })
  }
}

/** Projects appear on many prerendered pages; refresh all of them. */
export const refreshSite = () => revalidatePath('/', 'layout')
