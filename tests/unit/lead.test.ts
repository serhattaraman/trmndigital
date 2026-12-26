import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { getClientIp } from '../../lib/lead/clientIp.ts'
import { __resetRateLimits, rateLimit } from '../../lib/lead/rateLimit.ts'
import { escapeTelegramHtml, validateLead } from '../../lib/lead/validate.ts'

const valid = { name: 'Ada Yılmaz', phone: '0555 000 00 00', source: 'İletişim Formu' }
beforeEach(__resetRateLimits)

test('validateLead accepts the minimum and normalises spaces', () => {
  const result = validateLead({ ...valid, name: '  Ada   Yılmaz ' })
  assert.ok(result.ok)
  assert.equal(result.lead.name, 'Ada Yılmaz')
  assert.equal(result.spam, false)
})

test('validateLead names each invalid field', () => {
  const result = validateLead({ name: 'A', phone: 'abc', email: 'x@', source: 'Başka', description: 'x'.repeat(2001) })
  assert.ok(!result.ok)
  assert.deepEqual(Object.keys(result.errors).sort(), ['description', 'email', 'name', 'phone', 'source'])
})

test('validateLead flags link spam and rejects wrong types', () => {
  const spam = validateLead({ ...valid, description: 'http://a http://b http://c' })
  assert.ok(spam.ok && spam.spam)
  assert.equal(validateLead({ ...valid, name: { $ne: 1 } }).ok, false)
})

test('escapeTelegramHtml neutralises markup', () => {
  assert.equal(escapeTelegramHtml('<b>&'), '&lt;b&gt;&amp;')
})

test('rateLimit blocks after the limit and recovers after the window', () => {
  const limits = [{ limit: 2, windowMs: 1000 }]
  assert.ok(rateLimit('k', limits, 0).ok)
  assert.ok(rateLimit('k', limits, 1).ok)
  assert.equal(rateLimit('k', limits, 2).ok, false)
  assert.ok(rateLimit('other', limits, 2).ok)
  assert.ok(rateLimit('k', limits, 1100).ok)
})

test('getClientIp ignores addresses the client prepends', () => {
  assert.equal(getClientIp(new Headers({ 'x-forwarded-for': '1.1.1.1, 203.0.113.7' })), '203.0.113.7')
})
