type RandomSource = Pick<Crypto, 'getRandomValues'>;

function fillFallback(bytes: Uint8Array): void {
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = Math.floor(Math.random() * 256);
  }
}

/**
 * Create an RFC 4122 version 4 UUID.
 *
 * getRandomValues works on insecure origins in browsers where randomUUID does
 * not. The Math.random fallback keeps local, non-secret IDs usable in older
 * browsers without a Web Crypto API.
 */
export function createUuid(randomSource: RandomSource | null = globalThis.crypto): string {
  const bytes = new Uint8Array(16);

  try {
    if (typeof randomSource?.getRandomValues === 'function') {
      randomSource.getRandomValues(bytes);
    } else {
      fillFallback(bytes);
    }
  } catch {
    fillFallback(bytes);
  }

  // Mark the value as an RFC 4122 version 4 UUID.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
