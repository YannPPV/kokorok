'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import '@/styles/Ripple.css';

// Éléments de l'encyclopédie qui émettent une onde au clic.
const TARGETS = '.button-category, .game-selection__label, .encyclopedia__page-btn, .item-card';
// Temps laissé à l'onde avant d'ouvrir la fiche d'une carte.
const CARD_DELAY = 300;

// Un seul écouteur pour toute la page : les boutons restent inchangés,
// y compris ceux rendus par le serveur.
function Ripple() {
  const router = useRouter();

  useEffect(() => {
    let timer: number | undefined;

    function handleClick(event: MouseEvent) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!(event.target instanceof Element)) return;
      // Au clavier, c'est le lien qui reçoit le clic, pas la carte qu'il contient.
      const link = event.target.closest('a');
      const target =
        event.target.closest(TARGETS) ?? link?.querySelector('.item-card');
      if (!target) return;

      // Carte : on retient la navigation le temps de voir l'onde. Un clic avec
      // Ctrl, Cmd ou Maj (nouvel onglet) garde son comportement normal.
      const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
      if (target.matches('.item-card')) {
        if (newTab) return;
        const href = link?.getAttribute('href');
        if (href) {
          event.preventDefault(); // <Link> ne navigue pas quand le clic est annulé
          window.clearTimeout(timer);
          timer = window.setTimeout(() => router.push(href), CARD_DELAY);
        }
      }

      // Position en pourcentage : reste juste malgré le zoom de la page.
      // Au clavier, event.detail vaut 0 : l'onde part du centre.
      const rect = target.getBoundingClientRect();
      const x = event.detail === 0 ? 50 : ((event.clientX - rect.left) / rect.width) * 100;
      const y = event.detail === 0 ? 50 : ((event.clientY - rect.top) / rect.height) * 100;

      // La boîte découpe l'onde aux bords du bouton, le cercle grandit dedans.
      const box = document.createElement('span');
      box.className = 'ripple';
      box.setAttribute('aria-hidden', 'true');
      const wave = document.createElement('span');
      wave.className = 'ripple__wave';
      wave.style.left = `${x}%`;
      wave.style.top = `${y}%`;
      wave.addEventListener('animationend', () => box.remove());
      box.append(wave);
      target.append(box);
    }

    // true : écoute en phase de capture, donc avant le onClick de <Link>.
    window.addEventListener('click', handleClick, true);
    return () => {
      window.removeEventListener('click', handleClick, true);
      window.clearTimeout(timer);
    };
  }, [router]);

  return null;
}

export default Ripple;
