'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '../styles/Navbar.css';

export function NavBar() {
  const pathname = usePathname()
  const cls = (href: string, end = false) =>
    'navbar__tab' +
    ((end ? pathname === href : pathname.startsWith(href)) ? ' active' : '')
  return (
    <div className="navbar">
      <div className="navbar__inner">
        <span className="navbar__title">
          <svg
            className="navbar__logo"
            width="26"
            height="26"
            viewBox="0 0 34 34"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M17 2 L32 17 L17 32 L2 17 Z"
              stroke="#4FD8E8"
              strokeWidth="1.6"
            />
            <path
              d="M17 9 L25 17 L17 25 L9 17 Z"
              stroke="#72BFEC"
              strokeWidth="1.2"
            />
            <circle cx="17" cy="17" r="2.2" fill="#D9B65A" />
          </svg>
          Korok Swap
        </span>
        <nav className="navbar__nav" aria-label="Main">
          <Link href="/" className={cls('/', true)}>
            <span className="navbar__brackets" aria-hidden="true" />
            <svg
              className="navbar__icon"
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
            <span className="navbar__tip">Home</span>
          </Link>
          <Link href="/encyclopedia" className="navbar__tab">
            <span className="navbar__brackets" aria-hidden="true" />
            <svg
              className="navbar__icon"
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
            <span className="navbar__tip">Encyclopedia</span>
          </Link>
          <Link href="/about" className="navbar__tab">
            <span className="navbar__brackets" aria-hidden="true" />
            <svg
              className="navbar__icon"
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
            <span className="navbar__tip">About</span>
          </Link>
        </nav>
      </div>
      <div className="navbar__line" aria-hidden="true" />
    </div>
  );
}
