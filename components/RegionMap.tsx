'use client';
import { useRef, useState } from 'react';
import ZoomableImage from '@/components/ZoomableImage';
import { slugify } from '@/data/slug';
import '@/styles/RegionMap.css';

// Carte d'une région. Un clic l'agrandit dans un <dialog> du navigateur :
// Échap le ferme, et le focus revient ensuite sur la carte.
function RegionMap({ name, eager }: { name: string; eager: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opening, setOpening] = useState(0);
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
        <span className="region-map__hint text-[11px] xl:text-[13px]" aria-hidden="true">Enlarge</span>
      </button>
      <figcaption className="region-map__credit text-[12px] xl:text-[14px]">Map: The Legend of Zelda: Breath of the Wild © Nintendo</figcaption>

      {/* À la fermeture, la clé change : le zoom repart de la taille normale. */}
      <dialog ref={dialog} className="region-map__dialog" aria-label={alt} onClose={() => setOpening((n) => n + 1)}>
        <button type="button" className="region-map__close" onClick={() => dialog.current?.close()}>Back</button>
        <ZoomableImage key={opening} src={src} alt={alt} onClose={() => dialog.current?.close()} />
      </dialog>
    </figure>
  );
}

export default RegionMap;
