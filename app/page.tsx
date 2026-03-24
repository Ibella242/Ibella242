import { CTAButton } from '@/components/cta-button';
import { FAQItem } from '@/components/faq-item';
import { MobileStickyCTA } from '@/components/mobile-sticky-cta';
import { Shield, Sparkles } from '@/components/icons';
import {
  audienceFit,
  benefits,
  chapters,
  faqs,
  offerIncludes,
  painPoints,
  previewQuotes,
  promiseBullets,
  siteConfig,
  testimonials,
  trustItems,
} from '@/data/site';

function EbookMockup() {
  return (
    <div className="relative mx-auto w-full max-w-md animate-float">
      <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-accent/25 blur-3xl" />
      <div className="absolute -right-8 bottom-10 h-32 w-32 rounded-full bg-accentSoft/20 blur-3xl" />
      <div className="relative aspect-[4/5] rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4 shadow-glow backdrop-blur-xl">
        <div className="flex h-full flex-col justify-between rounded-[26px] border border-white/10 bg-[linear-gradient(160deg,rgba(124,92,255,0.35),rgba(6,8,22,0.88)_40%,rgba(36,211,238,0.28)_100%)] p-8">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.32em] text-white/80">
            <span>{siteConfig.coverBadge}</span>
            <span>{siteConfig.author}</span>
          </div>
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-accentSoft">Nueva identidad · Nueva frecuencia</p>
            <h1 className="whitespace-pre-line text-4xl font-semibold leading-none text-white sm:text-5xl">
              {siteConfig.coverTitle}
            </h1>
          </div>
          <div className="space-y-4">
            <div className="h-px w-full bg-white/15" />
            <p className="max-w-xs text-sm leading-6 text-slate-200">{siteConfig.coverAccent}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-hero pb-24 md:pb-0">
      <section className="section-space relative">
        <div className="container-width grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="section-label">Ebook digital premium · Descarga inmediata</div>
            <h1 className="headline-xl max-w-4xl">
              Reprograma tu mente, eleva tu energía y diseña una realidad que por fin esté a la altura de quien sabes que eres.
            </h1>
            <p className="body-lg mt-6 max-w-2xl">
              <strong className="font-semibold text-white">{siteConfig.ebookTitle}</strong> es una guía profunda y accionable para personas que quieren dejar de vivir en piloto automático y empezar a materializar decisiones, hábitos y resultados alineados con su evolución personal. {siteConfig.subtitle}
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <CTAButton href={siteConfig.checkoutUrl} label="Comprar ahora" eventLabel="hero_primary" />
              <a href="#contenido" className="secondary-button">Ver contenido</a>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
              {trustItems.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="glass-panel p-4">
                <p className="text-2xl font-semibold text-white">+6 módulos</p>
                <p className="mt-2 text-sm text-slate-300">Metodología clara para pasar de la intención a la integración.</p>
              </div>
              <div className="glass-panel p-4">
                <p className="text-2xl font-semibold text-white">21 días</p>
                <p className="mt-2 text-sm text-slate-300">Bonus de activación para sostener enfoque y coherencia diaria.</p>
              </div>
              <div className="glass-panel p-4">
                <p className="text-2xl font-semibold text-white">{siteConfig.price}</p>
                <p className="mt-2 text-sm text-slate-300">Oferta directa con acceso inmediato y garantía incluida.</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="glass-panel absolute -left-8 top-6 hidden max-w-xs rounded-3xl p-4 lg:block">
              <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">Promesa</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">Menos ruido mental. Más claridad, coherencia y acción alineada.</p>
            </div>
            <EbookMockup />
            <div className="glass-panel absolute -right-4 bottom-6 hidden max-w-[220px] rounded-3xl p-4 lg:block">
              <p className="text-xs uppercase tracking-[0.3em] text-accentSoft">Entrega</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">Lo compras hoy, lo descargas en segundos y lo aplicas desde la primera lectura.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-6">
        <div className="container-width">
          <div className="glass-panel grid gap-10 p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-12">
            <div>
              <div className="section-label">El problema real</div>
              <h2 className="headline-lg max-w-xl">No necesitas más información suelta. Necesitas una transformación con estructura.</h2>
            </div>
            <div className="space-y-5">
              {painPoints.map((point) => (
                <p key={point} className="body-lg border-l border-accent/60 pl-5">
                  {point}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="section-label">La transformación</div>
            <h2 className="headline-lg max-w-2xl">Este ebook es el puente entre la versión que se sabotea y la versión que se sostiene.</h2>
            <p className="body-lg mt-6 max-w-2xl">
              No fue creado para entretenerte. Fue creado para ayudarte a pensar distinto, sentir distinto y actuar con una coherencia que cambie tus resultados de forma perceptible.
            </p>
          </div>
          <div className="grid gap-4">
            {promiseBullets.map((bullet) => (
              <div key={bullet} className="glass-panel flex gap-4 p-5">
                <Sparkles className="mt-1 h-6 w-6 shrink-0 text-accentSoft" />
                <p className="text-base leading-7 text-slate-200">{bullet}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contenido" className="section-space">
        <div className="container-width">
          <div className="mb-10 max-w-3xl">
            <div className="section-label">Qué aprenderás</div>
            <h2 className="headline-lg">Un recorrido diseñado para generar claridad, energía y cambio real desde la primera lectura.</h2>
          </div>
          <div className="grid-cards">
            {chapters.map((chapter) => (
              <article key={chapter.title} className="glass-panel p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-accentSoft">Resultado aplicable</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{chapter.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{chapter.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width">
          <div className="mb-10 max-w-3xl">
            <div className="section-label">Beneficios clave</div>
            <h2 className="headline-lg">Todo está construido para que sientas el cambio por dentro y lo veas reflejado por fuera.</h2>
          </div>
          <div className="grid-cards">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="glass-panel p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl text-accentSoft">{benefit.icon}</div>
                <h3 className="mt-5 text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width grid gap-6 lg:grid-cols-2">
          <div className="glass-panel p-8">
            <div className="section-label">Para quién es</div>
            <h2 className="text-3xl font-semibold text-white">Ideal si estás lista para elevar tu estándar interno.</h2>
            <ul className="mt-6 space-y-4">
              {audienceFit.yes.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300 sm:text-base">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-accentSoft" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-panel p-8">
            <div className="section-label">Para quién no es</div>
            <h2 className="text-3xl font-semibold text-white">No es para quien quiere inspiración sin compromiso.</h2>
            <ul className="mt-6 space-y-4">
              {audienceFit.no.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300 sm:text-base">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-white/40" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="section-label">Preview del contenido</div>
            <h2 className="headline-lg">Un vistazo a la experiencia interna del ebook.</h2>
            <p className="body-lg mt-6 max-w-xl">Cada página fue pensada para sentirse premium, clara y profundamente útil. Sin relleno. Sin humo. Solo ideas que generan movimiento.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {previewQuotes.map((quote, index) => (
              <div key={quote} className="glass-panel flex min-h-[250px] flex-col justify-between p-5">
                <div className="text-xs uppercase tracking-[0.32em] text-accentSoft">Página {index + 12}</div>
                <p className="text-lg font-medium leading-8 text-white">“{quote}”</p>
                <div className="h-px w-full bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width">
          <div className="mb-10 max-w-3xl">
            <div className="section-label">Prueba social</div>
            <h2 className="headline-lg">Comentarios reales del tipo de lector que quiere resultados, no solo inspiración.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="glass-panel p-6">
                <div className="mb-5 text-lg text-accentSoft">★★★★★</div>
                <p className="text-sm leading-7 text-slate-200 sm:text-base">“{testimonial.quote}”</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width">
          <div className="glass-panel relative overflow-hidden p-8 lg:p-12">
            <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.22),transparent_60%)] lg:block" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <div className="section-label">Oferta especial</div>
                <h2 className="headline-lg max-w-2xl">Invierte hoy en una herramienta que puede cambiar la manera en que piensas, sientes y decides.</h2>
                <p className="body-lg mt-6 max-w-2xl">Obtén el ebook premium, el bonus exclusivo y el acceso inmediato en una sola compra. Sin suscripciones, sin esperas y con una garantía clara para reducir el riesgo.</p>
                <div className="mt-6 flex flex-wrap items-end gap-4">
                  <span className="text-lg text-slate-500 line-through">{siteConfig.oldPrice}</span>
                  <span className="text-5xl font-semibold text-white">{siteConfig.price}</span>
                </div>
                <p className="mt-3 text-sm uppercase tracking-[0.28em] text-accentSoft animate-pulseSoft">Oferta directa por tiempo limitado</p>
              </div>
              <div className="glass-panel rounded-[28px] p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-accentSoft">Esto incluye</p>
                <ul className="mt-5 space-y-4">
                  {offerIncludes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 text-slate-300 sm:text-base">
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-accentSoft" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-2xl border border-accent/30 bg-accent/10 p-4 text-sm leading-7 text-slate-200">{siteConfig.bonus}</p>
                <CTAButton href={siteConfig.checkoutUrl} label="Comprar ahora" eventLabel="offer_section" className="mt-6 w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-width">
          <div className="glass-panel flex flex-col gap-6 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div className="flex max-w-3xl gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-accentSoft">
                <Shield className="h-7 w-7" />
              </div>
              <div>
                <div className="section-label">Garantía sin fricción</div>
                <h2 className="text-2xl font-semibold text-white sm:text-3xl">Si en los primeros {siteConfig.guaranteeDays} días sientes que este material no era lo que esperabas, te devolvemos tu dinero.</h2>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">Queremos que compres con confianza, no con presión. Tu inversión está protegida mientras revisas el contenido y decides si realmente encaja contigo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-width">
          <div className="mb-10 max-w-3xl">
            <div className="section-label">Preguntas frecuentes</div>
            <h2 className="headline-lg">Resolvemos las objeciones antes de que frenen tu decisión.</h2>
          </div>
          <div className="grid gap-4">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container-width">
          <div className="glass-panel overflow-hidden p-8 text-center lg:p-14">
            <div className="mx-auto max-w-4xl">
              <div className="section-label">Último paso</div>
              <h2 className="headline-lg">Deja de postergar la versión de ti que ya pide espacio. Empieza hoy.</h2>
              <p className="body-lg mx-auto mt-6 max-w-2xl">Descarga {siteConfig.shortTitle} ahora y accede a una guía elegante, profunda y directa para transformar tu mentalidad, elevar tu energía y sostener cambios reales.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <CTAButton href={siteConfig.checkoutUrl} label="Comprar ahora" eventLabel="final_cta" />
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">Acceso inmediato · Pago seguro · PDF descargable</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="pb-10 pt-4 text-center text-sm text-slate-500">
        <div className="container-width">
          <p>{siteConfig.ebookTitle} · Landing preparada para checkout externo, analítica y despliegue inmediato.</p>
        </div>
      </footer>

      <MobileStickyCTA href={siteConfig.checkoutUrl} price={siteConfig.price} />
    </main>
  );
}
