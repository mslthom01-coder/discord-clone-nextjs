"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#313338] px-6 text-center text-white">
      <div className="max-w-md space-y-4">
        <h1 className="text-2xl font-semibold">Impossible de charger l’application</h1>
        <p className="text-sm text-zinc-400">
          Une erreur est survenue pendant le chargement. Réessayez maintenant.
        </p>
        <button
          onClick={() => reset()}
          className="rounded-md bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
        >
          Réessayer
        </button>
      </div>
    </main>
  );
}
