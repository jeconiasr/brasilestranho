import { useState } from 'react';
import { Compass, ZoomIn } from 'lucide-react';
import type { BookSpread } from '../data/brasilEstranho';
import { BrazilMapSvg } from './BrazilMapSvg';

interface SamplePageCardProps {
  spread: BookSpread;
  onExpand: (spread: BookSpread) => void;
}

export function SamplePageCard({ spread, onExpand }: SamplePageCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <figure className="flex flex-col h-full">
      <button
        type="button"
        onClick={() => onExpand(spread)}
        className="group relative flex flex-col w-full aspect-[4/4.8] rounded-[4px] bg-[#FAF7F1] text-[#1E1D1B] border border-[#25231F]/12 p-3.5 sm:p-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.32)] hover:-translate-y-1 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C230] cursor-pointer overflow-hidden"
        aria-label={`Ampliar página de amostra: ${spread.title}`}
      >
        {/* Top running header */}
        <div className="flex items-center justify-between border-b border-[#25231F]/20 pb-2 mb-2.5 text-[9px] uppercase tracking-[0.16em] text-[#555047]">
          <span className="font-semibold text-[#B71C1C]">
            {spread.number} · {spread.region}
          </span>
          <span className="tabular-nums">{spread.pageLabel}</span>
        </div>

        {/* Page title */}
        <div className="mb-2.5">
          <h3 className="font-display text-[1.2rem] sm:text-[1.3rem] leading-[1.02] uppercase text-[#25231F]">
            {spread.title}
          </h3>
          <p className="font-serif italic text-[10.5px] leading-[1.3] text-[#555047] mt-1 line-clamp-2">
            {spread.subtitle}
          </p>
        </div>

        {/* Main visual plate */}
        {spread.isAtlasBonus ? (
          <div className="relative flex-1 min-h-[118px] rounded-[2px] border border-[#25231F]/15 bg-[#EFE8DA] flex items-center justify-center p-2 mb-2.5">
            <BrazilMapSvg showAllPins className="h-full max-h-[155px] w-auto" />
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.14em] text-[#25231F]/70 border-t border-[#25231F]/15 pt-1">
              <span>Malha IBGE</span>
              <span className="tabular-nums">54 locais</span>
            </div>
          </div>
        ) : (
          <div className="relative flex-1 min-h-[118px] rounded-[2px] overflow-hidden border border-[#25231F]/15 bg-[#1D1B18] mb-2.5">
            {!imgFailed && spread.image ? (
              <img
                src={spread.image}
                alt={spread.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center text-[#F2C230]/80">
                <Compass className="h-6 w-6 mb-1" />
                <span className="text-[9px] uppercase tracking-widest text-[#F5F0E6]/80">
                  {spread.title} · {spread.state}
                </span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 vignette" aria-hidden="true" />
            {/* Mini IBGE-style locator inset */}
            <div className="absolute bottom-1.5 right-1.5 w-11 h-11 rounded-[2px] bg-[#FAF7F1]/92 border border-[#25231F]/25 p-1 shadow-sm">
              <BrazilMapSvg focusPin={spread.pin} className="w-full h-full" />
            </div>
          </div>
        )}

        {/* Em números strip */}
        <div className="grid grid-cols-3 gap-1.5 border-y border-[#25231F]/18 py-2 mb-2">
          {spread.stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <div className="font-display text-[0.82rem] sm:text-[0.9rem] leading-none text-[#25231F] tabular-nums truncate">
                {stat.value}
              </div>
              <div className="text-[7.5px] leading-[1.15] text-[#555047] mt-0.5 truncate">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mito x Verdade compact line */}
        <div className="text-[9px] leading-[1.3] text-[#25231F]/88 space-y-0.5">
          <p className="truncate">
            <span className="font-bold text-[#B71C1C]">MITO:</span> {spread.myth}
          </p>
          <p className="truncate">
            <span className="font-bold text-[#25231F]">COMO IR:</span> {spread.tip}
          </p>
        </div>

        {/* Subtle zoom affordance on hover */}
        <div
          className="absolute top-2.5 right-2.5 flex items-center justify-center w-6 h-6 rounded-[3px] bg-[#25231F]/80 text-[#F5F0E6] opacity-0 group-hover:opacity-100 transition-opacity"
          aria-hidden="true"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </div>
      </button>

      <figcaption className="mt-2.5 text-[13px] leading-[1.45] text-[#F5F0E6]/82">
        {spread.caption}
      </figcaption>
    </figure>
  );
}
