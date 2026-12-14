'use cache'
import Link from 'next/link';
import '../styles/Footer.css';

export default async function Footer() {
  return (
    <footer className="footer mt-[32px] md:mt-[48px]">
      <div className="footer__inner px-[20px] pt-[32px] pb-[20px] md:px-[32px] md:pt-[48px] md:pb-[22px]">
        <div className="footer__main pb-[28px] md:pb-[40px] grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1.3fr)_minmax(150px,0.7fr)_minmax(0,1fr)] xl:gap-16">
          <div className="footer__brand">
            <Link
              className="footer__logo"
              href="/"
              aria-label="kokorok, accueil"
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
              <span>kokorok</span>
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

        <div className="footer__bottom flex-col items-start max-md:leading-[1.7] md:flex-row md:items-center">
          <small>© {new Date().getFullYear()} kokorok</small>
          <span>Breath of the Wild · Tears of the Kingdom</span>
        </div>
      </div>
    </footer>
  );
}

