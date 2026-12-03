import { Photo } from './Photo';
import { WhatsAppButton } from './WhatsAppButton';

const CATEGORIES = [
  {
    image: 'rosto',
    position: '50% 60%',
    title: 'Maquiagens para o rosto',
    text: 'Bases, pós, blushes, iluminadores e outros produtos para diferentes estilos de maquiagem.',
    alt: 'Blushes em bastão, pós compactos e outros produtos para o rosto nas prateleiras da loja',
  },
  {
    image: 'labios',
    position: '50% 70%',
    title: 'Gloss, batons e lip balms',
    text: 'Diferentes cores, acabamentos e embalagens para complementar sua revenda.',
    alt: 'Caixa expositora de lip jelly em formato de morango em tons de rosa e vermelho',
  },
  {
    image: 'skincare',
    position: '50% 40%',
    title: 'Skincare e cuidados',
    text: 'Séruns, primers e produtos para complementar a rotina de beleza.',
    alt: 'Prateleiras de vidro com primers e séruns faciais coloridos',
  },
  {
    image: 'olhos',
    position: '50% 45%',
    title: 'Maquiagens para os olhos',
    text: 'Paletas, máscaras de cílios e outros produtos para ampliar a variedade da sua loja.',
    alt: 'Nichos com máscaras de cílios, paletas de sombras e outros produtos para os olhos',
  },
] as const;

export function ProductShowcase() {
  return (
    <section aria-labelledby="vitrine-title" className="bg-cream">
      <div className="mx-auto max-w-container px-5 py-12 md:px-8 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Variedade para o seu negócio</p>
          <h2 id="vitrine-title" className="section-title mt-3">Produtos que não podem faltar na sua revenda</h2>
          <p className="mt-3 text-[15px] text-ink-soft sm:text-base">
            Conheça algumas das maquiagens e dos cosméticos que você encontra na Ceci.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <article key={c.title} className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
              <div className="aspect-[4/5] overflow-hidden">
                <Photo name={c.image} ratio={[4, 5]} position={c.position} alt={c.alt} sizes="(min-width: 1024px) 280px, (min-width: 360px) 50vw, 100vw" />
              </div>
              <div className="p-3 sm:p-5">
                <h3 className="font-serif text-base font-bold leading-snug text-primary sm:text-xl">{c.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft sm:text-sm">{c.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center text-center">
          <WhatsAppButton location="products" className="w-full sm:w-auto" />
          <p className="mt-3 text-sm text-ink-soft">Consulte a disponibilidade dos produtos com nossa equipe.</p>
        </div>
      </div>
    </section>
  );
}
