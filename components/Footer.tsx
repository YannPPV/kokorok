'use cache'
import Link from 'next/link';
import '../styles/Footer.css';

export default async function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__main">
          <div className="footer__brand">
            <Link
              className="footer__logo"
              href="/"
              aria-label="Korok Swap, accueil"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 34 34"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M17 2 32 17 17 32 2 17Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="m17 9 8 8-8 8-8-8Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="17" cy="17" r="2.2" fill="var(--gold)" />
              </svg>
              <span>Korok Swap</span>
            </Link>
            <p className="footer__description">
              Explore les objets d’Hyrule et partage bientôt tes créations avec la
              communauté.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Navigation du pied de page">
            <h2 className="footer__heading">Explorer</h2>
            <ul>
              <li>
                <Link href="/">Accueil</Link>
              </li>
              <li>
                <Link href="/encyclopedia">Encyclopédie</Link>
              </li>
              <li>
                <Link href="/mentions-legales">Mentions légales</Link>
              </li>
            </ul>
          </nav>

        </div>

        <div className="footer__bottom">
          <small>© {new Date().getFullYear()} Korok Swap</small>
          <span>Breath of the Wild · Tears of the Kingdom</span>
        </div>
      </div>
    </footer>
  );
}

