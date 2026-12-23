'use server';

import { checkCaptcha, type CaptchaCheck } from '@/lib/captcha';

/** Tells the visitor straight away if the code is right. `submitInquiry` checks it again. */
export async function verifyCaptcha(token: string, answer: string): Promise<CaptchaCheck> {
  if (typeof token !== 'string' || typeof answer !== 'string' || token.length > 200 || answer.length > 20) return 'wrong';
  return checkCaptcha(token, answer);
}
