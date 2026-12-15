import Link from 'next/link'
import '../styles/NotFound.css'

function NotFound() {
  return (
    <main className="not-found appear px-[20px] pt-[24px] pb-[56px] md:px-[24px] md:pt-[32px] md:pb-[80px]">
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
        <h1>Yahaha! You found a page that doesn’t exist!</h1>
        <p className="text-[16px] md:text-[17px]">
          It looks like you got lost in the woods of Hyrule.
          Take this Korok seed (it smells a bit funny) and head back to
          the right path.
        </p>
        <Link className="not-found__home w-full md:w-auto" href="/">
          Back to home
        </Link>
      </div>
    </main>
  )
}

export default NotFound