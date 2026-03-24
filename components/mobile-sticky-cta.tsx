import { CTAButton } from '@/components/cta-button';

type MobileStickyCTAProps = {
  href: string;
  price: string;
};

export function MobileStickyCTA({ href, price }: MobileStickyCTAProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-slate-950/90 p-3 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-[0.28em] text-accentSoft">Acceso inmediato</p>
          <p className="truncate text-sm font-semibold text-white">Consigue el ebook hoy por {price}</p>
        </div>
        <CTAButton href={href} label="Comprar ahora" eventLabel="sticky_mobile" className="px-5 py-3 text-sm" />
      </div>
    </div>
  );
}
