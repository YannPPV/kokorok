'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '../styles/Navbar.css';

// Boutons réduits sous 768 px.
const TAB = 'navbar__tab group h-[70px] w-[70px] md:h-[96px] md:w-[96px]'
const ICON = 'navbar__icon h-[30px] w-[30px] md:h-[36px] md:w-[36px]'
// Nom de la page : toujours affiché sous 1280 px (pas de survol au toucher), en infobulle à partir de 1280 px.
const TIP =
  'navbar__tip top-[calc(100%+8px)] text-[10px] tracking-[0.1em] text-(--white) opacity-100 group-aria-[current=page]:text-(--glow) ' +
  'xl:top-[calc(100%+10px)] xl:border xl:border-[rgba(114,191,236,0.4)] xl:bg-[rgba(6,15,20,0.95)] xl:px-[8px] xl:py-[3px] ' +
  'xl:text-[12px] xl:tracking-[0.2em] xl:opacity-0 xl:group-aria-[current=page]:text-(--white)'

export function NavBar() {
  const pathname = usePathname()
  // La page active est signalée aux lecteurs d'écran et mise en valeur par le CSS.
  // Les fiches (/encyclopedia/...) gardent « Encyclopedia » allumé.
  const current = (href: string) =>
    pathname === href || pathname.startsWith(href + '/') ? ('page' as const) : undefined
  return (
    <div className="navbar pt-[10px] pb-[14px] md:pt-[14px] md:pb-[18px]">
      <div className="navbar__inner grid-cols-[1fr] px-[16px] pb-[30px] md:grid-cols-[1fr_auto_1fr] md:px-[32px] xl:pb-[20px]">
        <span className="navbar__title">
          {/* Le logo sert de « K ». Les lecteurs d'écran lisent le nom entier, caché à l'écran. */}
          <span className="sr-only">kokorok</span>
          <img className="navbar__logo" src="/images/logo.png" alt="" width="44" height="44" />
          <span aria-hidden="true">okorok</span>
        </span>
        <nav className="navbar__nav max-md:justify-self-center" aria-label="Main">
          <Link href="/" className={TAB} aria-current={current('/')}>
            <span className="navbar__brackets" aria-hidden="true" />
            <svg
              className={ICON}
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 2 L22 12 L12 22 L2 12 Z M12 7 L17 12 L12 17 L7 12 Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className={TIP}>Home</span>
          </Link>
          <Link href="/encyclopedia" className={TAB} aria-current={current('/encyclopedia')}>
            <span className="navbar__brackets" aria-hidden="true" />
            <svg
              className={ICON}
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3 L18 9 L12 21 L6 9 Z M6 9 H18 M12 3 V21"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className={TIP}>Encyclopedia</span>
          </Link>
          <Link href="/about" className={TAB} aria-current={current('/about')}>
            <span className="navbar__brackets" aria-hidden="true" />
            <svg
              className={ICON}
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3 A9 9 0 1 0 12.01 3 M12 11 V17 M12 7.5 V8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className={TIP}>About</span>
          </Link>
        </nav>
      </div>
      <div className="navbar__line" aria-hidden="true" />
    </div>
  );
}
