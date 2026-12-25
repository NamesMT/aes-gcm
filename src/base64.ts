// Both are missing in some supported runtimes, such as Node 22 and 24.
const nativeToBase64: ((this: Uint8Array) => string) | undefined = Uint8Array.prototype.toBase64
const nativeFromBase64: ((base64: string) => Uint8Array<ArrayBuffer>) | undefined = Uint8Array.fromBase64?.bind(Uint8Array)

/** Divisible by 3, so that only the last chunk is padded. */
const CHUNK_SIZE = 12288

export function uint8ArrayToBase64(bytes: Uint8Array<ArrayBuffer>): string {
  if (nativeToBase64)
    return nativeToBase64.call(bytes)

  // eslint-disable-next-line node/prefer-global/buffer -- an import would break other runtimes
  const NodeBuffer = globalThis.Buffer
  if (typeof NodeBuffer?.from === 'function')
    return NodeBuffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('base64')

  let base64 = ''
  for (let i = 0; i < bytes.length; i += CHUNK_SIZE)
    base64 += btoa(String.fromCharCode.apply(undefined, bytes.subarray(i, i + CHUNK_SIZE) as unknown as number[]))
  return base64
}

// Accepts url-safe and unpadded base64, as stored ciphertexts may be either.
export function base64ToUint8Array(base64: string): Uint8Array<ArrayBuffer> {
  const standard = base64.replaceAll('-', '+').replaceAll('_', '/')
  const padded = standard + '='.repeat((4 - (standard.length % 4)) % 4)

  if (nativeFromBase64) {
    try {
      return nativeFromBase64(padded)
    }
    catch {} // atob decides what is invalid, and with which error.
  }

  // A loop, because Uint8Array.from(string) runs out of heap on large input.
  const binary = atob(padded)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++)
    bytes[i] = binary.charCodeAt(i)
  return bytes
}
