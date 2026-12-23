import { SEPARATOR } from '#src/aes-gcm.js'
import { decrypt, encrypt } from '#src/index.js'
import { describe, expect, it, vi } from 'vitest'

describe('basic usages', () => {
  const plaintext = 'Hello, world!'
  const password = 'pw'

  it('basic encrypt/decrypt should work', async () => {
    const encrypted = await encrypt(plaintext, password)
    const decrypted = await decrypt(encrypted, password)
    expect(decrypted).toBe(plaintext)

    const decryptedAB = await decrypt(encrypted, password, true)
    expect(decryptedAB).toBeInstanceOf(ArrayBuffer)
    expect(new TextDecoder().decode(decryptedAB)).toBe(plaintext)
  })

  it('should throw error if invalid encryptedInput is provided', async () => {
    const encrypted = await encrypt(plaintext, password)
    await expect(decrypt(`${encrypted}invalid`, password)).rejects.toThrowError('Invalid character')
    await expect(decrypt(`abc`, password)).rejects.toThrowError()
  })

  it('should throw error if invalid encryptedInput is provided - contains SEPARATOR', async () => {
    const encrypted = await encrypt(plaintext, password)
    await expect(decrypt(`${encrypted}${SEPARATOR}invalid`, password)).rejects.toThrowError('Invalid encryptedInput')
  })

  it('should throw error if invalid password is provided', async () => {
    const encrypted = await encrypt(plaintext, password)
    await expect(decrypt(encrypted, 'invalid')).rejects.toThrowError('Decrypt failed')
  })

  it('should encrypt the bytes a buffer held when encrypt() was called', async () => {
    const pool = Uint8Array.from([0, 1, 2, 3, 4])
    for (const content of [pool.slice().buffer, pool.slice(), new DataView(pool.slice().buffer, 1, 3)]) {
      const view = ArrayBuffer.isView(content) ? new Uint8Array(content.buffer, content.byteOffset, content.byteLength) : new Uint8Array(content)
      const expected = [...view]
      const encrypting = encrypt(content, password)
      view.fill(9)
      expect([...new Uint8Array(await decrypt(await encrypting, password, true))]).toEqual(expected)
    }
  })

  it('should reject content that is not a string or buffer', async () => {
    for (const content of [12345, null, undefined, [1, 2], {}])
      await expect(encrypt(content as any, password)).rejects.toThrowError(TypeError)
  })

  it('should attach the original error and log nothing when decryption fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    try {
      const error = await decrypt(await encrypt(plaintext, password), 'invalid').catch(e => e)
      expect(error.message).toBe('Decrypt failed')
      expect(error.cause).toMatchObject({ name: 'OperationError' })
      expect(log).not.toHaveBeenCalled()
    }
    finally {
      log.mockRestore()
    }
  })

  it('should decrypt large content without running out of memory', { timeout: 60_000 }, async () => {
    const content = new Uint8Array(100 * 1024 * 1024).fill(97)
    content[content.length - 1] = 255
    const decrypted = new Uint8Array(await decrypt(await encrypt(content, password), password, true))
    expect(decrypted.length).toBe(content.length)
    expect(decrypted.at(0)).toBe(97)
    expect(decrypted.at(-1)).toBe(255)
  })
})
