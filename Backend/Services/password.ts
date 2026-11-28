import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const deriveKey = promisify(scrypt);
const passwordFormat = /^scrypt:([\da-f]{32}):([\da-f]{128})$/;

export async function hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16).toString("hex");
    const key = await deriveKey(password, salt, 64) as Buffer;
    return `scrypt:${salt}:${key.toString("hex")}`;
}

export async function verifyPassword(password: string, stored: string) {
    const match = passwordFormat.exec(stored);
    if (!match) return { valid: password === stored, legacy: true };
    const [, salt, digest] = match;
    const expected = Buffer.from(digest, "hex");
    const candidate = await deriveKey(password, salt, expected.length) as Buffer;
    return { valid: timingSafeEqual(expected, candidate), legacy: false };
}
