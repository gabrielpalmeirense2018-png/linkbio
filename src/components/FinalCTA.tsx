import { Instagram } from 'lucide-react';
import { SITE } from '../config/site';
import { trackInstagram } from '../lib/analytics';
import { Sparkle } from './Sparkle';
import { WhatsAppButton } from './WhatsAppButton';

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-primary-dark text-white">
      <Sparkle className="absolute left-[8%] top-10 h-6 w-6 text-gold/80" />
      <Sparkle className="absolute bottom-12 right-[10%] h-4 w-4 text-gold/70" />
      <div className="relative mx-auto max-w-3xl px-5 py-14 text-center md:px-8 md:py-20">
        <span aria-hidden="true" className="mx-auto mb-6 block h-px w-16 bg-gold" />
        <h2 id="cta-title" className="font-serif text-[28px] font-bold leading-tight sm:text-4xl lg:text-[42px]">
          Sua próxima compra de maquiagens começa aqui
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85 sm:text-lg">
          Seja para começar a revender ou renovar o estoque do seu negócio, fale com a Ceci e conheça nossas opções de atacado.
        </p>
        <div className="mt-8">
          <WhatsAppButton location="final_cta" className="w-full sm:w-auto" />
          <p className="mt-3 text-sm text-white/80">Consulte produtos, valores e condições de compra diretamente com nossa equipe.</p>
        </div>
        <a
          href={SITE.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackInstagram('final_cta')}
          className="focus-ring mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-lg px-3 text-sm text-white/90 underline-offset-4 hover:text-white hover:underline"
        >
          <Instagram aria-hidden="true" className="h-5 w-5" />
          Acompanhe a Ceci no Instagram · {SITE.instagram.handle}
        </a>
      </div>
    </section>
  );
}
