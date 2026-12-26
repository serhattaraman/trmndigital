import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { POSTS } from '../../lib/content/posts.ts'
import { SERVICES } from '../../lib/content/services.ts'

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`]))
const sources = [...files('app/(site)'), ...files('components/site'), ...files('lib')].filter(f => /\.tsx?$/.test(f))

function exists(path: string) {
  if (path === '/') return true
  const service = path.match(/^\/hizmetler\/([^/]+)$/)
  if (service) return SERVICES.some(s => s.slug === service[1])
  const post = path.match(/^\/blog\/([^/]+)$/)
  if (post) return POSTS.some(p => p.slug === post[1])
  return existsSync(`app/(site)${path}/page.tsx`)
}

test('every internal link in the source points to a page', () => {
  let count = 0
  for (const file of sources) {
    for (const [, path] of readFileSync(file, 'utf8').matchAll(/href(?:=|: )["'](\/[^"'#?]*)["']/g)) {
      count++
      assert.ok(exists(path), `${file}: ${path}`)
    }
  }
  assert.ok(count > 40)
})

test('slugs are unique and canonicals exist', () => {
  for (const list of [SERVICES, POSTS]) assert.equal(new Set(list.map(i => i.slug)).size, list.length)
  for (const s of SERVICES) if (s.canonical) assert.ok(exists(s.canonical))
})

test('placeholder contact details are gone', () => {
  for (const file of sources) assert.doesNotMatch(readFileSync(file, 'utf8'), /905X|google-site-verification|og-image\.jpg/, file)
})
