import { runInNewContext } from 'node:vm'
import { decrypt, encrypt } from '#src/index.js'
import { afterEach, expect, it, vi } from 'vitest'

afterEach(() => { vi.unstubAllGlobals() })

it('works when the global ArrayBuffer is from another realm, as in the Vitest jsdom environment', async () => {
  vi.stubGlobal('ArrayBuffer', runInNewContext('ArrayBuffer'))

  await expect(decrypt(await encrypt('Hello, world!', 'pw'), 'pw')).resolves.toBe('Hello, world!')
})
