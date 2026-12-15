'use client';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';

const MAX_SCALE = 4; // zoom maximum
const TAP_SCALE = 2.5; // zoom au clic, au double toucher et avec Entrée
const DOUBLE_TAP_MS = 350; // délai maximum entre les deux touchers
const SLOP = 10; // en px : au-delà, c'est un déplacement et non un clic
const KEY_STEP = 80; // en px : déplacement avec les flèches

// scale : niveau de zoom. x, y : décalage de l'image par rapport au centre.
type View = { scale: number; x: number; y: number };
// Position par rapport au centre de la zone d'affichage.
type Point = { x: number; y: number };

const NORMAL: View = { scale: 1, x: 0, y: 0 };

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const middle = (a: Point, b: Point) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const limit = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

type Props = { src: string; alt: string; onClose: () => void };

// Image zoomable : pincement ou double toucher pour agrandir (à la souris : un clic ou la molette),
// un doigt (ou la souris) pour se déplacer, un clic pour revenir à la taille normale,
// un clic à côté pour fermer.
function ZoomableImage({ src, alt, onClose }: Props) {
  const [view, setView] = useState(NORMAL);
  const stage = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  // Doigts (ou souris) actuellement posés, avec leur position.
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef({ start: { x: 0, y: 0 }, onImage: false, moved: false });
  const lastTap = useRef<{ time: number; point: Point } | null>(null);

  // Fenêtre redimensionnée ou téléphone tourné : retour à la taille normale.
  useEffect(() => {
    const reset = () => setView(NORMAL);
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, []);

  function toPoint(clientX: number, clientY: number): Point {
    const zone = stage.current!;
    const rect = zone.getBoundingClientRect();
    // Le site est affiché à 90 % (global.css) : on convertit les pixels de l'écran.
    const ratio = rect.width / zone.offsetWidth;
    return {
      x: (clientX - rect.left - rect.width / 2) / ratio,
      y: (clientY - rect.top - rect.height / 2) / ratio,
    };
  }

  // Empêche l'image de sortir trop loin : jamais de vide entre son bord et l'écran.
  function clamp({ scale, x, y }: View): View {
    const zone = stage.current!;
    const picture = image.current!;
    const s = limit(scale, 1, MAX_SCALE);
    const maxX = Math.max(0, (picture.offsetWidth * s - zone.offsetWidth) / 2);
    const maxY = Math.max(0, (picture.offsetHeight * s - zone.offsetHeight) / 2);
    return { scale: s, x: limit(x, -maxX, maxX), y: limit(y, -maxY, maxY) };
  }

  // Zoom en gardant le même endroit de la carte sous le point visé.
  function zoomAt(from: View, scale: number, point: Point): View {
    const s = limit(scale, 1, MAX_SCALE);
    const k = s / from.scale;
    return clamp({ scale: s, x: point.x - (point.x - from.x) * k, y: point.y - (point.y - from.y) * k });
  }

  const move = (from: View, dx: number, dy: number) => clamp({ ...from, x: from.x + dx, y: from.y + dy });

  // Molette (et pincement sur un pavé tactile) : zoom sur l'endroit survolé.
  // Écouteur ajouté à la main car celui de React (onWheel) ne permet pas preventDefault,
  // qui empêche la page de défiler ou le navigateur de zoomer. Il est remis à chaque affichage.
  useEffect(() => {
    const zone = stage.current!;
    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      // Certains navigateurs comptent en lignes et non en pixels.
      const delta = event.deltaMode === 1 ? event.deltaY * 40 : event.deltaY;
      const factor = Math.exp(-delta * (event.ctrlKey ? 0.01 : 0.002));
      const point = toPoint(event.clientX, event.clientY);
      setView((v) => zoomAt(v, v.scale * factor, point));
    }
    zone.addEventListener('wheel', handleWheel, { passive: false });
    return () => zone.removeEventListener('wheel', handleWheel);
  });

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    const point = toPoint(event.clientX, event.clientY);
    const onImage = event.target === image.current;
    // La capture garde le geste même si le doigt sort de la zone.
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, point);
    if (pointers.current.size === 1) gesture.current = { start: point, onImage, moved: false };
    else gesture.current.moved = true;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const before = pointers.current.get(event.pointerId);
    if (!before) return;
    const now = toPoint(event.clientX, event.clientY);
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    pointers.current.set(event.pointerId, now);

    // Un seul doigt : déplacement.
    if (!other) {
      if (!gesture.current.moved && distance(now, gesture.current.start) < SLOP) return;
      gesture.current.moved = true;
      setView((v) => move(v, now.x - before.x, now.y - before.y));
      return;
    }

    // Deux doigts : l'écart donne le zoom, le milieu donne le déplacement.
    const oldDistance = distance(before, other);
    if (oldDistance === 0) return;
    const factor = distance(now, other) / oldDistance;
    const from = middle(before, other);
    const to = middle(now, other);
    setView((v) => move(zoomAt(v, v.scale * factor, from), to.x - from.x, to.y - from.y));
  }

  // Toucher ou clic sur l'image : traité au relâchement, car après un déplacement rapide
  // le navigateur n'envoie pas toujours l'évènement « click » suivant.
  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!pointers.current.delete(event.pointerId) || pointers.current.size > 0) return;
    const { start, onImage, moved } = gesture.current;
    if (moved || !onImage) return;
    if (view.scale > 1) {
      setView(NORMAL);
      lastTap.current = null;
      return;
    }
    // Souris : un seul clic suffit. Au doigt, il en faut deux.
    if (event.pointerType === 'mouse') {
      setView(zoomAt(view, TAP_SCALE, start));
      return;
    }
    const previous = lastTap.current;
    if (previous && event.timeStamp - previous.time < DOUBLE_TAP_MS && distance(previous.point, start) < SLOP * 3) {
      setView(zoomAt(view, TAP_SCALE, start));
      lastTap.current = null;
    } else {
      lastTap.current = { time: event.timeStamp, point: start };
    }
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  // Clic à côté de l'image : fermeture. Ici « click » évite que le même geste
  // touche aussi la page située derrière.
  function handleClick() {
    if (!gesture.current.moved && !gesture.current.onImage) onClose();
  }

  // Clavier : Entrée ou Espace, + et -, flèches. Échap est géré par le <dialog>.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    // Ctrl et + reste le zoom du navigateur.
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const center = { x: 0, y: 0 };
    const actions: Record<string, (v: View) => View> = {
      Enter: (v) => (v.scale > 1 ? NORMAL : zoomAt(v, TAP_SCALE, center)),
      ' ': (v) => (v.scale > 1 ? NORMAL : zoomAt(v, TAP_SCALE, center)),
      '+': (v) => zoomAt(v, v.scale * 1.5, center),
      '-': (v) => zoomAt(v, v.scale / 1.5, center),
      ArrowLeft: (v) => move(v, KEY_STEP, 0),
      ArrowRight: (v) => move(v, -KEY_STEP, 0),
      ArrowUp: (v) => move(v, 0, KEY_STEP),
      ArrowDown: (v) => move(v, 0, -KEY_STEP),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    setView(action);
  }

  return (
    <div
      ref={stage}
      className="region-map__stage flex h-full w-full touch-none items-center justify-center select-none [container-type:size]"
      role="application"
      aria-label="Zoomable map. Press Enter to zoom in or out, use the arrow keys to move."
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {/* Sens paysage : la plus grande taille qui tient en largeur et en hauteur. */}
      <img
        ref={image}
        className={`region-map__large h-auto w-[min(100cqw,200cqh,1600px)] shrink-0 ${view.scale > 1 ? 'cursor-grab' : 'cursor-zoom-in'}`}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
        src={src}
        alt={alt}
        width={1200}
        height={600}
        loading="lazy"
        draggable={false}
      />
    </div>
  );
}

export default ZoomableImage;
