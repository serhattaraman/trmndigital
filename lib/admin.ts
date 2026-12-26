import type { User } from '@supabase/supabase-js'

/**
 * Who may use the admin panel. With ADMIN_EMAILS set (comma separated) only
 * those accounts; without it any signed-in user, as before. Database access is
 * still decided by Supabase RLS either way.
 */
export function isAdmin(user: Pick<User, 'email'> | null, allowlist = process.env.ADMIN_EMAILS): boolean {
  if (!user) return false
  const allowed = (allowlist ?? '').split(',').map(email => email.trim().toLowerCase()).filter(Boolean)
  return allowed.length === 0 || allowed.includes(user.email?.toLowerCase() ?? '')
}
