import { createCaptcha } from '@/lib/captcha';

export async function GET() {
  return Response.json(await createCaptcha(), { headers: { 'Cache-Control': 'no-store' } });
}
