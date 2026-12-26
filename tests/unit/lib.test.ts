import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isAdmin } from '../../lib/admin.ts'
import { detectImage } from '../../lib/imageType.ts'
import { parseProjectInput } from '../../lib/projectInput.ts'
import { parseBlocks, splitTitle } from '../../lib/richText.ts'
import { slugify } from '../../lib/slugify.ts'

test('isAdmin: any signed-in user without an allowlist, only listed accounts with one', () => {
  assert.equal(isAdmin(null, ''), false)
  assert.equal(isAdmin({ email: 'a@b.co' }, ''), true)
  assert.equal(isAdmin({ email: 'A@b.co' }, 'x@y.z, a@B.co'), true)
  assert.equal(isAdmin({ email: 'other@b.co' }, 'a@b.co'), false)
  assert.equal(isAdmin({ email: undefined }, 'a@b.co'), false)
})

test('slugify transliterates Turkish letters', () => {
  assert.equal(slugify('Eğitim & Öğrenci Yönetimi – İŞ'), 'egitim-ogrenci-yonetimi-is')
  assert.equal(slugify('  IŞIK  '), 'isik')
})

test('detectImage trusts content, not names', () => {
  assert.equal(detectImage(new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0, 0]))?.ext, 'png')
  assert.equal(detectImage(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))?.ext, 'jpg')
  assert.equal(detectImage(new TextEncoder().encode('RIFF1234WEBPVP8 '))?.ext, 'webp')
  assert.equal(detectImage(new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg" onload="x">')), null)
  assert.equal(detectImage(new Uint8Array()), null)
})

test('parseProjectInput keeps known columns only', () => {
  const result = parseProjectInput({ title: 'A', slug: 'a-1', id: 'evil', status: 'draft', sort_order: '3', images: [{ url: 'https://x.y/a.png', sort_order: 9 }] })
  assert.ok(result.ok)
  assert.deepEqual(result.project, { title: 'A', slug: 'a-1', sort_order: 3, status: 'draft' })
  assert.deepEqual(result.images, [{ url: 'https://x.y/a.png', sort_order: 0 }])
})

test('parseProjectInput rejects bad values', () => {
  for (const bad of [null, [], { slug: 'Büyük Harf' }, { status: 'live' }, { technologies: 'React' }, { sort_order: 'x' }, { images: [{ url: 'javascript:1' }] }]) {
    assert.equal(parseProjectInput(bad).ok, false, JSON.stringify(bad))
  }
})

test('parseBlocks reads "- " lines and inline bullets', () => {
  assert.deepEqual(parseBlocks('Giriş\n- Bir\n- İki\n\nSon'), [{ type: 'p', text: 'Giriş' }, { type: 'list', items: ['Bir', 'İki'] }, { type: 'p', text: 'Son' }])
  assert.deepEqual(parseBlocks('Özet.  - Bir - İki  Kapanış'), [{ type: 'p', text: 'Özet.' }, { type: 'list', items: ['Bir', 'İki'] }, { type: 'p', text: 'Kapanış' }])
  assert.deepEqual(parseBlocks('📚 Detaylı Açıklama (Proje Detayı)\n✅ Hızlı  rapor'), [{ type: 'p', text: '✅ Hızlı  rapor' }])
  assert.deepEqual(parseBlocks(null), [])
})

test('splitTitle separates the name from its descriptor', () => {
  assert.deepEqual(splitTitle('Rapola – Aday Takip'), { name: 'Rapola', descriptor: 'Aday Takip' })
  assert.deepEqual(splitTitle('Tek-Ad'), { name: 'Tek-Ad', descriptor: undefined })
})
