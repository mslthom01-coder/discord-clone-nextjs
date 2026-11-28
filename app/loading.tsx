export default function Loading() {
  return (
    <main className="flex h-full min-h-screen items-center justify-center bg-[#313338] text-white">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-white" />
        <p className="text-sm text-zinc-400">Chargement de l’application...</p>
      </div>
    </main>
  );
}
