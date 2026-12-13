'use client';

import '@/styles/Encyclopedia.css';

// Affiché quand l'API ne répond pas (voir data/api.ts, qui lève une erreur).
function EncyclopediaError() {
  return (
    <main className="encyclopedia">
      <p className="encyclopedia__loading" role="alert">
        Data is temporarily unavailable. Please try again later.
      </p>
    </main>
  );
}

export default EncyclopediaError;
