'use client';
import { useRouter } from 'next/navigation';

// Retour vers la liste avec la même recherche, page, jeu et catégorie (ils sont dans l'adresse).
// Si on n'est pas passé par la liste (lien direct), il n'y a rien à retrouver : on va à /encyclopedia.
function BackButton() {
  const router = useRouter();

  function goBack() {
    if (sessionStorage.getItem('kokorok-list-visited') === '1') {
      router.back();
    } else {
      router.push('/encyclopedia');
    }
  }

  return (
    <button
      type="button"
      className="item-detail__back mt-[20px] mb-[12px] md:mt-[28px] md:mb-[20px]"
      onClick={goBack}
    >
      Back
    </button>
  );
}

export default BackButton;
