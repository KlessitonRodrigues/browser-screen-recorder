'use client';

import { Button, Icons, Row, Text } from '@services/daisy-ui-storybook';

interface RecorderHeaderProps {
  toggleLanguage: () => void;
  toggleTheme: () => void;
  language: string;
  isDark: boolean;
}

export const RecorderHeader = ({
  toggleLanguage,
  toggleTheme,
  language,
  isDark,
}: RecorderHeaderProps) => (
  <header className="flex items-center justify-between gap-4 border-b border-base-300 px-5 py-4 md:px-6">
    <Row gap={3} className="flex items-center">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <Icons iconType="play" iconSize="1rem" className="text-primary-content" />
      </div>
      <Text bold children="Screen Recorder" />
    </Row>

    <Row gap={2} flexX="end" className="flex items-center">
      <Button
        onClick={toggleLanguage}
        className="flex h-8 w-16 items-center justify-center gap-1.5 rounded-lg border border-base-300 bg-base-100 text-xs font-semibold text-base-content/70 transition-colors hover:bg-base-200"
      >
        <Icons iconType="globe" iconSize="1rem" />
        {language.toUpperCase()}
      </Button>

      <Button
        onClick={toggleTheme}
        className="flex h-8 w-16 items-center justify-center rounded-lg border border-base-300 bg-base-100 text-base-content/70 transition-colors hover:bg-base-200"
      >
        {isDark ? (
          <Icons iconType="sun" iconSize="1rem" />
        ) : (
          <Icons iconType="moon" iconSize="1rem" />
        )}
      </Button>
    </Row>
  </header>
);
