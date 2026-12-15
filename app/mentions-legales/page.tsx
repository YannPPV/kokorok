import type { Metadata } from 'next'
import '@/styles/Legal.css'

export const metadata: Metadata = {
  title: 'Legal notice · kokorok',
  description: 'Legal notice for the kokorok website: publisher, host, intellectual property and personal data.',
}

// Classes répétées sur chaque panneau : marges intérieures, puis écart entre les panneaux pleine largeur.
const PANEL = 'panel legal__panel px-[20px] py-[22px] md:px-[32px] md:py-[30px]'
const WIDE = `${PANEL} mt-[16px] md:mt-[26px]`

function MentionsLegales() {
  return (
    <main className="legal appear px-[16px] pb-[64px] md:px-[40px] md:pb-[100px]">
      <div className="legal__head mt-[28px] mb-[20px] md:mt-[44px] md:mb-[30px]">
        <p className="label legal__label">Information</p>
        <h1 className="page-title">Legal notice</h1>
        <p className="legal__updated">Last updated: December 2026</p>
      </div>

      <div className="legal__grid grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6.5">
        <section className={PANEL} aria-labelledby="legal-editeur">
          <h2 id="legal-editeur" className="legal__heading">Website publisher</h2>
          <p>
            kokorok is a non-commercial fan project, made for personal and student purposes.
          </p>
          <ul className="legal__list">
            <li>
              <span>Publication director</span> Non-professional publisher. In accordance with article 6-III-2 of
              the French law on confidence in the digital economy (LCEN), the publisher’s identity has been given
              to the host.
            </li>
            <li>
              <span>Contact</span>{' '}
              <a href="mailto:toy.yakuro@gmail.com">toy.yakuro@gmail.com</a>
            </li>
          </ul>
        </section>

        <section className={PANEL} aria-labelledby="legal-hebergeur">
          <h2 id="legal-hebergeur" className="legal__heading">Host</h2>
          <ul className="legal__list">
            <li><span>Company</span> Vercel Inc.</li>
            <li><span>Address</span> 440 N Barranca Ave #4133, Covina, CA 91723, United States</li>
            <li>
              <span>Website</span>{' '}
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
            </li>
          </ul>
        </section>
      </div>

      <section className={WIDE} aria-labelledby="legal-ip">
        <h2 id="legal-ip" className="legal__heading">Intellectual property</h2>
        <p>
          kokorok is a fan project, <strong>not affiliated with Nintendo</strong> and not endorsed by it.{' '}
          <em>The Legend of Zelda</em>, <em>Breath of the Wild</em>, <em>Tears of the Kingdom</em> and the related
          names, characters, items and visuals are the property of Nintendo Co., Ltd. and their respective rights
          holders. They are mentioned for information purposes only, on a non-profit basis.
        </p>
        <p>
          Encyclopedia data (descriptions, locations, effects, images) comes from the public{' '}
          <a href="https://hyrule-compendium.com" target="_blank" rel="noopener noreferrer">Hyrule Compendium</a> API.
          The website’s illustrations and code are original unless stated otherwise.
        </p>
        <p>
          The maps on the regions page come from the game <em>The Legend of Zelda: Breath of the Wild</em>,
          © Nintendo.
        </p>
        <p>
          Icons: <a href="https://tabler.io/icons" target="_blank" rel="noopener noreferrer">Tabler Icons</a> (MIT license) and, for monsters and the encyclopedia, icons by Lorc from{' '}
          <a href="https://game-icons.net/" target="_blank" rel="noopener noreferrer">game-icons.net</a>, under the <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a> license (background removed and color changed).
        </p>
        <p>
          If you are a rights holder and want some content removed, contact the publisher at the address above:
          it will be removed as soon as possible.
        </p>
      </section>

      <section className={WIDE} aria-labelledby="legal-data">
        <h2 id="legal-data" className="legal__heading">Personal data and cookies</h2>
        <p>
          kokorok requires no account and collects no personal data through forms. The website uses no tracking
          cookies and no advertising tools.
        </p>
        <p>
          Like any host, Vercel may record technical connection data (IP address, date, pages visited) for
          security and proper operation. This data is processed according to{' '}
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            Vercel’s privacy policy
          </a>
          . Item images are loaded from the Hyrule Compendium API servers, which therefore receive your IP
          address.
        </p>
        <p>
          Under the GDPR and the French Data Protection Act, you have the right to access, correct and delete your
          data. To exercise it, write to the contact address. You can also file a complaint with the{' '}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.
        </p>
      </section>

      <section className={WIDE} aria-labelledby="legal-resp">
        <h2 id="legal-resp" className="legal__heading">Liability</h2>
        <p>
          The information is provided as a guide only and may contain errors or be incomplete. The publisher cannot
          be held liable for any damage resulting from the use of the website or from the service being unavailable.
          External links are provided for information; the publisher is not responsible for their content.
        </p>
      </section>
    </main>
  )
}

export default MentionsLegales
