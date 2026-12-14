import type { Metadata } from 'next'
import '@/styles/Legal.css'

export const metadata: Metadata = {
  title: 'Mentions légales · kokorok',
  description: 'Mentions légales du site kokorok : éditeur, hébergeur, propriété intellectuelle et données personnelles.',
}

// Classes répétées sur chaque panneau : marges intérieures, puis écart entre les panneaux pleine largeur.
const PANEL = 'panel legal__panel px-[20px] py-[22px] md:px-[32px] md:py-[30px]'
const WIDE = `${PANEL} mt-[16px] md:mt-[26px]`

function MentionsLegales() {
  return (
    <main className="legal appear px-[16px] pb-[64px] md:px-[40px] md:pb-[100px]">
      <div className="legal__head mt-[28px] mb-[20px] md:mt-[44px] md:mb-[30px]">
        <p className="label legal__label">Informations</p>
        <h1 className="page-title">Mentions légales</h1>
        <p className="legal__updated">Dernière mise à jour : décembre 2026</p>
      </div>

      <div className="legal__grid grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6.5">
        <section className={PANEL} aria-labelledby="legal-editeur">
          <h2 id="legal-editeur" className="legal__heading">Éditeur du site</h2>
          <p>
            kokorok est un projet de fans, non commercial, réalisé dans un cadre personnel et étudiant.
          </p>
          <ul className="legal__list">
            <li>
              <span>Responsable de la publication</span> Éditeur non professionnel. Conformément à l’article 6-III-2
              de la loi pour la confiance dans l’économie numérique (LCEN), son identité a été communiquée à
              l’hébergeur.
            </li>
            <li>
              <span>Contact</span>{' '}
              <a href="mailto:toy.yakuro@gmail.com">toy.yakuro@gmail.com</a>
            </li>
          </ul>
        </section>

        <section className={PANEL} aria-labelledby="legal-hebergeur">
          <h2 id="legal-hebergeur" className="legal__heading">Hébergeur</h2>
          <ul className="legal__list">
            <li><span>Société</span> Vercel Inc.</li>
            <li><span>Adresse</span> 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</li>
            <li>
              <span>Site web</span>{' '}
              <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a>
            </li>
          </ul>
        </section>
      </div>

      <section className={WIDE} aria-labelledby="legal-ip">
        <h2 id="legal-ip" className="legal__heading">Propriété intellectuelle</h2>
        <p>
          kokorok est un projet de fans, <strong>non affilié à Nintendo</strong> et non approuvé par
          celle-ci. <em>The Legend of Zelda</em>, <em>Breath of the Wild</em>, <em>Tears of the Kingdom</em> et
          les noms, personnages, objets et visuels associés sont la propriété de Nintendo Co., Ltd. et de leurs
          ayants droit. Ils sont cités à titre informatif, sans but lucratif.
        </p>
        <p>
          Les données de l’encyclopédie (descriptions, lieux, effets, images) proviennent de l’API publique{' '}
          <a href="https://hyrule-compendium.com" target="_blank" rel="noopener noreferrer">Hyrule Compendium</a>.
          Les illustrations et le code du site sont originaux, sauf mention contraire.
        </p>
        <p>
          Les cartes de la page des régions sont issues du jeu <em>The Legend of Zelda : Breath of the Wild</em>,
          © Nintendo.
        </p>
        <p>
          Icônes : <a href="https://tabler.io/icons" target="_blank" rel="noopener noreferrer">Tabler Icons</a> (licence MIT) et, pour les monstres et l’encyclopédie, icônes de Lorc sur{' '}
          <a href="https://game-icons.net/" target="_blank" rel="noopener noreferrer">game-icons.net</a>, sous licence <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a> (fond retiré et couleur modifiée).
        </p>
        <p>
          Si vous êtes titulaire de droits et souhaitez le retrait d’un contenu, contactez l’éditeur à l’adresse
          ci-dessus : il sera retiré dans les meilleurs délais.
        </p>
      </section>

      <section className={WIDE} aria-labelledby="legal-data">
        <h2 id="legal-data" className="legal__heading">Données personnelles et cookies</h2>
        <p>
          kokorok ne demande aucun compte et ne collecte aucune donnée personnelle via un formulaire.
          Le site n’utilise ni cookie de suivi ni outil publicitaire.
        </p>
        <p>
          Comme tout hébergeur, Vercel peut enregistrer des données techniques de connexion (adresse IP, date,
          pages consultées) à des fins de sécurité et de bon fonctionnement. Ces données sont traitées selon la{' '}
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            politique de confidentialité de Vercel
          </a>
          . Les images des objets sont chargées depuis les serveurs de l’API Hyrule Compendium, qui reçoit alors
          votre adresse IP.
        </p>
        <p>
          Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d’un droit d’accès, de
          rectification et de suppression de vos données. Pour l’exercer, écrivez à l’adresse de contact. Vous
          pouvez aussi saisir la{' '}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">CNIL</a>.
        </p>
      </section>

      <section className={WIDE} aria-labelledby="legal-resp">
        <h2 id="legal-resp" className="legal__heading">Responsabilité</h2>
        <p>
          Les informations sont fournies à titre indicatif et peuvent contenir des erreurs ou être incomplètes.
          L’éditeur ne saurait être tenu responsable d’un dommage résultant de l’usage du site ou de
          l’indisponibilité du service. Les liens externes sont fournis pour information ; leur contenu n’engage
          pas l’éditeur.
        </p>
      </section>
    </main>
  )
}

export default MentionsLegales
