export const site = {
  name: 'Alanwar Al Shmalyt Travel',
  legalName: 'ALANWAR AL SHMALYT TRAVEL',
  email: 'info@alanwartour.com',
  phone: '+968 97181801',
  phoneHref: 'tel:+96897181801',
  whatsappNumber: '96897181801',
  socials: [
    // TODO: replace "#" with the real profile URLs.
    { label: 'Instagram', icon: 'instagram', href: '#' },
    { label: 'Facebook', icon: 'facebook-f', href: '#' },
    { label: 'X', icon: 'x-twitter', href: '#' },
    { label: 'YouTube', icon: 'youtube', href: '#' },
  ],
} as const;

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const CUSTOM_PACKAGE = 'Custom Holiday Package';
