'use client';
import { useEffect } from 'react';

// Fait apparaître les blocs d'un élément .reveal quand ils arrivent à l'écran.
function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Le premier bloc (héros) reste toujours affiché.
    const blocks = document.querySelectorAll('.reveal > *:not(:first-child)');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.replace('reveal__hidden', 'reveal__shown');
          observer.unobserve(entry.target); // l'effet ne se joue qu'une fois
        }
      },
      // Le bloc doit avoir dépassé le bas de l'écran de 15 % pour apparaître.
      { rootMargin: '0px 0px -15% 0px' },
    );

    for (const block of blocks) {
      block.classList.add('reveal__hidden');
      observer.observe(block);
    }

    return () => {
      observer.disconnect();
      for (const block of blocks) block.classList.remove('reveal__hidden', 'reveal__shown');
    };
  }, []);

  return null;
}

export default Reveal;
