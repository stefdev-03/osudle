import { OsudleGame } from '@/components/OsudleGame';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-neutral-300 bg-white/90 px-4 py-3.5 dark:border-neutral-800 dark:bg-[#1c1c21]/90">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-3">
          <h1 className="text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl dark:text-neutral-50">
            osu<span className="text-[#e00076]">!</span>dle
          </h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 px-4 py-6 sm:gap-6 sm:py-8">
        <OsudleGame />
      </main>

      <footer className="border-t border-neutral-300 bg-white/80 px-4 py-3.5 dark:border-neutral-800 dark:bg-[#1c1c21]/80">
        <div className="mx-auto max-w-5xl text-center text-xs font-medium text-neutral-900 dark:text-neutral-300">
          Resets daily at 00:00 UTC. Progress is saved in your browser.
        </div>
      </footer>
    </div>
  );
}
