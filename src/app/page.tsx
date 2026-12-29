import { HelpButton } from '@/components/HelpButton';
import { OsudleGame } from '@/components/OsudleGame';
import { SettingsButton } from '@/components/SettingsButton';

export default function Home() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <header className="px-4 pt-6 pb-2">
        <div className="mx-auto flex max-w-5xl items-center justify-center gap-3">
          <span aria-hidden="true" className="h-11 w-[92px] shrink-0" />
          <h1 className="font-title text-3xl font-black tracking-tight text-neutral-950 sm:text-4xl dark:text-neutral-50">
            osu<span className="text-[#ff007f] dark:text-[#ff2a93]">!</span>dle
          </h1>
          <div className="flex items-center gap-1">
            <SettingsButton />
            <HelpButton />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-5 px-4 py-5 sm:gap-6 sm:py-6">
        <OsudleGame />
      </main>

      <footer className="px-4 py-5">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-1 text-center text-xs font-medium text-neutral-900 dark:text-neutral-300">
          <p>Resets daily at 00:00 UTC. Progress is saved in your browser.</p>
          <p>osu!dle is a fan project and is not affiliated with or endorsed by ppy Pty Ltd.</p>
        </div>
      </footer>
    </div>
  );
}
