import { CTA_LABEL } from '../config/site';
import { trackWhatsApp, type ButtonLocation } from '../lib/analytics';
import { WHATSAPP_URL } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

type Props = {
  location: ButtonLocation;
  label?: string;
  size?: 'sm' | 'lg';
  pulse?: boolean;
  fullWidth?: boolean;
  className?: string;
};

export function WhatsAppButton({ location, label = CTA_LABEL, size = 'lg', pulse = false, fullWidth = false, className = '' }: Props) {
  const sizing = size === 'lg' ? 'min-h-[54px] px-6 text-[15px] sm:text-base' : 'min-h-[44px] px-5 text-sm';
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(location)}
      className={`btn-whatsapp ${pulse ? 'btn-pulse' : ''} ${sizing} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <WhatsAppIcon className={size === 'lg' ? 'text-[22px]' : 'text-[18px]'} />
      <span>{label}</span>
    </a>
  );
}
