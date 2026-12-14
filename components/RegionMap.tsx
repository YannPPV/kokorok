'use client';
import { useRef } from 'react';
import { slugify } from '@/data/slug';
import '@/styles/RegionMap.css';

// Carte d'une région. Un clic l'agrandit dans un <dialog> du navigateur :
// Échap le ferme, et le focus revient ensuite sur la carte.
function RegionMap({ name, eager }: { name: string; eager: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const src = `/images/regions/${slugify(name)}.jpg`;
  const alt = `Map of the ${name} region`;
  // Les régions masquées ne téléchargent pas leur image.
  const loading = eager ? 'eager' : 'lazy';

  return (
    <figure className="region-map mt-[16px]">
      <button
        type="button"
        className="region-map__open"
        aria-label={`Enlarge the map of the ${name} region`}
        onClick={() => dialog.current?.showModal()}
      >
        <img className="region-map__image h-auto w-full" src={src} alt={alt} width={1200} height={600} loading={loading} />
        <span className="region-map__hint" aria-hidden="true">Enlarge</span>
      </button>
      <figcaption className="region-map__credit">Map: The Legend of Zelda: Breath of the Wild © Nintendo</figcaption>

      {/* Un clic n'importe où ferme la carte agrandie. */}
      <dialog ref={dialog} className="region-map__dialog" aria-label={alt} onClick={() => dialog.current?.close()}>
        <button type="button" className="region-map__close">Close</button>
        {/* Écran en hauteur : la carte est tournée d’un quart de tour pour être bien plus grande.
            Les valeurs dépassent 100 à cause du zoom à 90 % du site (global.css). */}
        <img
          className="region-map__large absolute top-1/2 left-1/2 h-auto w-[min(106dvw,210dvh,1600px)] -translate-x-1/2 -translate-y-1/2 portrait:w-[min(90dvh,204dvw)] portrait:rotate-90"
          src={src}
          alt={alt}
          width={1200}
          height={600}
          loading="lazy"
        />
      </dialog>
    </figure>
  );
}

export default RegionMap;
