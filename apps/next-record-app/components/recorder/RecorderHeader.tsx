'use client';

import { useLanguage } from '@/src/hooks/hooks.use.language';
import { useTheme } from '@/src/hooks/hooks.use.theme';

interface RecorderHeaderProps {
  toggleLanguage: () => void;
  toggleTheme: () => void;
  language: string;
  isDark: boolean;
}

export const RecorderHeader = ({ toggleLanguage, toggleTheme, language, isDark }: RecorderHeaderProps) => (
  <header className="flex items-center justify-between gap-4 border-b border-base-300 px-5 py-4 md:px-6">
    <div className="flex items-center gap-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <svg className="h-4 w-4 text-primary-content" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      <span className="text-base font-bold">Screen Recorder</span>
    </div>

    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleLanguage}
        aria-label="Change language"
        className="flex h-8 w-16 items-center justify-center gap-1.5 rounded-lg border border-base-300 bg-base-100 text-xs font-semibold text-base-content/70 transition-colors hover:bg-base-200"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18" />
        </svg>
        {language.toUpperCase()}
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="flex h-8 w-16 items-center justify-center rounded-lg border border-base-300 bg-base-100 text-base-content/70 transition-colors hover:bg-base-200"
      >
        {isDark ? (
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              strokeLinecap="round"
              d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
            />
          </svg>
        ) : (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
        )}
      </button>
    </div>
  </header>
);
