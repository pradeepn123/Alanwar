import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import sharp from 'sharp';
import { latinDigits } from './auth';
import { CAPTCHA_GLYPHS } from './captcha-glyphs';

/** Server only. The code is never sent to the browser: it gets a picture and a signed token to send back. */
const CODE_LENGTH = 6;
const LIFETIME_MS = 30 * 60 * 1000;
const MAX_TRIES = 5;
const WIDTH = 168;
const HEIGHT = 48;
const COLORS = ['#0e3b4a', '#137680', '#12262e', '#0a2d39'];

export type CaptchaCheck = 'valid' | 'wrong' | 'expired';
type Usage = { tries: number; used: boolean; expires: number };

// Route handlers and server actions are bundled separately, so what they share lives on globalThis.
const shared = globalThis as typeof globalThis & { captcha?: { fallbackKey: string; usage: Map<string, Usage> } };
const memory = (shared.captcha ??= { fallbackKey: randomBytes(32).toString('hex'), usage: new Map() });

function sign(expires: string, nonce: string, code: string) {
  // The webhook address is already secret and is the same on every server, so no extra setting is needed.
  const key = process.env.INQUIRY_WEBHOOK_URL || memory.fallbackKey;
  return createHmac('sha256', `captcha:${key}`).update(`${expires}.${nonce}.${code}`).digest('base64url');
}

export async function createCaptcha() {
  const letters = Object.keys(CAPTCHA_GLYPHS);
  const code = Array.from({ length: CODE_LENGTH }, () => letters[randomInt(letters.length)]).join('');
  const expires = String(Date.now() + LIFETIME_MS);
  const nonce = randomBytes(12).toString('base64url');
  // Sent as pixels: an SVG would let a script read the letters straight from the markup.
  const png = await sharp(Buffer.from(drawCaptcha(code)), { density: 72 * 3 }).png({ palette: true }).toBuffer();
  return { image: `data:image/png;base64,${png.toString('base64')}`, token: `${expires}.${nonce}.${sign(expires, nonce, code)}` };
}

function usageOf(token: string, expires: number) {
  const { usage } = memory;
  if (usage.size > 1000) {
    for (const [key, entry] of usage) if (entry.expires < Date.now()) usage.delete(key);
  }
  const entry = usage.get(token) ?? { tries: 0, used: false, expires };
  usage.set(token, entry);
  return entry;
}

export function checkCaptcha(token: string, answer: string): CaptchaCheck {
  const [expires = '', nonce = '', signature = ''] = token.split('.');
  if (!signature || !(Number(expires) > Date.now()) || Number(expires) > Date.now() + LIFETIME_MS) return 'expired';

  const known = memory.usage.get(token);
  if (known && (known.used || known.tries >= MAX_TRIES)) return 'expired';

  const expected = Buffer.from(sign(expires, nonce, latinDigits(answer).trim().toUpperCase()));
  const given = Buffer.from(signature);
  if (expected.length === given.length && timingSafeEqual(expected, given)) return 'valid';
  usageOf(token, Number(expires)).tries += 1;
  return 'wrong';
}

/** Stops one solved captcha from sending many inquiries. Pass `false` to give it back when sending failed. */
export function markCaptchaUsed(token: string, used: boolean) {
  usageOf(token, Number(token.split('.')[0])).used = used;
}

function drawCaptcha(code: string) {
  const between = (min: number, max: number) => min + Math.random() * (max - min);
  const lines = Array.from({ length: 5 }, (_, i) => {
    const y = () => between(4, HEIGHT - 4).toFixed(1);
    const stroke = i % 2 === 0 ? 'rgba(23,138,149,0.35)' : 'rgba(14,59,74,0.28)';
    return `<path d="M${between(0, 20)} ${y()}C${WIDTH * 0.35} ${y()} ${WIDTH * 0.65} ${y()} ${WIDTH - between(0, 20)} ${y()}" fill="none" stroke="${stroke}" stroke-width="1.2"/>`;
  });
  const dots = Array.from({ length: 28 }, () =>
    `<circle cx="${between(0, WIDTH)}" cy="${between(0, HEIGHT)}" r="${between(1, 2.1)}" fill="rgba(18,38,46,0.18)"/>`);
  const step = (WIDTH - 28) / code.length;
  const letters = [...code].map((letter, i) => {
    const place = `translate(${14 + step * (i + 0.5)} ${HEIGHT / 2 + between(-4, 4)}) rotate(${between(-12, 12)}) scale(${between(0.15, 0.175)})`;
    return `<path d="${CAPTCHA_GLYPHS[letter]}" transform="${place}" fill="${COLORS[i % COLORS.length]}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#f0f6f7"/><stop offset="1" stop-color="#e4f2f4"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>${dots.join('')}${letters.join('')}${lines.join('')}</svg>`;
}
