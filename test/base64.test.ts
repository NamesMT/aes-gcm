import { Buffer } from 'node:buffer'
import { afterEach, describe, expect, it, vi } from 'vitest'
import rows from './fixtures/published-ciphertexts.json'

const native = { toBase64: Uint8Array.prototype.toBase64, fromBase64: Uint8Array.fromBase64 }

/** Loads the module as a runtime without the given features would. */
async function load(...missing: ('native' | 'Buffer')[]) {
  vi.resetModules()
  if (missing.includes('native')) {
    Object.assign(Uint8Array.prototype, { toBase64: undefined })
    Object.assign(Uint8Array, { fromBase64: undefined })
  }
  if (missing.includes('Buffer'))
    vi.stubGlobal('Buffer', undefined)
  return { ...await import('#src/base64.js'), ...await import('#src/index.js') }
}

afterEach(() => {
  vi.unstubAllGlobals()
  if (native.toBase64)
    Object.assign(Uint8Array.prototype, { toBase64: native.toBase64 })
  if (native.fromBase64)
    Object.assign(Uint8Array, { fromBase64: native.fromBase64 })
})

/** What published versions do. */
function publishedDecode(base64: string): string {
  const standard = base64.replaceAll('-', '+').replaceAll('_', '/')
  try {
    return Buffer.from(atob(standard + '='.repeat((4 - (standard.length % 4)) % 4)), 'latin1').toString('hex')
  }
  catch (error) {
    return String(error)
  }
}

describe.each([
  ['as the runtime is', []],
  ['without native base64', ['native']],
  ['without native base64 and Buffer', ['native', 'Buffer']],
] as const)('%s', (_, missing) => {
  it('encodes to standard padded base64', async () => {
    const { uint8ArrayToBase64 } = await load(...missing)
    const pool = crypto.getRandomValues(new Uint8Array(40_000))
    for (const [start, end] of [[0, 0], [0, 1], [1, 3], [2, 5], [0, 12_287], [0, 12_288], [5, 12_294], [0, 40_000]])
      expect(uint8ArrayToBase64(pool.subarray(start, end))).toBe(Buffer.from(pool.slice(start, end)).toString('base64'))
  })

  it('accepts and rejects the same base64 as published versions', async () => {
    const { base64ToUint8Array } = await load(...missing)
    const inputs = ['', 'A', '=', '==', 'AA=', 'AAA==', 'AA==AA==', 'AB', 'AB==', 'AAF', 'AA AA', 'AAAA AA', 'AAAA AA==', 'A\nA\t=\f=', 'AA\u00A0A', 'AAé=', 'AA|A']
    const alphabet = 'AZaz09+/-_== \n!'
    for (let i = 0; i < 5000; i++)
      inputs.push(Array.from(crypto.getRandomValues(new Uint8Array(i % 11)), byte => alphabet[byte % alphabet.length]).join(''))

    for (const input of inputs) {
      let result: string
      try {
        result = Buffer.from(base64ToUint8Array(input)).toString('hex')
      }
      catch (error) {
        result = String(error)
      }
      expect(result, JSON.stringify(input)).toBe(publishedDecode(input))
    }
  })

  it('reads published ciphertexts and its own', async () => {
    const { decrypt, encrypt } = await load(...missing)
    const { ciphertext, password, text } = rows.find(row => typeof row.password === 'string')!
    await expect(decrypt(ciphertext, password as string)).resolves.toBe(text)
    await expect(decrypt(await encrypt('Hello', 'pw'), 'pw')).resolves.toBe('Hello')
  })
})
