import { randomBytes } from "crypto";

// Avoid 0/O, 1/I/L so codes are easier to read aloud and paste.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

export function generateSubmitId(): string {
  const bytes = randomBytes(10);
  let body = "";
  for (let i = 0; i < 10; i += 1) {
    body += ALPHABET[bytes[i]! % ALPHABET.length];
  }
  return `VY-${body}`;
}

export function normalizeSubmitId(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, "");
}

export function isSubmitIdShape(value: string): boolean {
  return /^VY-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{10}$/.test(value);
}
