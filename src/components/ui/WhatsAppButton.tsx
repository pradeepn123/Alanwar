import Image from 'next/image';
import { whatsappUrl } from '@/data/site';
import { T } from './T';

export function WhatsAppButton({ className }: { className: string }) {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noopener" className={`btn ${className}`}>
      <Image src="/images/brand/whatsapp-icon.png" alt="" width={20} height={20} className="wa-icon-img" />
      <span><T k="wa" /></span>
    </a>
  );
}
