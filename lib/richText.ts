// Project texts are typed into the admin form as plain text. Longer fields use
// "- item" lines; the single-line "result" field lost its line breaks and holds
// the same list inline ("Intro.  - One - Two  Outro"). Both become blocks here.
export type Block = { type: 'p'; text: string } | { type: 'list'; items: string[] }

// A label pasted along with some descriptions, not content.
const PASTED_LABEL = /^\p{Extended_Pictographic}\uFE0F?\s*Detaylı Açıklama/u
const INLINE_BULLET = /\s+-\s+(?=\p{Lu})/u

export function parseBlocks(input: string | null | undefined): Block[] {
  if (!input) return []
  const lines = input
    .replace(/\r\n?/g, '\n')
    .split('\n')
    // Double spaces separate paragraphs only in a flattened list; elsewhere they are typos.
    .flatMap(line => (/\S\s{2,}- /.test(line) ? line.split(/[ \t]{2,}/) : [line]))
    .map(line => line.trim())

  const blocks: Block[] = []
  for (const line of lines) {
    if (!line || PASTED_LABEL.test(line)) continue
    if (line.startsWith('- ')) {
      const items = line.slice(2).split(INLINE_BULLET).map(s => s.trim()).filter(Boolean)
      const last = blocks.at(-1)
      if (last?.type === 'list') last.items.push(...items)
      else blocks.push({ type: 'list', items })
    } else {
      blocks.push({ type: 'p', text: line })
    }
  }
  return blocks
}

/** "Rapola – Aday Takip Platformu" → name + descriptor. */
export function splitTitle(title: string): { name: string; descriptor?: string } {
  const [name, ...rest] = title.split(/\s+[–—]\s+/)
  return { name, descriptor: rest.length ? rest.join(' – ') : undefined }
}
