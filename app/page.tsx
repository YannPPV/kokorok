import Link from 'next/link'
import Reveal from '@/components/reveal'
import '@/styles/Home.css'

// Classes partagées : largeur des boutons et marges des deux grands panneaux.
const BUTTON = 'w-full md:w-auto'
const BOX = 'px-[18px] py-[24px] md:px-[56px] md:py-[48px]'

function Home() {
  return (
    <main className="home reveal px-[16px] pt-[24px] md:px-[40px] md:pt-[40px]">
      {/* Héros */}
      <section className="home__hero panel panel--glow min-h-0 px-[16px] pt-[56px] pb-[32px] md:min-h-[700px] md:px-[40px] md:pt-[96px] md:pb-[120px]" aria-labelledby="home-title">
        <svg className="home__rune h-[480px] w-[480px] [transform:translate(-50%,-62%)] md:h-[780px] md:w-[780px] md:[transform:translate(-50%,-52%)]" viewBox="0 0 620 620" fill="none" aria-hidden="true">
          <g className="rune-spin">
            <circle cx="310" cy="310" r="300" stroke="#2A5868" strokeWidth="1" strokeDasharray="2 10" />
            <path d="M310 4 V26 M310 594 V616 M4 310 H26 M594 310 H616" stroke="#D9B65A" strokeWidth="1.5" />
          </g>
          <circle className="rune-pulse" cx="310" cy="310" r="240" stroke="#4FD8E8" strokeWidth="1" />
          <g className="rune-spin home__spin--reverse">
            <circle cx="310" cy="310" r="185" stroke="#72BFEC" strokeWidth="1" strokeDasharray="40 12 4 12" />
          </g>
          <circle cx="310" cy="310" r="130" stroke="#2A5868" strokeWidth="1" />
          <path d="M310 200 L420 310 L310 420 L200 310 Z" stroke="#4FD8E8" strokeWidth="1.4" opacity=".55" />
        </svg>

        <div className="home__tags relative max-md:order-[-1] max-md:mb-[20px] max-md:justify-center md:absolute md:top-[24px] md:right-[28px]">
          <span className="home__badge home__badge--botw">BOTW</span>
          <span className="home__badge home__badge--totk">TOTK</span>
        </div>
        <p className="home__eyebrow">Zelda Notes community hub</p>
        <h1 id="home-title" className="home__title tracking-[0.08em] md:tracking-[0.12em]">KOKOROK</h1>
        <p className="home__tagline">Browse items. Trade and share creations soon.</p>
        <div className="home__actions mt-[28px] w-full flex-col gap-[12px] md:mt-[48px] md:w-auto md:flex-row md:gap-[20px]">
          <Link className={`home__btn home__btn--primary ${BUTTON}`} href="/encyclopedia">
            <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8" />
              <path d="M13 13 L17.5 17.5" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            Browse the Encyclopedia
          </Link>
        </div>
      </section>

      {/* Encyclopédie */}
      <section className="home__section" aria-labelledby="home-enc">
        <div className="section-head">
          <h2 id="home-enc" className="label">The Encyclopedia</h2>
        </div>
        <div className={`home__enc panel ${BOX} grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-14`}>
          <div>
            <h3 className="home__h2 text-[28px] md:text-[36px]">Every item of Hyrule, in one place</h3>
            <p className="home__entry">All the items of Breath of the Wild and Tears of the Kingdom, ready to look up before you trade.</p>
            <ul className="home__feat">
              <li>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M13 13 L17.5 17.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                <div>
                  <strong>Search by name</strong>
                  <span className="home__muted">Find any item in a few letters.</span>
                </div>
              </li>
              <li>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M3 5 H17 M5.5 10 H14.5 M8 15 H12" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                <div>
                  <strong>Filter by game and category</strong>
                  <span className="home__muted">BOTW or TOTK, materials, equipment, creatures and more.</span>
                </div>
              </li>
              <li>
                <svg width="24" height="24" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M10 2 L18 10 L10 18 L2 10 Z M7 10 H13" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                <div>
                  <strong>Open a full entry</strong>
                  <span className="home__muted">Description, locations, effects and drops.</span>
                </div>
              </li>
            </ul>
            <Link className={`home__btn home__btn--secondary ${BUTTON}`} href="/encyclopedia">
              Open the Encyclopedia
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 3 L11 8 L6 13" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
          </div>

          {/* Mini inventaire décoratif (12 cases écrites en dur, sans boucle) */}
          <div className="home__mini" aria-hidden="true">
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M28 12 L37 23 L28 44 L19 23 Z M19 23 H37 M28 12 V44" /></svg><span className="home__slot-tag home__slot-tag--botw">BOTW</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M28 8 L31 13 V35 H25 V13 Z M19 35 H37 M28 35 V45 M25 45 H31" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M28 10 L42 15 C42 30 37 40 28 46 C19 40 14 30 14 15 Z M28 17 V39" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M20 10 C38 16 38 40 20 46 M20 10 V46 M20 28 H40 M36 24 L40 28 L36 32" /></svg><span className="home__slot-tag home__slot-tag--botw">BOTW</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M10 30 C18 18 34 18 42 28 L48 22 V38 L42 32 C34 42 18 42 10 30 Z" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot home__slot--on"><svg viewBox="0 0 56 56" fill="none"><path d="M12 29 H44 C44 38 37 44 28 44 C19 44 12 38 12 29 Z" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M28 12 L37 23 L28 44 L19 23 Z M19 23 H37 M28 12 V44" /></svg><span className="home__slot-tag home__slot-tag--botw">BOTW</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M28 8 L31 13 V35 H25 V13 Z M19 35 H37 M28 35 V45 M25 45 H31" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M28 10 L42 15 C42 30 37 40 28 46 C19 40 14 30 14 15 Z M28 17 V39" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M20 10 C38 16 38 40 20 46 M20 10 V46 M20 28 H40 M36 24 L40 28 L36 32" /></svg><span className="home__slot-tag home__slot-tag--botw">BOTW</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M10 30 C18 18 34 18 42 28 L48 22 V38 L42 32 C34 42 18 42 10 30 Z" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
            <span className="home__slot"><svg viewBox="0 0 56 56" fill="none"><path d="M12 29 H44 C44 38 37 44 28 44 C19 44 12 38 12 29 Z" /></svg><span className="home__slot-tag home__slot-tag--totk">TOTK</span></span>
          </div>
        </div>
      </section>

      {/* Étapes de partage */}
      <section className="home__section" aria-labelledby="home-share">
        <div className="section-head">
          <h2 id="home-share" className="label">How to share a creation</h2>
          <span className="home__soon-badge badge-soon">Coming soon</span>
        </div>
        <ol className="home__steps grid grid-cols-1 gap-3 xl:grid-cols-3 xl:gap-6.5">
          <li className="home__step panel">
            <div className="home__step-head">
              <span className="home__step-num" aria-hidden="true">1</span>
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="6" y="2" width="12" height="20" rx="2" stroke="#72BFEC" strokeWidth="1.4" />
                <path d="M12 7 L15 11 L12 15 L9 11 Z" stroke="#4FD8E8" strokeWidth="1.4" />
              </svg>
            </div>
            <h3 className="home__step-title">Create it in Zelda Notes</h3>
            <p className="home__step-text">Build your creation, then save it with Zelda Notes in the Nintendo Switch app.</p>
          </li>
          <li className="home__step panel">
            <div className="home__step-head">
              <span className="home__step-num" aria-hidden="true">2</span>
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" stroke="#72BFEC" strokeWidth="1.4" />
                <rect x="14" y="3" width="7" height="7" stroke="#72BFEC" strokeWidth="1.4" />
                <rect x="3" y="14" width="7" height="7" stroke="#72BFEC" strokeWidth="1.4" />
                <path d="M14 14 H17 V17 M21 14 V21 H14" stroke="#4FD8E8" strokeWidth="1.4" />
              </svg>
            </div>
            <h3 className="home__step-title">Get the QR code</h3>
            <p className="home__step-text">Save the QR code image the app gives you.</p>
          </li>
          <li className="home__step panel">
            <div className="home__step-head">
              <span className="home__step-num" aria-hidden="true">3</span>
              <svg width="38" height="38" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 15 V3 M7 8 L12 3 L17 8 M4 14 V20 H20 V14" stroke="#4FD8E8" strokeWidth="1.4" />
              </svg>
            </div>
            <h3 className="home__step-title">Post your creation</h3>
            <p className="home__step-text">Add the QR and give as many details as you can: what it does, how to use it, tips.</p>
          </li>
        </ol>
      </section>

      {/* Bientôt disponible */}
      <section className="home__section home__section--last" aria-labelledby="home-soon">
        <div className="section-head">
          <h2 id="home-soon" className="label">Coming soon</h2>
        </div>
        <div className={`home__soon panel panel--gold ${BOX} grid grid-cols-1 gap-7 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:gap-14`}>
          <div>
            <span className="home__pill">
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M5 1 L9 5 L5 9 L1 5 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              In development
            </span>
            <h3 className="home__h2 home__h2--gold text-[28px] md:text-[36px]">Trade matching</h3>
            <p className="home__entry">Soon, kokorok will find the right trade partner for you.</p>
            <p className="home__soon-text">
              Tell us what you have and what you need. We will connect you with players whose offers match yours,
              so you spend less time searching and more time exploring.
            </p>
          </div>

          <div className="home__match grid-cols-[minmax(0,1fr)] max-md:justify-items-stretch md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]" aria-hidden="true">
            <div className="home__card">
              <div className="home__player">
                <span className="home__avatar"><span>YOU</span></span>
                <strong>You</strong>
              </div>
              <div className="home__card-label">Offering</div>
              <div className="home__row">
                <span className="home__mslot"><svg width="28" height="28" viewBox="0 0 56 56" fill="none"><path d="M28 12 L37 23 L28 44 L19 23 Z M19 23 H37 M28 12 V44" stroke="#72BFEC" strokeWidth="2.6" /></svg></span>
                <span className="home__mslot"><svg width="28" height="28" viewBox="0 0 56 56" fill="none"><path d="M28 8 L31 13 V35 H25 V13 Z M19 35 H37 M28 35 V45 M25 45 H31" stroke="#72BFEC" strokeWidth="2.6" /></svg></span>
              </div>
            </div>

            <div className="home__link max-md:[transform:rotate(90deg)]">
              <svg className="home__flow" width="50" height="35" viewBox="0 0 40 28" fill="none">
                <path d="M2 9 H34 M28 3 L34 9 L28 15 M38 19 H6 M12 13 L6 19 L12 25" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <span>MATCH</span>
            </div>

            <div className="home__card home__card--hidden">
              <div className="home__player">
                <span className="home__avatar home__avatar--gold"><span>?</span></span>
                <strong className="home__blur">Hidden player</strong>
              </div>
              <div className="home__card-label">Has what you need</div>
              <div className="home__row home__blur">
                <span className="home__mslot"><svg width="28" height="28" viewBox="0 0 56 56" fill="none"><path d="M28 10 L42 15 C42 30 37 40 28 46 C19 40 14 30 14 15 Z" stroke="#D9B65A" strokeWidth="2.6" /></svg></span>
                <span className="home__mslot"><svg width="28" height="28" viewBox="0 0 56 56" fill="none"><path d="M20 10 C38 16 38 40 20 46 M20 10 V46" stroke="#D9B65A" strokeWidth="2.6" /></svg></span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Reveal />
    </main>
  )
}

export default Home
