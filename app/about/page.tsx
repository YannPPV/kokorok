import Link from 'next/link'
import '@/styles/About.css'

// Classes répétées sur les 5 questions de la FAQ.
const QUESTION = 'about__q px-[18px] py-0 text-[17px] md:px-[24px] md:text-[19px]'
const ANSWER = 'about__a px-[18px] pt-0 pb-[18px] text-[16px] md:px-[24px] md:pb-[24px] md:text-[18px]'

function About() {
  return (
    <main className="about appear px-[16px] pb-[64px] md:px-[40px] md:pb-[100px]">
      {/* En-tête */}
      <div className="about__head mt-[28px] mb-[20px] md:mt-[44px] md:mb-[30px]">
        <p className="label">About &amp; FAQ</p>
        <h1 className="page-title">About kokorok</h1>
      </div>

      {/* Introduction */}
      <section className="about__intro panel panel--glow px-[20px] py-[28px] md:px-[54px] md:py-[48px] grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] xl:gap-12" aria-label="Introduction">
        <div className="about__intro-text">
          <p className="about__entry text-[22px] md:text-[27px]">
            A community fan site for Breath of the Wild and Tears of the Kingdom players: look up items, trade with
            other players and, soon, share your creations.
          </p>
          <p className="about__muted">kokorok is a student project, built by fans for fans.</p>
        </div>
        <svg className="about__rune max-md:hidden" viewBox="0 0 220 220" fill="none" aria-hidden="true">
          <g className="rune-spin">
            <circle cx="110" cy="110" r="104" stroke="#2A5868" strokeDasharray="2 8" />
          </g>
          <circle className="rune-pulse" cx="110" cy="110" r="80" stroke="#4FD8E8" />
          <path d="M110 40 L180 110 L110 180 L40 110 Z" stroke="#72BFEC" strokeWidth="1.4" />
          <path d="M110 75 L145 110 L110 145 L75 110 Z" stroke="#4FD8E8" strokeWidth="1.4" />
          <circle cx="110" cy="110" r="5" fill="#D9B65A" />
        </svg>
      </section>

      {/* Fonctionnalités */}
      <section className="about__section mt-[48px] md:mt-[68px]" aria-labelledby="about-what">
        <div className="section-head">
          <h2 id="about-what" className="label">What you can do</h2>
        </div>
        <div className="about__feats grid grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-6.5">
          <div className="about__feat panel">
            <span className="about__ico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M12 3 L18 9 L12 21 L6 9 Z M6 9 H18" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <h3 className="about__feat-title">Encyclopedia</h3>
            <p className="about__feat-text">Look up every item of both games: description, locations, effects and drops.</p>
            <Link className="about__go" href="/encyclopedia">
              Open
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 3 L11 8 L6 13" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
          </div>
          <div className="about__feat panel">
            <span className="about__ico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 8 H19 M15 4 L19 8 L15 12 M20 16 H5 M9 12 L5 16 L9 20" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <div className="about__feat-head">
              <h3 className="about__feat-title">Trades</h3>
              <span className="badge-soon">Coming soon</span>
            </div>
            <p className="about__feat-text">Post what you offer and what you need, then contact other players to swap.</p>
          </div>
          <div className="about__feat panel">
            <span className="about__ico" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M4 17 L10 6 L14 13 L20 9 V17 Z" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </span>
            <div className="about__feat-head">
              <h3 className="about__feat-title">Creations</h3>
              <span className="badge-soon">Coming soon</span>
            </div>
            <p className="about__feat-text">Share your Autobuild creations with their Zelda Notes QR code, and discover others.</p>
          </div>
        </div>
      </section>

      {/* FAQ + feuille de route */}
      <div className="about__lower mt-[48px] md:mt-[68px] grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_380px] xl:gap-8.5">
        <section aria-labelledby="about-faq">
          <div className="section-head">
            <h2 id="about-faq" className="label">FAQ</h2>
          </div>
          {/* <details>/<summary> : accordéon natif du navigateur, sans état React. */}
          <div className="about__faq">
            <details className="about__qa panel" open>
              <summary className={QUESTION}>
                <span>Do I need an account?</span>
                <svg className="about__chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 L10 12.5 L15 7.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className={ANSWER}>
                No account is needed for now. You only choose a nickname when you post something. Accounts are planned
                for a later version.
              </p>
            </details>
            <details className="about__qa panel">
              <summary className={QUESTION}>
                <span>Which games are covered?</span>
                <svg className="about__chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 L10 12.5 L15 7.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className={ANSWER}>
                Breath of the Wild and Tears of the Kingdom. Each item belongs to one game in the Encyclopedia.
              </p>
            </details>
            <details className="about__qa panel">
              <summary className={QUESTION}>
                <span>How does a trade work?</span>
                <svg className="about__chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 L10 12.5 L15 7.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className={ANSWER}>
                Post an offer with the items you give and the items you want. Players contact you on Discord, you agree
                on the trade, then you swap in game.
              </p>
            </details>
            <details className="about__qa panel">
              <summary className={QUESTION}>
                <span>Is this official?</span>
                <svg className="about__chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 L10 12.5 L15 7.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className={ANSWER}>
                No. kokorok is a fan project. It is not made, approved or supported by Nintendo.
              </p>
            </details>
            <details className="about__qa panel">
              <summary className={QUESTION}>
                <span>How do I report a problem?</span>
                <svg className="about__chev" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 7.5 L10 12.5 L15 7.5" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </summary>
              <p className={ANSWER}>
                Use the Report button on a post, or send us a message from the Contact page.
              </p>
            </details>
          </div>
        </section>

        <aside className="about__road panel panel--gold mt-0 xl:mt-[56px]" aria-labelledby="about-road">
          <h2 id="about-road" className="label about__label--gold">Roadmap</h2>
          <ol className="about__road-list">
            <li>
              <span className="about__ver about__ver--now"><span>V1</span></span>
              <span><strong>Encyclopedia</strong><span className="about__when">Now</span></span>
            </li>
            <li>
              <span className="about__ver about__ver--next"><span>V2</span></span>
              <span><strong>Creations, trade board &amp; database</strong><span className="about__when">Next</span></span>
            </li>
            <li>
              <span className="about__ver about__ver--later"><span>V3</span></span>
              <span><strong>Accounts &amp; trade matching</strong><span className="about__when">Later</span></span>
            </li>
          </ol>
        </aside>
      </div>

      {/* Avertissement */}
      <section className="about__note mt-[48px] md:mt-[68px]" role="note" aria-label="Disclaimer">
        <svg width="32" height="32" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1.5 L14.5 8 L8 14.5 L1.5 8 Z" stroke="#F29A2E" strokeWidth="1.2" />
          <path d="M8 5 V8.5 M8 10.5 V11" stroke="#F29A2E" strokeWidth="1.4" />
        </svg>
        <p>
          <strong>Fan project:</strong> not affiliated with or endorsed by Nintendo. Game names belong to their
          owners; icons and illustrations here are original.
        </p>
      </section>
    </main>
  )
}

export default About
