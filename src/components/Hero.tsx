import { CheckCircle2, MapPin } from 'lucide-react';
import { Photo } from './Photo';
import { Sparkle } from './Sparkle';
import { WhatsAppButton } from './WhatsAppButton';

const BENEFITS = ['Preços de atacado', 'Variedade de maquiagens e cosméticos', 'Ideal para revendedoras, lojistas e salões'];

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-cream to-rose" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-container items-center gap-10 px-5 py-10 md:px-8 md:py-16 lg:grid-cols-[52fr_48fr] lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow">Maquiagens no atacado</p>
          <h1 id="hero-title" className="mt-3 font-serif text-[32px] font-bold leading-[1.15] text-ink sm:text-[36px] lg:text-[54px] lg:leading-[1.1]">
            Maquiagens para revender e <span className="text-primary">fazer seu negócio crescer</span>
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base lg:text-lg">
            Encontre maquiagens e cosméticos com preços de atacado para abastecer sua loja, seu salão ou começar a revender.
          </p>

          <ul className="mt-6 space-y-2.5">
            {BENEFITS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[15px] font-medium text-ink sm:text-base">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <WhatsAppButton location="hero" pulse className="w-full sm:w-auto" />
            <p className="mt-3 text-sm text-ink-soft">Consulte os produtos, valores e condições de compra.</p>
          </div>

          <p className="mt-6 flex items-start gap-2 text-sm font-medium text-ink">
            <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            Loja física no Moda Center · Santa Cruz do Capibaribe – PE
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <Sparkle className="absolute -left-3 -top-3 z-10 h-8 w-8 text-gold lg:-left-5 lg:-top-5 lg:h-10 lg:w-10" />
          <Sparkle className="absolute -bottom-2 -right-2 z-10 h-5 w-5 text-gold" />
          <div className="aspect-[4/3] overflow-hidden rounded-[20px] border border-white shadow-soft ring-1 ring-gold/30 sm:aspect-[4/5]">
            <Photo
              name="hero"
              priority
              ratio={[4, 5]}
              position="50% 70%"
              sizes="(min-width: 1024px) 560px, (min-width: 448px) 448px, 100vw"
              alt="Prateleiras da loja Ceci com maquiagens, lip balms, pós e lip jelly organizados para revenda"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
