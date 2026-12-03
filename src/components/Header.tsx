import logo from '../assets/brand/logo-ceci-atacado.webp';
import simbolo from '../assets/brand/simbolo-ceci.webp';
import { SITE } from '../config/site';
import { WhatsAppButton } from './WhatsAppButton';

export function Header() {
  return (
    <header className="border-b border-line/70 bg-white/90">
      <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-4">
        {/* Mobile: símbolo em composição circular */}
        <div className="flex items-center gap-3 md:hidden">
          <span className="block rounded-full bg-gradient-to-br from-primary to-gold p-[2px]">
            <img src={simbolo} alt="" width={48} height={48} className="h-12 w-12 rounded-full bg-white object-cover" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold uppercase tracking-wide text-primary">{SITE.name}</span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft">{SITE.slogan}</span>
          </span>
        </div>

        {/* Desktop: logo oficial completa */}
        <img src={logo} alt="Ceci Atacado — Maquiagens para revenda" width={1164} height={459} className="hidden h-16 w-auto md:block" />

        <WhatsAppButton location="header" label="Comprar no atacado" size="sm" className="hidden md:inline-flex" />
      </div>
    </header>
  );
}
