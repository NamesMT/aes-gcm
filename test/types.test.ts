import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'

const compilerOptions = { target: 'ESNext', module: 'ESNext', moduleResolution: 'Bundler', strict: true }

function tsc(dir: string, name: string, config: object) {
  writeFileSync(join(dir, name), JSON.stringify(config))
  try {
    return execFileSync('pnpm', ['exec', 'tsc', '-p', join(dir, name)], { encoding: 'utf8' })
  }
  catch (error) {
    return (error as { stdout: string }).stdout
  }
}

it('published types work without @types/node', { timeout: 60_000 }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'aes-gcm-types-'))
  try {
    expect(tsc(dir, 'emit.json', {
      compilerOptions: { ...compilerOptions, lib: ['ESNext'], declaration: true, emitDeclarationOnly: true, skipLibCheck: true, typeRoots: [join(process.cwd(), 'node_modules/@types')], types: ['node'], rootDir: join(process.cwd(), 'src'), outDir: dir },
      files: [join(process.cwd(), 'src/aes-gcm.ts')],
    })).toBe('')

    writeFileSync(join(dir, 'consumer.ts'), `
      import { decrypt, encrypt } from './aes-gcm'
      declare const wide: Uint8Array
      export const results = [encrypt('a', 'b'), encrypt(wide, wide), encrypt(new ArrayBuffer(1), new DataView(new ArrayBuffer(1)))]
      export const text: Promise<string> = decrypt('a', wide)
      export const buffer: Promise<ArrayBuffer> = decrypt('a', 'b', true)
      // @ts-expect-error a number is not content
      encrypt(12345, 'b')
    `)
    expect(tsc(dir, 'consumer.json', {
      compilerOptions: { ...compilerOptions, noEmit: true, lib: ['ESNext', 'DOM'], types: [] },
      files: ['consumer.ts'],
    })).toBe('')
  }
  finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
