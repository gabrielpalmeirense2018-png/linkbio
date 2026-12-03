import { Instagram, MapPin } from 'lucide-react';
import logo from '../assets/brand/logo-ceci-atacado.webp';
import { SITE } from '../config/site';
import { trackInstagram, trackWhatsApp } from '../lib/analytics';
import { WHATSAPP_URL } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <footer className="bg-wine text-white/90">
      <div className="mx-auto grid max-w-container gap-8 px-5 py-12 md:grid-cols-3 md:px-8">
        <div>
          <span className="inline-block rounded-xl bg-white px-4 py-3">
            <img src={logo} alt="Ceci Atacado — Maquiagens para revenda" width={1164} height={459} loading="lazy" className="h-12 w-auto" />
          </span>
          <p className="mt-4 font-serif text-lg font-bold text-white">{SITE.name}</p>
          <p className="text-sm text-white/75">{SITE.slogan}</p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-semibold uppercase tracking-[0.15em] text-white">Contato</p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsApp('footer')}
            className="focus-ring flex min-h-[44px] items-center gap-2 rounded hover:text-white hover:underline"
          >
            <WhatsAppIcon className="text-[18px]" />
            <span>WhatsApp: {SITE.whatsappDisplay}</span>
          </a>
          <a
            href={SITE.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackInstagram('footer')}
            className="focus-ring flex min-h-[44px] items-center gap-2 rounded hover:text-white hover:underline"
          >
            <Instagram aria-hidden="true" className="h-[18px] w-[18px]" />
            <span>Instagram: {SITE.instagram.handle}</span>
          </a>
        </div>

        <div className="text-sm">
          <p className="font-semibold uppercase tracking-[0.15em] text-white">Endereço</p>
          <address className="mt-3 flex gap-2 not-italic leading-relaxed">
            <MapPin aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0" />
            <span>
              {SITE.address.place}
              <br />
              {SITE.address.sector} · {SITE.address.details}
              <br />
              {SITE.address.city}
            </span>
          </address>
        </div>
      </div>
    </footer>
  );
}
