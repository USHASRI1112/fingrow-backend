import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

const secret = process.env.SESSION_SECRET || randomBytes(32);
const sessionLifetime = 8 * 60 * 60 * 1000;

function sign(payload: string): string {
    return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSession(userId: string): string {
    const payload = `${userId}.${Date.now() + sessionLifetime}`;
    return `${payload}.${sign(payload)}`;
}

export function getSessionUser(authorization?: string): string | undefined {
    const match = /^Bearer ([a-f\d]{24})\.(\d{13})\.([A-Za-z\d_-]{43})$/.exec(authorization ?? "");
    if (!match) return;
    const [, userId, expires, signature] = match;
    if (Number(expires) <= Date.now()) return;
    const expected = sign(`${userId}.${expires}`);
    if (timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return userId;
}
