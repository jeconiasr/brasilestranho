import { useState } from 'react';
import { Compass } from 'lucide-react';

interface BookMockupProps {
  /** Use eager loading for above-the-fold hero cover */
  eager?: boolean;
  size?: 'hero' | 'final';
}

const COVER_IMAGE = '/src/assets/images/capa_brasil_estranho_1797985694624.jpg';

export function BookMockup({ eager = false, size = 'hero' }: BookMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const widthClasses =
    size === 'hero'
      ? 'w-[248px] sm:w-[292px] md:w-[318px]'
      : 'w-[210px] sm:w-[248px]';

  return (
    <div className="book-stage flex justify-center select-none py-4">
      <div
        className={`book-3d ${widthClasses} aspect-[3/4.2] rounded-r-[6px] rounded-l-[2px] shadow-[0_32px_64px_rgba(0,0,0,0.55),0_8px_20px_rgba(0,0,0,0.4)]`}
      >
        <div className="book-spine" aria-hidden="true" />
        <div className="book-pages-edge" aria-hidden="true" />

        {/* Front hardcover jacket */}
        <div className="relative h-full w-full overflow-hidden rounded-r-[6px] rounded-l-[2px] border border-[#F5F0E6]/15 bg-[#1D1B18] flex flex-col justify-between p-5 sm:p-6">
          {/* Subtle fine atlas frame */}
          <div
            className="pointer-events-none absolute inset-2.5 border border-[#F2C230]/28 rounded-[2px]"
            aria-hidden="true"
          />

          {/* Top author / edition line */}
          <div className="relative z-10 flex items-center justify-between border-b border-[#F5F0E6]/15 pb-2.5">
            <span className="font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F2C230]">
              Brasil no Mapa
            </span>
            <span className="font-sans text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#F5F0E6]/70 tabular-nums">
              125 págs.
            </span>
          </div>

          {/* Center headline */}
          <div className="relative z-10 pt-3 text-center">
            <p className="font-serif italic text-[11px] sm:text-xs text-[#F5F0E6]/80 mb-1">
              Guia ilustrado de geografia &amp; curiosidades
            </p>
            <h2
              className="font-display text-[2.35rem] sm:text-[2.75rem] leading-[0.94] tracking-[0.02em] text-[#F5F0E6] uppercase"
              style={{ textWrap: 'balance' }}
            >
              Brasil
              <span className="block text-[#F2C230]">Estranho</span>
            </h2>
          </div>

          {/* Inset landscape plate — crops cleanly onto the Monte Roraima cliffs */}
          <div className="relative z-10 my-3 overflow-hidden border border-[#F5F0E6]/25 bg-[#141311] aspect-[16/10.5]">
            {!imgFailed ? (
              <img
                src={COVER_IMAGE}
                alt="Capa do livro Brasil Estranho mostrando o Monte Roraima acima das nuvens"
                loading={eager ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center scale-[1.06]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#2C2923] to-[#1A1815] text-[#F2C230]/80">
                <Compass className="h-8 w-8 mb-1" />
                <span className="font-sans text-[10px] uppercase tracking-widest text-[#F5F0E6]/70">
                  Monte Roraima · RR
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 vignette" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-1.5 right-2 font-sans text-[8px] uppercase tracking-[0.18em] text-[#F5F0E6]/80">
              5°12′N · 60°44′W
            </div>
          </div>

          {/* Bottom subtitle + red seal */}
          <div className="relative z-10 text-center space-y-2.5 pb-1">
            <p className="font-sans text-[10px] sm:text-[11px] leading-[1.35] text-[#F5F0E6]/88 px-1">
              54 lugares do Brasil que não parecem Brasil — e como chegar em cada um
            </p>
            <div className="flex items-center justify-center gap-2 border-t border-[#F5F0E6]/15 pt-2.5">
              <span className="inline-block bg-[#B71C1C] px-2 py-0.5 font-sans text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5F0E6]">
                26 Estados + DF
              </span>
              <span className="font-sans text-[8px] sm:text-[9px] uppercase tracking-[0.14em] text-[#F5F0E6]/65">
                PDF Colorido A4
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
