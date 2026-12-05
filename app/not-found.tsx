import Link from 'next/link'
import '../styles/NotFound.css'

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__scene" aria-hidden="true">
        <img
          className="not-found__korok"
          src="/images/korogu-404.svg"
          alt=""
          width="360"
          height="360"
        />
        <span className="not-found__code">404</span>
      </div>
      <div className="not-found__content">
        <h1>Yahaha ! Tu as trouvé une page qui n’existe pas !</h1>
        <p>
          Il semblerait que tu te sois perdu dans les bois d’Hyrule.
          Prends cette noix korogu (elle sent un peu bizarre) et retourne
          sur le droit chemin.
        </p>
        <Link className="not-found__home" href="/">
          Retourner à l’accueil
        </Link>
      </div>
    </main>
  )
}

export default NotFound