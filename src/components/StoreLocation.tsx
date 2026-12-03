import { MapPin, Navigation } from 'lucide-react';
import { SITE } from '../config/site';
import { trackMap } from '../lib/analytics';
import { Photo } from './Photo';

export function StoreLocation() {
  return (
    <section aria-labelledby="loja-title" className="bg-rose">
      <div className="mx-auto grid max-w-container items-center gap-8 px-5 py-12 md:px-8 md:py-20 lg:grid-cols-2 lg:gap-14">
        <div className="lg:order-2">
          <p className="eyebrow">Visite nossa loja</p>
          <h2 id="loja-title" className="section-title mt-3">Encontre a Ceci no Moda Center</h2>
          <p className="mt-3 text-[15px] text-ink-soft sm:text-base">
            Venha conhecer nossa variedade de maquiagens e cosméticos no atacado em Santa Cruz do Capibaribe.
          </p>

          <address className="mt-6 flex gap-3 rounded-2xl border border-line bg-white p-5 not-italic shadow-soft">
            <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span className="text-[15px] leading-relaxed text-ink">
              <strong className="block font-semibold">{SITE.address.place}</strong>
              {SITE.address.city}
              <span className="mt-2 flex items-center gap-2 font-semibold">
                <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-orange" />
                {SITE.address.sector}
              </span>
              {SITE.address.details}
            </span>
          </address>

          <a
            href={SITE.maps.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackMap()}
            className="btn-outline mt-6 w-full sm:w-auto"
          >
            <Navigation aria-hidden="true" className="h-5 w-5" />
            Como chegar na loja
          </a>
        </div>

        <div className="aspect-square overflow-hidden rounded-[20px] shadow-soft ring-1 ring-gold/30 lg:order-1">
          <Photo
            name="loja"
            ratio={[1, 1]}
            position="30% 50%"
            sizes="(min-width: 1024px) 560px, 100vw"
            alt="Prateleira da loja Ceci com gloss, lip balms e batons em embalagens coloridas"
          />
        </div>
      </div>
    </section>
  );
}
