import { BadgeCheck, ShoppingBag, Tags } from 'lucide-react';

const ITEMS = [
  { icon: Tags, title: 'Preço de atacado', text: 'Compre maquiagens para abastecer seu negócio.' },
  { icon: ShoppingBag, title: 'Ideal para revenda', text: 'Produtos para diferentes perfis de clientes.' },
  { icon: BadgeCheck, title: 'Marcas originais', text: 'Conheça as marcas disponíveis em nossa loja.' },
];

export function BenefitsBar() {
  return (
    <section aria-label="Diferenciais" className="border-y border-line/70 bg-white">
      <div className="mx-auto grid max-w-container gap-6 px-5 py-8 sm:grid-cols-3 sm:gap-0 md:px-8 md:py-10">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center px-4 text-center sm:border-l sm:border-line first:sm:border-l-0">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rose ring-1 ring-gold/40">
              <Icon aria-hidden="true" className="h-6 w-6 text-primary" />
            </span>
            <h3 className="mt-3 text-base font-semibold text-ink sm:text-lg">{title}</h3>
            <p className="mt-1 max-w-[16rem] text-sm text-ink-soft">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
