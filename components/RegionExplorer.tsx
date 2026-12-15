'use client';
import { useRef, useState } from 'react';
import RegionMap from '@/components/RegionMap';
import type { Region, Shrine } from '@/types/regions';
import '@/styles/Regions.css';

// Listes de cartes : 1 colonne sur mobile, 2 à partir de 768 px.
// Texte de la page plus grand à partir de 1280 px (classes xl:text-…), sauf les titres.
const HEADING = 'regions__heading text-[12px] xl:text-[14px]';
const EMPTY = 'regions__empty xl:text-[18px]';
const CARDS = 'regions__cards text-[14px] xl:text-[16px] grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3';

function ShrineList({ title, shrines, dlc }: { title: string; shrines: Shrine[]; dlc?: boolean }) {
  return (
    <>
      <h3 className={dlc ? `${HEADING} regions__heading--dlc` : HEADING}>{title}</h3>
      {shrines.length === 0 ? (
        <p className={EMPTY}>None in this region.</p>
      ) : (
        <ul className={CARDS}>
          {shrines.map((shrine) => (
            <li className={dlc ? 'regions__card regions__card--dlc' : 'regions__card'} key={shrine.name}>
              <strong className="regions__name">{shrine.name}</strong>
              <span className="regions__puzzle">{shrine.puzzle}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

// Le choix de la région reste dans le navigateur (une seule page).
function RegionExplorer({ regions }: { regions: Region[] }) {
  const [selected, setSelected] = useState(0);
  const panel = useRef<HTMLDivElement>(null);

  function pick(index: number) {
    setSelected(index);
    // À partir de 1280 px, les informations sont à côté de la liste : rien à faire défiler.
    if (window.matchMedia('(min-width: 80rem)').matches) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Attendre l'affichage de la région choisie avant de défiler.
    requestAnimationFrame(() => {
      // Le focus suit le défilement : la touche Tab repart des informations.
      panel.current?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  return (
    <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-5">
      <nav aria-label="Regions">
        <ul className="regions__list grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-1 xl:gap-1">
          {regions.map((region, index) => (
            <li key={region.name}>
              <button
                type="button"
                className="regions__button text-[14px] xl:text-[19px]"
                aria-pressed={index === selected}
                onClick={() => pick(index)}
              >
                <span className="regions__name">{region.name}</span>
                {/* Nombre de sanctuaires, DLC compris. */}
                <span className="regions__count text-[12px] xl:text-[14px]">
                  {region.shrines.length + region.dlc_shrines.length}
                  <span className="sr-only"> shrines</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div ref={panel} tabIndex={-1} className="panel px-[14px] py-[22px] md:px-[24px] md:py-[28px] xl:px-[34px] xl:py-[32px]">
        {/* Toutes les régions sont dans le HTML (référencement), une seule est affichée. */}
        {regions.map((region, index) => (
          <section key={region.name} hidden={index !== selected} aria-label={region.name}>
            <h2 className="regions__title text-[24px] md:text-[28px]">{region.name}</h2>

            <RegionMap name={region.name} eager={index === 0} />

            {/* Les trois nombres restent sur la même ligne à toutes les largeurs. */}
            <dl className="regions__stats mt-[16px] grid grid-cols-3 gap-2 md:gap-3.5">
              {[
                ['Shrines', region.shrines.length],
                ['DLC shrines', region.dlc_shrines.length],
                ['Settlements', region.settlements.length],
              ].map(([label, count]) => (
                <div className="regions__stat px-[6px] py-[12px] md:px-[18px] md:py-[16px]" key={label}>
                  <dt className="regions__stat-label text-[9px] tracking-[0.02em] md:text-[11px] md:tracking-[0.18em] xl:text-[13px]">{label}</dt>
                  <dd className="regions__stat-value text-[24px] xl:text-[28px]">{count}</dd>
                </div>
              ))}
            </dl>

            <ShrineList title="Shrines" shrines={region.shrines} />
            <ShrineList title="DLC shrines" shrines={region.dlc_shrines} dlc />

            <h3 className={HEADING}>Settlements</h3>
            {region.settlements.length === 0 ? (
              <p className={EMPTY}>None in this region.</p>
            ) : (
              <ul className={CARDS}>
                {region.settlements.map((settlement) => (
                  <li className="regions__card" key={settlement}>
                    <strong className="regions__name">{settlement}</strong>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Annonce courte pour les lecteurs d'écran quand la région change. */}
      <p className="sr-only" aria-live="polite">{regions[selected]?.name} selected</p>
    </div>
  );
}

export default RegionExplorer;
