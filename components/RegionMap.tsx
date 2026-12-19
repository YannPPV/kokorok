'use client';
import ZoomableImage from '@/components/ZoomableImage';
import { slugify } from '@/lib/slug';
import '@/styles/RegionMap.css';
import { useRef, useState } from 'react';

// Carte d'une région. Un clic l'agrandit dans un <dialog> du navigateur :
// Échap le ferme, et le focus revient ensuite sur la carte.
function RegionMap({ name, eager }: { name: string; eager: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  // Le zoom n'est monté que pendant que la vue agrandie est ouverte.
  const [open, setOpen] = useState(false);
  const src = `/images/regions/${slugify(name)}.webp`;
  const alt = `Map of the ${name} region`;
  // Les régions masquées ne téléchargent pas leur image.
  const loading = eager ? 'eager' : 'lazy';

  return (
    <figure className="region-map mt-[16px]">
      <button
        type="button"
        className="region-map__open"
        aria-label={`Enlarge the map of the ${name} region`}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <img
          className="region-map__image h-auto w-full"
          src={src}
          alt={alt}
          width={1200}
          height={600}
          loading={loading}
        />
        <span
          className="region-map__hint text-[11px] xl:text-[13px]"
          aria-hidden="true"
        >
          Enlarge
        </span>
      </button>
      <figcaption className="region-map__credit text-[12px] xl:text-[14px]">
        Map: The Legend of Zelda: Breath of the Wild © Nintendo
      </figcaption>

      {/* À la fermeture, le zoom est démonté : il repart de la taille normale. */}
      <dialog
        ref={dialog}
        className="region-map__dialog"
        aria-label={alt}
        onClose={() => setOpen(false)}
      >
        <button
          type="button"
          className="region-map__close"
          onClick={() => dialog.current?.close()}
        >
          Back
        </button>
        {open && (
          <ZoomableImage
            src={src}
            alt={alt}
            onClose={() => dialog.current?.close()}
          />
        )}
      </dialog>
    </figure>
  );
}

export default RegionMap;
