import { useState } from 'react';
import {
  Check,
  Compass,
  Expand,
  GraduationCap,
  HeartHandshake,
  Instagram,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FloatingControls } from './components/FloatingControls';
import { Lightbox, type LightboxImage } from './components/Lightbox';
import { SafeImage } from './components/SafeImage';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  ABOUT_BULLETS,
  CONSULTATION_STEPS,
  EXPERT_IMAGES,
  EXPERT_PROFILE,
  RESULTS_GALLERY,
  TRUST_POINTS,
  getWhatsAppLink,
  type TrustPoint,
} from './data/expertData';

function TrustIcon({ icon }: { icon: TrustPoint['icon'] }) {
  const props = { className: 'h-5 w-5 text-[#9C4A2F]', strokeWidth: 1.75 };
  switch (icon) {
    case 'graduation':
      return <GraduationCap {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'heart':
      return <HeartHandshake {...props} />;
    case 'compass':
      return <Compass {...props} />;
  }
}

function WhatsAppCTA({
  label = 'Agendar primeira consulta gratuita',
  microcopy = 'Resposta rápida • Sem compromisso',
  align = 'left',
}: {
  label?: string;
  microcopy?: string;
  align?: 'left' | 'center';
}) {
  const alignClasses =
    align === 'center'
      ? 'items-stretch sm:items-center sm:text-center'
      : 'items-stretch sm:items-start';

  return (
    <div className={`flex w-full sm:w-auto flex-col ${alignClasses}`}>
      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full sm:w-auto min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#168A41] px-5 sm:px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white text-center leading-snug shadow-md shadow-[#168A41]/20 transition-all duration-150 hover:bg-[#137638] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      >
        <WhatsAppIcon className="h-5 w-5 text-white shrink-0" />
        <span>{label}</span>
      </a>
      {microcopy && (
        <p className="mt-2.5 text-xs font-medium tracking-wide text-[#2B2320]/65">
          {microcopy}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImage[];
    index: number;
  } | null>(null);

  const openResultsLightbox = (index: number) => {
    setLightboxState({
      images: RESULTS_GALLERY.map((item) => ({
        url: item.url,
        alt: item.alt,
        caption: item.caption,
      })),
      index,
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#2B2320]">
      <FloatingControls />

      <main>
        {/* 1. HERO (Primeira dobra) */}
        <section className="bg-white px-5 pt-5 pb-14 sm:px-8 sm:pt-9 sm:pb-20 lg:pt-10 lg:pb-16">
          <div className="mx-auto max-w-6xl">
            {/* Nome do expert no topo do site (fora da foto, com espaço livre para o ícone de menu à direita) */}
            <div className="mb-6 pb-4 pr-14 border-b border-[#EFE8DF] flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#2B2320]">
                {EXPERT_PROFILE.name}
              </p>
              <p className="text-xs sm:text-sm text-[#2B2320]/68">
                {EXPERT_PROFILE.title} · {EXPERT_PROFILE.cro} · {EXPERT_PROFILE.city}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
              {/* Foto limpa do expert (sem texto sobreposto) */}
              <div className="lg:col-span-5 lg:order-2">
                <div className="overflow-hidden rounded-2xl bg-[#FAF7F3] border border-[#EAE1D6] aspect-[4/4.5] sm:aspect-[4/4] lg:aspect-auto lg:h-full lg:min-h-[520px]">
                  <SafeImage
                    src={EXPERT_IMAGES.hero}
                    alt="Dra. Isabella Girardelli, dentista formada pela USP especialista em facetas em resina natural"
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-7 lg:order-1 lg:pr-4">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#9C4A2F]">
                  Facetas em resina natural
                </p>

                <h1 className="mt-2.5 font-display text-[2.2rem] leading-[1.08] font-semibold tracking-[-0.015em] text-[#2B2320] sm:text-5xl lg:text-[3.5rem]">
                  Eu devolvo a naturalidade do seu sorriso com facetas em resina, sem exageros.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#2B2320]/80 sm:text-lg">
                  Sou Isabella Girardelli, dentista formada pela USP com atuação em Odontologia
                  Restauradora e Estética. Na sua primeira consulta gratuita, avalio seu sorriso
                  pessoalmente e explico com clareza o que realmente valoriza o seu rosto.
                </p>

                <div className="mt-7 sm:mt-8">
                  <WhatsAppCTA />
                </div>

                <div className="mt-8 pt-6 border-t border-[#EFE8DF] grid grid-cols-2 gap-4 max-w-lg text-xs sm:text-sm text-[#2B2320]/75">
                  <div>
                    <p className="font-semibold text-[#2B2320]">Formação USP</p>
                    <p className="mt-0.5">Odontologia Restauradora e Estética</p>
                  </div>
                  <div>
                    <p className="font-semibold text-[#2B2320]">Atendimento pessoal</p>
                    <p className="mt-0.5">
                      {EXPERT_PROFILE.city} · {EXPERT_PROFILE.cro}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BLOCO "QUEM SOU EU" (Autoridade pessoal) */}
        <section
          id="quem-sou-eu"
          className="bg-[#FAF7F3] border-y border-[#EFE8DF] px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-stretch">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl bg-white border border-[#EAE1D6] aspect-[4/4.5] lg:aspect-auto lg:h-full lg:min-h-[460px]">
                  <SafeImage
                    src={EXPERT_IMAGES.authority}
                    alt="Dra. Isabella Girardelli no consultório em Campinas/SP"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C4A2F]">
                  Quem sou eu
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2B2320] sm:text-4xl">
                  Prazer, eu sou a Isabella. Cada sorriso que eu faço começa pela escuta.
                </h2>

                <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#2B2320]/82 max-w-2xl">
                  <p>
                    Me formei pela USP porque sempre quis trabalhar com odontologia de verdade:
                    técnica precisa, respeito ao dente natural e zero sorriso padronizado em série.
                  </p>
                  <p>
                    Quando você agenda comigo em Campinas, não passa por vendedores ou avaliações
                    apressadas. Eu mesma olho cada detalhe do seu sorriso, ouço o que você quer
                    mudar e esculpo suas facetas em resina dente a dente, com calma.
                  </p>
                </div>

                <ul className="mt-7 space-y-3.5 max-w-2xl">
                  {ABOUT_BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-[15px] text-[#2B2320]/88">
                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#9C4A2F]/10 text-[#9C4A2F]"
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BLOCO "RESULTADOS REAIS" (Prova visual única e completa) */}
        <section id="resultados" className="bg-white px-5 py-16 sm:px-8 sm:py-22">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C4A2F]">
                  Resultados reais
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2B2320] sm:text-4xl">
                  Antes e depois pensados para parecerem dentes naturais
                </h2>
                <p className="mt-3 text-[15px] sm:text-base text-[#2B2320]/75 leading-relaxed">
                  Veja casos reais tratados por mim em resina composta. Toque em qualquer foto para
                  ampliar e observar textura, cor e acabamento.
                </p>
              </div>

              <a
                href={EXPERT_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#9C4A2F] hover:underline whitespace-nowrap self-start sm:self-auto"
              >
                <Instagram className="h-4 w-4" />
                <span>Ver mais no {EXPERT_PROFILE.instagramHandle}</span>
              </a>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-5">
              {RESULTS_GALLERY.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openResultsLightbox(idx)}
                  aria-label={`Ampliar resultado ${idx + 1}: ${item.caption}`}
                  className="group relative overflow-hidden rounded-xl bg-[#FAF7F3] border border-[#EAE1D6] aspect-square text-left transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9C4A2F]"
                >
                  <SafeImage
                    src={item.url}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B2320]/45 via-transparent to-transparent opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                  />
                  <span
                    className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#2B2320] shadow-sm backdrop-blur-sm transition-transform duration-150 group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-5 text-xs text-[#2B2320]/60">
              Resultados podem variar de pessoa para pessoa.
            </p>
          </div>
        </section>

        {/* 4. BLOCO "POR QUE CONFIAR EM MIM?" */}
        <section
          id="diferenciais"
          className="bg-[#FAF7F3] border-y border-[#EFE8DF] px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C4A2F]">
                Por que confiar em mim?
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2B2320] sm:text-4xl">
                Segurança técnica e cuidado artesanal em cada etapa
              </h2>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {TRUST_POINTS.map((point) => (
                <article
                  key={point.id}
                  className="rounded-2xl bg-white border border-[#EAE1D6] p-6 transition-colors duration-150 hover:border-[#C8B29A]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF7F3] border border-[#EFE8DF]">
                    <TrustIcon icon={point.icon} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#2B2320]">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#2B2320]/78">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA INTERMEDIÁRIO (Quebra de objeção) */}
        <section className="bg-[#F5EFE8] border-b border-[#EAE1D6] px-5 py-14 sm:px-8 sm:py-18">
          <div className="mx-auto max-w-5xl rounded-3xl bg-white border border-[#EAE1D6] p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C4A2F]">
                Sem pressão, com clareza
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2B2320] sm:text-4xl">
                Não tem certeza se facetas em resina são a melhor opção para você?
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#2B2320]/78">
                A primeira consulta serve exatamente para isso: conversar comigo, tirar suas dúvidas
                e entender o que realmente funciona para o seu sorriso — sem compromisso nenhum.
              </p>
            </div>

            <div className="mt-7 lg:mt-0 lg:shrink-0">
              <WhatsAppCTA />
            </div>
          </div>
        </section>

        {/* 6. BLOCO "COMO FUNCIONA A PRIMEIRA CONSULTA" */}
        <section id="como-funciona" className="bg-white px-5 py-16 sm:px-8 sm:py-22">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C4A2F]">
                Como funciona
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#2B2320] sm:text-4xl">
                Sua primeira consulta gratuita em 3 passos simples
              </h2>
              <p className="mt-3 text-[15px] sm:text-base text-[#2B2320]/75 leading-relaxed">
                Atendimento simples e humano desde a primeira mensagem, gratuito e sem compromisso.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {CONSULTATION_STEPS.map((step) => (
                <div key={step.number} className="border-t border-[#E5DDD2] pt-5">
                  <span className="font-display text-3xl font-semibold text-[#9C4A2F] tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#2B2320]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#2B2320]/78">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 rounded-2xl bg-[#FAF7F3] border border-[#EAE1D6] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-sm sm:text-[15px] font-medium text-[#2B2320]">
                Primeira consulta 100% gratuita e sem compromisso em {EXPERT_PROFILE.city}.
              </p>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#137A3A] hover:underline self-start sm:self-auto shrink-0"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#168A41]" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* 7. CTA FINAL (Decisão) */}
        <section className="bg-[#FAF7F3] border-t border-[#EFE8DF] px-5 py-16 sm:px-8 sm:py-22">
          <div className="mx-auto max-w-4xl rounded-3xl bg-white border border-[#EAE1D6] px-6 py-10 sm:px-12 sm:py-14 text-left sm:text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9C4A2F]">
              Agende sua avaliação
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#2B2320] sm:text-5xl">
              Pronta para conquistar um sorriso natural e seguro?
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#2B2320]/78 max-w-xl sm:mx-auto">
              Garanta sua primeira consulta gratuita comigo em Campinas/SP. Converse direto no
              meu WhatsApp e tire todas as dúvidas sem compromisso.
            </p>

            <div className="mt-8 flex justify-start sm:justify-center">
              <WhatsAppCTA align="center" />
            </div>
          </div>
        </section>
      </main>

      {/* 8. RODAPÉ SIMPLES */}
      <footer className="bg-white text-[#2B2320] border-t border-[#EAE1D6] px-5 pt-10 pb-24 sm:px-8 sm:pb-12">
        <div className="mx-auto max-w-6xl flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-2xl font-semibold text-[#2B2320]">
              {EXPERT_PROFILE.name}
            </p>
            <p className="mt-1 text-sm text-[#2B2320]/75">
              {EXPERT_PROFILE.title} · Odontologia Restauradora e Estética · {EXPERT_PROFILE.cro}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#2B2320]/65">
              <MapPin className="h-3.5 w-3.5 text-[#9C4A2F]" />
              <span>{EXPERT_PROFILE.city}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={EXPERT_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-[#2B2320] hover:text-[#9C4A2F] transition-colors"
            >
              <Instagram className="h-4 w-4" />
              <span>Instagram</span>
            </a>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-[#2B2320] hover:text-[#168A41] transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mx-auto max-w-6xl mt-8 pt-6 border-t border-[#EFE8DF] text-xs text-[#2B2320]/55">
          © {EXPERT_PROFILE.name}
        </div>
      </footer>

      <Lightbox
        images={lightboxState?.images ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </div>
  );
}
