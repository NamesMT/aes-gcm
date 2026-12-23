import { Buffer } from 'node:buffer'
import { decrypt } from '#src/index.js'
import { describe, expect, it } from 'vitest'
// Written by the published versions named in each row. Never regenerate: users hold values like these.
import rows from './fixtures/published-ciphertexts.json'

describe('ciphertexts from published versions', () => {
  it.each(rows)('$version: $name', async ({ password, ciphertext, text, hex }) => {
    const key = typeof password === 'string' ? password : new Uint8Array(Buffer.from(password.hex, 'hex'))

    // `text` is what the published version returned, which has no leading BOM.
    await expect(decrypt(ciphertext, key)).resolves.toBe(text)
    expect(Buffer.from(await decrypt(ciphertext, key, true)).toString('hex')).toBe(hex)

    // Published versions also read url-safe, unpadded and line-wrapped base64.
    const [iv, content] = ciphertext.split('|')
    const variants = [
      ciphertext.replaceAll('+', '-').replaceAll('/', '_'),
      ciphertext.replaceAll('=', ''),
      `${iv}|${content.slice(0, 8)}\r\n  ${content.slice(8)}`,
    ]
    for (const variant of variants)
      await expect(decrypt(variant, key)).resolves.toBe(text)
  })
})
