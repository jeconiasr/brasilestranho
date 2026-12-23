import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Camera,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  CreditCard,
  Gift,
  GraduationCap,
  Hash,
  Lightbulb,
  Lock,
  Map,
  MapPin,
  Navigation,
  Play,
  QrCode,
  Scale,
  ShieldCheck,
  Sparkles,
  Square,
  Table2,
  Tv,
  X,
} from 'lucide-react';
import { BookMockup } from './components/BookMockup';
import { BrazilMapSvg } from './components/BrazilMapSvg';
import { CtaButton } from './components/CtaButton';
import { SamplePageCard } from './components/SamplePageCard';
import {
  BOOK_SPREADS,
  BONUS_TABLE_PREVIEW,
  CHECKLIST_PREVIEW,
  FAQ_ITEMS,
  PLACE_SAMPLES,
  type BookSpread,
} from './data/brasilEstranho';

const CHECKOUT_URL = 'https://pay.kiwify.com.br/pHIFmL7';

type LegalModal = 'termos' | 'privacidade' | null;

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const [showStickyBar, setShowStickyBar] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [expandedSpread, setExpandedSpread] = useState<BookSpread | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    c2: true,
  });
  const [legalModal, setLegalModal] = useState<LegalModal>(null);
  const [videoNoticeOpen, setVideoNoticeOpen] = useState(false);

  // Show mobile sticky CTA bar only after scrolling past the hero
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  // Track active slide index in horizontal mobile carousel
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const onScroll = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + 16;
      const idx = Math.round(el.scrollLeft / step);
      setActiveSlide(Math.max(0, Math.min(BOOK_SPREADS.length - 1, idx)));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  // Close open modals with Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedSpread(null);
        setLegalModal(null);
        setVideoNoticeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSlide = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(BOOK_SPREADS.length - 1, index));
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft - el.offsetLeft, behavior: 'smooth' });
      setActiveSlide(clamped);
    }
  };

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#25231F] text-[#1E1D1B] pb-[72px] md:pb-0">
      {/* ============================================================
          1. PRIMEIRA DOBRA (HERO)
          ============================================================ */}
      <section
        ref={heroRef}
        className="bg-atlas-dark relative overflow-hidden text-[#F5F0E6] border-b border-[#F5F0E6]/10"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-7 pb-14 md:pt-12 md:pb-20">
          {/* Quiet single-line masthead (no nav menu, no external links) */}
          <div className="flex items-center justify-center md:justify-start mb-7 md:mb-10">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F2C230]">
              Brasil no Mapa
            </span>
            <span className="mx-2.5 text-[#F5F0E6]/35" aria-hidden="true">
              ·
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6]/75">
              Edição Digital em PDF
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            {/* Copy Column */}
            <div className="md:col-span-7 text-center md:text-left order-1">
              <h1
                className="font-display text-[2.45rem] sm:text-[3.35rem] lg:text-[4rem] leading-[0.98] uppercase tracking-[0.015em] text-[#F5F0E6]"
                style={{ textWrap: 'balance' }}
              >
                54 lugares do Brasil que não parecem Brasil.
              </h1>

              <p className="mt-5 font-serif italic text-[1.15rem] sm:text-[1.32rem] leading-[1.5] text-[#F5F0E6]/90 max-w-xl mx-auto md:mx-0">
                Uma cidade americana na Amazônia. Uma ilha onde é proibido desembarcar. Uma igreja que sai da água quando a seca chega. Tudo isso fica no mesmo mapa.
              </p>

              {/* Desktop / Tablet book appears right; on mobile book sits cleanly above CTA */}
              <div className="mt-7 md:hidden">
                <BookMockup eager size="hero" />
              </div>

              <div className="mt-6 md:mt-8 flex flex-col items-center md:items-start gap-3">
                <CtaButton pulse href={CHECKOUT_URL} className="w-full sm:w-auto" />
                <p className="font-sans text-[13px] text-[#F5F0E6]/78 tabular-nums">
                  PDF com acesso imediato <span aria-hidden="true">·</span>{' '}
                  <strong className="text-[#F2C230] font-semibold">R$ 27,99</strong>{' '}
                  <span aria-hidden="true">·</span> Garantia de 7 dias
                </p>
              </div>
            </div>

            {/* Book Mockup Column (Desktop) */}
            <div className="hidden md:flex md:col-span-5 justify-center order-2">
              <BookMockup eager size="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. ABERTURA DO MISTÉRIO
          ============================================================ */}
      <section className="bg-atlas-paper py-14 sm:py-20 px-5 sm:px-8 border-b border-[#25231F]/12">
        <div className="mx-auto max-w-2xl text-center space-y-5">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B71C1C]">
            O mapa que a escola não mostrou
          </p>

          <p className="text-[1.08rem] sm:text-[1.2rem] leading-[1.65] text-[#1E1D1B]">
            No meio do Pará existe uma vila construída por <strong>Henry Ford</strong> com casas de madeira no estilo dos Estados Unidos.
          </p>
          <p className="text-[1.08rem] sm:text-[1.2rem] leading-[1.65] text-[#1E1D1B]">
            A 35 km da costa de São Paulo existe uma ilha controlada pela Marinha onde <strong>desembarcar é proibido</strong>.
          </p>
          <p className="text-[1.08rem] sm:text-[1.2rem] leading-[1.65] text-[#1E1D1B]">
            Em Santa Catarina há um vale com estética tirolesa; no Piauí, milhares de pinturas feitas <strong>há mais de 10 mil anos</strong>.
          </p>

          <p
            className="pt-2 font-serif italic text-[1.45rem] sm:text-[1.8rem] leading-[1.3] text-[#25231F]"
            style={{ textWrap: 'balance' }}
          >
            E você provavelmente nunca ouviu falar da maioria deles.
          </p>
        </div>
      </section>

      {/* ============================================================
          3. DO CANAL PARA O LIVRO
          ============================================================ */}
      <section className="bg-atlas-dark text-[#F5F0E6] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#F5F0E6]/10">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6 space-y-4">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2C230]">
                Do YouTube para o papel
              </p>
              <h2
                className="font-display text-[2rem] sm:text-[2.6rem] leading-[1.02] uppercase text-[#F5F0E6]"
                style={{ textWrap: 'balance' }}
              >
                Por que um vídeo virou um livro de 125 páginas?
              </h2>
              <p className="text-[15.5px] leading-[1.65] text-[#F5F0E6]/85">
                Quem acompanha o canal <strong>Brasil no Mapa (@brasilnomapas)</strong> conhece vídeos como{' '}
                <em>&ldquo;O lugar mais estranho de cada estado brasileiro&rdquo;</em> e{' '}
                <em>&ldquo;Por que quase ninguém mora no litoral do Amapá&rdquo;</em>.
              </p>
              <p className="text-[15.5px] leading-[1.65] text-[#F5F0E6]/85">
                No YouTube, cada lugar cabe em poucos segundos. Aqui, a pesquisa foi ampliada: <strong>2 lugares em cada estado e no DF</strong>, com mapas, números checados e guia prático de como chegar.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-[#F2C230] tabular-nums">
                <span>54 lugares</span>
                <span className="text-[#F5F0E6]/30" aria-hidden="true">·</span>
                <span>27 estados e DF</span>
                <span className="text-[#F5F0E6]/30" aria-hidden="true">·</span>
                <span>5 regiões</span>
              </div>
            </div>

            {/* Embed YouTube placeholder frame */}
            <div className="md:col-span-6">
              <div className="relative overflow-hidden rounded-[6px] border border-[#F5F0E6]/18 bg-[#1A1815] aspect-video shadow-[0_20px_44px_rgba(0,0,0,0.42)]">
                <img
                  src="/src/assets/images/pagina_fordlandia_1797985695229.jpg"
                  alt="Prévia do documentário do canal Brasil no Mapa sobre os lugares mais estranhos do Brasil"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1815]/92 via-[#1A1815]/45 to-[#1A1815]/30" />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center">
                  <button
                    type="button"
                    onClick={() => setVideoNoticeOpen(true)}
                    className="group flex h-16 w-16 items-center justify-center rounded-full bg-[#B71C1C] text-[#F5F0E6] shadow-[0_8px_24px_rgba(0,0,0,0.5)] hover:bg-[#cc2424] hover:scale-105 transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C230] cursor-pointer"
                    aria-label="Assistir apresentação do canal Brasil no Mapa"
                  >
                    <Play className="h-7 w-7 fill-current ml-0.5" />
                  </button>
                  <p className="mt-4 font-serif italic text-[15px] text-[#F5F0E6]">
                    O lugar mais estranho de cada estado brasileiro
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#F5F0E6]/70">
                    Brasil no Mapa · youtube.com/@brasilnomapas
                  </p>
                </div>
              </div>
              {videoNoticeOpen && (
                <div className="mt-3 flex items-start justify-between gap-3 rounded-[4px] border border-[#F2C230]/35 bg-[#2E2B26] px-4 py-3 text-[13px] leading-[1.45] text-[#F5F0E6]/90">
                  <span>
                    No arquivo HTML final pronto para publicação, este bloco contém o marcador{' '}
                    <code className="text-[#F2C230]">[EMBED_VIDEO]</code> para você colar o iframe real do seu vídeo do YouTube.
                  </span>
                  <button
                    type="button"
                    onClick={() => setVideoNoticeOpen(false)}
                    className="shrink-0 text-[#F5F0E6]/65 hover:text-[#F5F0E6] cursor-pointer"
                    aria-label="Fechar aviso"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. O QUE TEM DENTRO (GRADE DE 6 CARTÕES)
          ============================================================ */}
      <section className="bg-atlas-paper py-14 sm:py-20 px-5 sm:px-8 border-b border-[#25231F]/12">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B71C1C]">
              Anatomia de cada capítulo
            </p>
            <h2
              className="mt-2 font-display text-[2rem] sm:text-[2.7rem] leading-[1.02] uppercase text-[#25231F]"
              style={{ textWrap: 'balance' }}
            >
              O que você encontra em cada um dos 54 lugares?
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#555047]">
              Cada destino ocupa <strong>2 páginas coloridas</strong> em formato A4, organizadas de norte a sul em 5 partes por região.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                icon: BookOpen,
                title: 'A história completa',
                text: 'O que torna o lugar fora do comum, contada de forma direta, como em um bom documentário.',
              },
              {
                icon: Hash,
                title: 'Em números',
                text: 'Três dados marcantes e verificados — datas, altitudes, distâncias ou extensões que dão escala ao mistério.',
              },
              {
                icon: Scale,
                title: 'Mito × Verdade',
                text: 'O que a internet exagera e o que as fontes históricas e científicas realmente confirmam.',
              },
              {
                icon: Lightbulb,
                title: 'Você sabia?',
                text: 'Um detalhe curioso ou ligação inesperada que quase ninguém menciona sobre aquele território.',
              },
              {
                icon: Navigation,
                title: 'Como chegar',
                text: 'Cidade de apoio, acesso, melhor época, regras, custos estimados e uma dica prática de viagem.',
              },
              {
                icon: MapPin,
                title: 'Mapa de localização',
                text: 'Onde o lugar fica dentro do estado e do Brasil, feito com base na malha oficial do IBGE.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[4px] border border-[#25231F]/14 bg-[#FAF7F1] p-5 sm:p-6 flex flex-col gap-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#25231F] text-[#F2C230]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-[1.22rem] uppercase tracking-[0.02em] text-[#25231F]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.58] text-[#4E4A42]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <CtaButton href={CHECKOUT_URL} className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* ============================================================
          5. FOLHEIE POR DENTRO (CARROSSEL MOBILE + GRADE DESKTOP)
          ============================================================ */}
      <section className="bg-atlas-dark text-[#F5F0E6] py-14 sm:py-20 border-b border-[#F5F0E6]/10 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2C230]">
                Amostra real da diagramação
              </p>
              <h2
                className="mt-2 font-display text-[2rem] sm:text-[2.7rem] leading-[1.02] uppercase text-[#F5F0E6]"
                style={{ textWrap: 'balance' }}
              >
                Como é o livro por dentro?
              </h2>
              <p className="mt-2 text-[14.5px] text-[#F5F0E6]/78">
                Toque em qualquer página para ampliar e ver os detalhes.
              </p>
            </div>

            {/* Carousel navigation arrows (mobile/tablet focus) */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#F5F0E6]/25 text-[#F5F0E6] hover:bg-[#F5F0E6]/10 disabled:opacity-35 transition-colors cursor-pointer"
                aria-label="Página anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === BOOK_SPREADS.length - 1}
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#F5F0E6]/25 text-[#F5F0E6] hover:bg-[#F5F0E6]/10 disabled:opacity-35 transition-colors cursor-pointer"
                aria-label="Próxima página"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Swipe carousel on mobile/tablet, 3-column gallery on desktop */}
          <div
            ref={carouselRef}
            className="flex lg:grid lg:grid-cols-3 gap-4 lg:gap-7 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2"
          >
            {BOOK_SPREADS.map((spread) => (
              <div
                key={spread.id}
                className="w-[82vw] max-w-[330px] lg:w-auto lg:max-w-none shrink-0 snap-start"
              >
                <SamplePageCard spread={spread} onExpand={setExpandedSpread} />
              </div>
            ))}
          </div>

          {/* Pagination dots for mobile/tablet carousel */}
          <div className="mt-5 flex items-center justify-center gap-2 lg:hidden" role="tablist" aria-label="Páginas de amostra">
            {BOOK_SPREADS.map((spread, idx) => (
              <button
                key={spread.id}
                type="button"
                role="tab"
                aria-selected={activeSlide === idx}
                aria-label={`Ver página ${idx + 1}: ${spread.title}`}
                onClick={() => scrollToSlide(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  activeSlide === idx
                    ? 'w-7 bg-[#F2C230]'
                    : 'w-2.5 bg-[#F5F0E6]/30 hover:bg-[#F5F0E6]/55'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          6. AMOSTRA DE LUGARES (10 CARTÕES + "+ 44 LUGARES")
          ============================================================ */}
      <section className="bg-atlas-paper py-14 sm:py-20 px-5 sm:px-8 border-b border-[#25231F]/12">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B71C1C]">
              Alguns dos 54 capítulos
            </p>
            <h2
              className="mt-2 font-display text-[2rem] sm:text-[2.7rem] leading-[1.02] uppercase text-[#25231F]"
              style={{ textWrap: 'balance' }}
            >
              Quantos destes lugares você já conhece?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PLACE_SAMPLES.map((place) => (
              <article
                key={place.number}
                className="rounded-[4px] border border-[#25231F]/14 bg-[#FAF7F1] p-5 flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#555047] pb-2 border-b border-[#25231F]/10 tabular-nums">
                    <span className="font-bold text-[#B71C1C]">{place.number}</span>
                    <span>
                      {place.state} · {place.region}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[1.28rem] leading-[1.08] uppercase text-[#25231F]">
                    {place.name}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[#4E4A42]">
                    {place.hook}
                  </p>
                </div>
              </article>
            ))}

            {/* Closing index card: + 44 lugares (10 + 44 = 54) */}
            <div className="sm:col-span-2 lg:col-span-2 rounded-[4px] bg-[#25231F] text-[#F5F0E6] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="font-display text-[2.2rem] sm:text-[2.6rem] leading-none text-[#F2C230] tabular-nums">
                  + 44 lugares
                </p>
                <p className="mt-2 font-serif italic text-[1.05rem] text-[#F5F0E6]/88">
                  Incluindo Serra da Capivara (PI), Treze Tílias (SC) e dois destinos em cada um dos 26 estados e no Distrito Federal.
                </p>
              </div>
              <span className="font-sans text-[12px] uppercase tracking-[0.16em] text-[#F5F0E6]/70 shrink-0 tabular-nums">
                Total: 54 lugares
              </span>
            </div>
          </div>

          <div className="mt-10 text-center">
            <CtaButton href={CHECKOUT_URL} className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* ============================================================
          7. PARA QUEM É (4 PERFIS)
          ============================================================ */}
      <section className="bg-atlas-dark text-[#F5F0E6] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#F5F0E6]/10">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2C230]">
              Para quem foi feito
            </p>
            <h2
              className="mt-2 font-display text-[2rem] sm:text-[2.65rem] leading-[1.02] uppercase text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Este livro combina com o seu jeito de descobrir o Brasil?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              {
                icon: Tv,
                title: 'Curioso de documentário',
                text: 'Você maratona vídeos de geografia, história e fronteiras e gosta de entender por que cada lugar é como é.',
              },
              {
                icon: Compass,
                title: 'Viajante que foge do óbvio',
                text: 'Você já cansou das listas repetidas de destinos e prefere conhecer lugares com história real fora do circuito comum.',
              },
              {
                icon: GraduationCap,
                title: 'Estudante ou professor',
                text: 'Ótimo ponto de partida para aulas, pesquisas e repertório de geografia e história regional com fontes citadas.',
              },
              {
                icon: Gift,
                title: 'Quem procura um presente diferente',
                text: 'Um guia colorido em A4 que pode ser lido no tablet ou impresso para dar a alguém que gosta de mapas e curiosidades.',
              },
            ].map((profile) => {
              const Icon = profile.icon;
              return (
                <div
                  key={profile.title}
                  className="rounded-[4px] border border-[#F5F0E6]/14 bg-[#2E2B26] p-6 flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-[#F2C230]/12 text-[#F2C230] border border-[#F2C230]/30">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[1.2rem] uppercase tracking-[0.02em] text-[#F5F0E6]">
                      {profile.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#F5F0E6]/82">
                      {profile.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          8. BÔNUS INCLUÍDOS (PARTE DO PRÓPRIO LIVRO — SEM VALORES FALSOS)
          ============================================================ */}
      <section className="bg-atlas-paper py-14 sm:py-20 px-5 sm:px-8 border-b border-[#25231F]/12">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B71C1C]">
              Dentro das 125 páginas
            </p>
            <h2
              className="mt-2 font-display text-[2rem] sm:text-[2.65rem] leading-[1.02] uppercase text-[#25231F]"
              style={{ textWrap: 'balance' }}
            >
              O que mais vem junto no próprio arquivo?
            </h2>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#555047]">
              Três ferramentas de consulta rápida já incluídas no final do PDF, sem custo adicional.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Bonus 1: Mapa Geral */}
            <div className="rounded-[4px] border border-[#25231F]/14 bg-[#FAF7F1] p-5 flex flex-col">
              <div className="flex items-center gap-2 text-[#B71C1C] mb-2">
                <Map className="h-4.5 w-4.5" aria-hidden="true" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em]">
                  Mapa Geral
                </span>
              </div>
              <h3 className="font-display text-[1.25rem] uppercase text-[#25231F]">
                Os 54 lugares em um só mapa
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4E4A42]">
                Visualize rapidamente o que fica mais perto de você ou monte um roteiro por região.
              </p>
              <div className="mt-4 flex-1 flex items-center justify-center rounded-[3px] border border-[#25231F]/12 bg-[#EFE8DA] p-3">
                <BrazilMapSvg showAllPins className="h-[180px] w-auto" />
              </div>
            </div>

            {/* Bonus 2: Guia Rápido em tabela */}
            <div className="rounded-[4px] border border-[#25231F]/14 bg-[#FAF7F1] p-5 flex flex-col">
              <div className="flex items-center gap-2 text-[#B71C1C] mb-2">
                <Table2 className="h-4.5 w-4.5" aria-hidden="true" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em]">
                  Guia Rápido
                </span>
              </div>
              <h3 className="font-display text-[1.25rem] uppercase text-[#25231F]">
                Tabela de época e acesso
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4E4A42]">
                Melhor época e dificuldade de chegada dos 54 lugares em um único quadro comparativo.
              </p>
              <div className="mt-4 overflow-x-auto rounded-[3px] border border-[#25231F]/14 bg-[#F5F0E6]">
                <table className="w-full text-left text-[12px] border-collapse">
                  <thead>
                    <tr className="bg-[#25231F] text-[#F5F0E6]">
                      <th className="px-2.5 py-2 font-semibold">Lugar</th>
                      <th className="px-2 py-2 font-semibold whitespace-nowrap">Época</th>
                      <th className="px-2 py-2 font-semibold whitespace-nowrap">Acesso</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#25231F]/12 tabular-nums">
                    {BONUS_TABLE_PREVIEW.map((row) => (
                      <tr key={row.lugar}>
                        <td className="px-2.5 py-2 font-medium text-[#1E1D1B]">{row.lugar}</td>
                        <td className="px-2 py-2 text-[#4E4A42] whitespace-nowrap">{row.epoca}</td>
                        <td className="px-2 py-2 text-[#4E4A42] whitespace-nowrap">{row.acesso}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Bonus 3: Interactive Checklist Preview */}
            <div className="rounded-[4px] border border-[#25231F]/14 bg-[#FAF7F1] p-5 flex flex-col">
              <div className="flex items-center gap-2 text-[#B71C1C] mb-2">
                <CheckSquare className="h-4.5 w-4.5" aria-hidden="true" />
                <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em]">
                  Checklist
                </span>
              </div>
              <h3 className="font-display text-[1.25rem] uppercase text-[#25231F]">
                &ldquo;Meu Brasil Estranho&rdquo;
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#4E4A42]">
                Experimente abaixo: no livro, todos os 54 lugares vêm prontos para marcar ou imprimir.
              </p>
              <ul className="mt-4 space-y-2 flex-1">
                {CHECKLIST_PREVIEW.map((item) => {
                  const checked = !!checkedItems[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleChecklist(item.id)}
                        className={`w-full flex items-start gap-2.5 rounded-[3px] border px-3 py-2 text-left text-[12.5px] leading-[1.35] transition-colors cursor-pointer ${
                          checked
                            ? 'border-[#25231F]/30 bg-[#EFE8DA] text-[#25231F]'
                            : 'border-[#25231F]/12 bg-[#F5F0E6] text-[#4E4A42] hover:border-[#25231F]/28'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="h-4 w-4 shrink-0 text-[#B71C1C] mt-0.5" aria-hidden="true" />
                        ) : (
                          <Square className="h-4 w-4 shrink-0 text-[#555047] mt-0.5" aria-hidden="true" />
                        )}
                        <span className={checked ? 'line-through opacity-80' : ''}>
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-[11.5px] font-medium text-[#555047] tabular-nums">
                Prévia interativa: {checkedCount} de 5 marcados aqui (54 no livro completo)
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <CtaButton href={CHECKOUT_URL} className="w-full sm:w-auto" />
          </div>
        </div>
      </section>

      {/* ============================================================
          9. POR QUE CONFIAR
          ============================================================ */}
      <section className="bg-atlas-dark text-[#F5F0E6] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#F5F0E6]/10">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2C230]">
                Rigor editorial
              </p>
              <h2
                className="mt-2 font-display text-[2rem] sm:text-[2.6rem] leading-[1.02] uppercase text-[#F5F0E6]"
                style={{ textWrap: 'balance' }}
              >
                Por que você pode confiar no que está escrito aqui?
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-[4px] bg-[#B71C1C] px-4 py-2.5 text-[#F5F0E6]">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              <span className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.12em]">
                Informações conferidas em dez. 2026
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: BookOpen,
                title: 'Fontes oficiais',
                text: 'Dados conferidos em IBGE, ICMBio, Iphan, Unesco e publicações de universidades brasileiras.',
              },
              {
                icon: Sparkles,
                title: 'Lendas separadas',
                text: 'Quando existe folclore ou relato popular, o texto deixa claro o que é lenda e o que é registro histórico.',
              },
              {
                icon: Map,
                title: 'Mapas do IBGE',
                text: 'Os mapas de localização foram elaborados usando a malha territorial oficial do IBGE.',
              },
              {
                icon: Camera,
                title: 'Fotos reais com crédito',
                text: 'Cada capítulo traz fotografia real do local com identificação do autor e da fonte.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[4px] border border-[#F5F0E6]/14 bg-[#2E2B26] p-5 space-y-2.5"
                >
                  <Icon className="h-5 w-5 text-[#F2C230]" aria-hidden="true" />
                  <h3 className="font-display text-[1.15rem] uppercase tracking-[0.02em] text-[#F5F0E6]">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.58] text-[#F5F0E6]/80">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          10. OFERTA + 11. GARANTIA
          ============================================================ */}
      <section
        id="oferta"
        className="bg-atlas-paper py-14 sm:py-22 px-5 sm:px-8 border-b border-[#25231F]/12 scroll-mt-6"
      >
        <div className="mx-auto max-w-xl">
          <div className="rounded-[6px] border-2 border-[#25231F] bg-[#FAF7F1] p-6 sm:p-9 shadow-[0_24px_56px_rgba(37,35,31,0.12)]">
            <div className="text-center border-b border-[#25231F]/15 pb-6">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#B71C1C]">
                Acesso imediato · Pagamento único
              </p>
              <h2 className="mt-2 font-display text-[2rem] sm:text-[2.45rem] leading-[1] uppercase text-[#25231F]">
                Brasil Estranho
              </h2>
              <p className="mt-1.5 font-serif italic text-[1rem] text-[#555047]">
                PDF colorido A4 · 125 páginas · 54 lugares
              </p>

              <div className="mt-5 flex items-baseline justify-center gap-1.5 text-[#25231F] tabular-nums">
                <span className="font-display text-[1.6rem] text-[#555047]">R$</span>
                <span className="font-display text-[3.8rem] sm:text-[4.4rem] leading-none">
                  27,99
                </span>
              </div>
              <p className="mt-1.5 text-[14px] text-[#555047]">
                à vista no <strong>Pix</strong> ou parcelado no <strong>cartão</strong>
              </p>
            </div>

            <ul className="my-6 space-y-3 text-[15px] leading-[1.45] text-[#1E1D1B]">
              {[
                'E-book completo em PDF colorido (125 páginas, tamanho A4)',
                '54 lugares — 2 em cada estado e no Distrito Federal',
                'História, mapas IBGE, Em números, Mito × Verdade e Como chegar',
                'Mapa geral com os 54 lugares reunidos em uma página',
                'Guia Rápido em tabela (melhor época e dificuldade de acesso)',
                'Checklist “Meu Brasil Estranho” pronto para marcar ou imprimir',
                'Envio imediato por e-mail logo após a confirmação',
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-[#25231F] text-[#F2C230]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <CtaButton
              pulse
              fullWidth
              href={CHECKOUT_URL}
            />

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-[#555047]">
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="h-4 w-4 text-[#25231F]" aria-hidden="true" />
                Pix
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-[#25231F]" aria-hidden="true" />
                Cartão
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#25231F]" aria-hidden="true" />
                Compra segura
              </span>
            </div>
          </div>

          {/* 11. GARANTIA INCONDICIONAL DE 7 DIAS */}
          <div className="mt-6 rounded-[6px] border border-[#25231F]/16 bg-[#EFE8DA] p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border-2 border-[#B71C1C] bg-[#FAF7F1] text-[#B71C1C]">
              <span className="font-display text-[1.5rem] leading-none tabular-nums">7</span>
              <span className="font-sans text-[9px] font-bold uppercase tracking-[0.14em] leading-tight">
                dias
              </span>
            </div>
            <div>
              <h3 className="font-display text-[1.25rem] uppercase text-[#25231F]">
                Garantia incondicional de 7 dias
              </h3>
              <p className="mt-1 text-[14.5px] leading-[1.58] text-[#4E4A42]">
                Leia, folheie, use. Se não gostar, devolvemos <strong>100% do valor em até 7 dias</strong>, sem perguntas — direito previsto no Código de Defesa do Consumidor para compras on-line.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          12. PERGUNTAS FREQUENTES (ACORDEÃO)
          ============================================================ */}
      <section className="bg-atlas-dark text-[#F5F0E6] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#F5F0E6]/10">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2C230]">
              Dúvidas frequentes
            </p>
            <h2
              className="mt-2 font-display text-[2rem] sm:text-[2.6rem] leading-[1.02] uppercase text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Ainda ficou alguma dúvida?
            </h2>
          </div>

          <div className="divide-y divide-[#F5F0E6]/14 border-y border-[#F5F0E6]/14">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] sm:text-[17px] font-semibold text-[#F5F0E6] hover:text-[#F2C230] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F2C230] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-6 text-[15px] leading-[1.65] text-[#F5F0E6]/82">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          13. CHAMADA FINAL
          ============================================================ */}
      <section className="bg-atlas-paper py-16 sm:py-22 px-5 sm:px-8">
        <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/2 flex justify-center">
            <BookMockup size="final" />
          </div>
          <div className="md:w-1/2 text-center md:text-left space-y-5">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B71C1C]">
              54 lugares · 125 páginas · R$ 27,99
            </p>
            <h2
              className="font-display text-[2.25rem] sm:text-[2.95rem] leading-[0.98] uppercase text-[#25231F]"
              style={{ textWrap: 'balance' }}
            >
              Existe um Brasil que não aparece no cartão-postal.
            </h2>
            <p className="font-serif italic text-[1.12rem] leading-[1.55] text-[#4E4A42]">
              Abra o mapa, escolha o próximo lugar fora do roteiro e leia no celular, no tablet ou no papel.
            </p>
            <div className="pt-2">
              <CtaButton
                pulse
                href={CHECKOUT_URL}
                className="w-full sm:w-auto"
              />
            </div>
            <p className="text-[13px] text-[#555047]">
              Acesso imediato no e-mail · Garantia de 7 dias
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          14. RODAPÉ
          ============================================================ */}
      <footer className="bg-[#1C1A17] text-[#F5F0E6]/75 py-10 px-5 sm:px-8 border-t border-[#F5F0E6]/10">
        <div className="mx-auto max-w-5xl text-center space-y-4">
          <p className="font-sans text-[13.5px] font-medium text-[#F5F0E6]">
            Brasil no Mapa <span className="mx-2 text-[#F5F0E6]/35" aria-hidden="true">·</span> youtube.com/@brasilnomapas
          </p>

          <div className="flex items-center justify-center gap-6 text-[13px]">
            <button
              type="button"
              onClick={() => setLegalModal('termos')}
              className="underline underline-offset-4 hover:text-[#F2C230] transition-colors cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacidade')}
              className="underline underline-offset-4 hover:text-[#F2C230] transition-colors cursor-pointer"
            >
              Política de Privacidade
            </button>
          </div>

          <p className="max-w-xl mx-auto text-[12px] leading-[1.6] text-[#F5F0E6]/58">
            Este produto não garante nenhum resultado. As informações de visitação podem mudar; confirme antes de viajar.
          </p>
        </div>
      </footer>

      {/* ============================================================
          15. BARRA FIXA MOBILE (APARECE APÓS ROLAR ALÉM DO HERO)
          ============================================================ */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 md:hidden bg-[#1C1A17]/96 backdrop-blur-sm border-t border-[#F5F0E6]/15 px-4 py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.42)] transition-transform duration-200 ${
          showStickyBar ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-display text-[1.15rem] leading-none text-[#F2C230] tabular-nums">
              R$ 27,99
            </p>
            <p className="text-[11px] text-[#F5F0E6]/75 truncate">
              PDF · Garantia 7 dias
            </p>
          </div>
          <a
            href={CHECKOUT_URL}
            className="inline-flex items-center justify-center rounded-[4px] bg-[#F2C230] px-5 min-h-[44px] font-display text-[1rem] uppercase tracking-[0.04em] text-[#25231F] whitespace-nowrap shrink-0"
          >
            R$ 27,99 · QUERO O MEU
          </a>
        </div>
      </div>

      {/* ============================================================
          MODAL: ZOOM DE PÁGINA DE AMOSTRA
          ============================================================ */}
      {expandedSpread && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada de ${expandedSpread.title}`}
          onClick={() => setExpandedSpread(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[6px] bg-[#FAF7F1] text-[#1E1D1B] p-5 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setExpandedSpread(null)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#25231F]/20 bg-[#F5F0E6] text-[#25231F] hover:bg-[#EFE8DA] cursor-pointer"
              aria-label="Fechar ampliação"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#B71C1C]">
              {expandedSpread.number} · {expandedSpread.region} · {expandedSpread.pageLabel}
            </p>
            <h3 className="mt-1 font-display text-[1.9rem] sm:text-[2.2rem] uppercase leading-[1.02] text-[#25231F] pr-10">
              {expandedSpread.title}
            </h3>
            <p className="mt-1 font-serif italic text-[1rem] text-[#555047]">
              {expandedSpread.subtitle}
            </p>

            {expandedSpread.isAtlasBonus ? (
              <div className="mt-5 rounded-[4px] border border-[#25231F]/15 bg-[#EFE8DA] p-5 flex items-center justify-center">
                <BrazilMapSvg showAllPins className="h-[260px] w-auto" />
              </div>
            ) : (
              expandedSpread.image && (
                <div className="relative mt-5 overflow-hidden rounded-[4px] border border-[#25231F]/15 aspect-[16/10] bg-[#1D1B18]">
                  <img
                    src={expandedSpread.image}
                    alt={expandedSpread.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 vignette" aria-hidden="true" />
                </div>
              )
            )}

            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-[#25231F]/16 py-4">
              {expandedSpread.stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-[1.25rem] sm:text-[1.4rem] text-[#25231F] tabular-nums leading-none">
                    {s.value}
                  </div>
                  <div className="text-[12px] text-[#555047] mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] leading-[1.55]">
              <div className="rounded-[4px] border border-[#B71C1C]/25 bg-[#B71C1C]/6 p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#B71C1C] mb-1">
                  Mito
                </span>
                {expandedSpread.myth}
              </div>
              <div className="rounded-[4px] border border-[#25231F]/18 bg-[#EFE8DA] p-3.5">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#25231F] mb-1">
                  Verdade
                </span>
                {expandedSpread.truth}
              </div>
            </div>

            <div className="mt-4 rounded-[4px] border border-[#25231F]/14 bg-[#F5F0E6] p-3.5 text-[14px] leading-[1.55]">
              <span className="font-bold text-[#25231F]">Como chegar: </span>
              {expandedSpread.tip}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================
          MODAL: TERMOS / PRIVACIDADE
          ============================================================ */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-md rounded-[6px] bg-[#FAF7F1] text-[#1E1D1B] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-[4px] text-[#555047] hover:bg-[#EFE8DA] cursor-pointer"
              aria-label="Fechar janela"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {legalModal === 'termos' && (
              <>
                <h3 className="font-display text-[1.55rem] uppercase text-[#25231F] pr-8">
                  Termos de Uso
                </h3>
                <div className="mt-3 space-y-3 text-[14px] leading-[1.6] text-[#4E4A42]">
                  <p>
                    O e-book <strong>Brasil Estranho</strong> é um produto digital de uso pessoal e intransferível, protegido por direitos autorais do canal Brasil no Mapa.
                  </p>
                  <p>
                    É permitida a impressão para leitura pessoal ou uso didático citado. Não é permitida a revenda ou redistribuição pública do arquivo PDF.
                  </p>
                  <p>
                    As informações de visitação foram conferidas em dezembro de 2026 e podem sofrer alterações pelos órgãos locais sem aviso prévio.
                  </p>
                </div>
              </>
            )}

            {legalModal === 'privacidade' && (
              <>
                <h3 className="font-display text-[1.55rem] uppercase text-[#25231F] pr-8">
                  Política de Privacidade
                </h3>
                <div className="mt-3 space-y-3 text-[14px] leading-[1.6] text-[#4E4A42]">
                  <p>
                    Os dados de compra são processados exclusivamente pela plataforma de pagamento selecionada no checkout, em ambiente criptografado.
                  </p>
                  <p>
                    Seu e-mail é utilizado apenas para entregar o arquivo PDF, prestar suporte e atender eventuais solicitações de reembolso dentro do prazo de 7 dias.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
