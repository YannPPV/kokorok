'use client';

// Affiché quand l'API ne répond pas (voir data/api.ts, qui lève une erreur).
function RegionsError() {
  return (
    <main className="mx-auto max-w-[1152px] px-[16px] py-[56px]">
      <p role="alert">Data is temporarily unavailable. Please try again later.</p>
    </main>
  );
}

export default RegionsError;
