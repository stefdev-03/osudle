import { OsudleGame } from '@/components/OsudleGame';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-neutral-300 bg-white/80 px-4 py-4 sm:py-5">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <h1 className="text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            osu<span className="text-[#c8195b]">!</span>dle
          </h1>
          <p className="mt-1 text-sm text-neutral-700">
            Guess today&apos;s osu! player from their country, devices, age, peak rank, and active years.
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 px-4 py-6 sm:gap-6 sm:py-8">
        <OsudleGame />
      </main>

      <footer className="border-t border-neutral-300 bg-white/60 px-4 py-4">
        <div className="mx-auto max-w-5xl text-center text-xs text-neutral-600">
          Resets daily at 00:00 UTC. Progress is saved in your browser.
        </div>
      </footer>
    </div>
  );
}
