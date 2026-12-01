'use client';

import { Button, Icons, Row, SwapElements, Text } from '@services/daisy-ui-storybook';
import { useTranslation } from 'react-i18next';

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
}: RecorderHeaderProps) => {
  const { t } = useTranslation();

  return (
    <Row gap={4} flexX="between" className="w-full border-b border-base-300 px-5 py-4 md:px-6">
      <Row gap={3} className="w-auto">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Icons iconType="play" iconSize="1rem" className="text-primary-content" />
        </div>
        <Text bold children={t('app_title')} />
      </Row>

      <Row gap={2} flexX="end" className="w-auto">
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
          <SwapElements
            active={isDark}
            swapEffect="rotate"
            offElement={<Icons iconType="sun" iconSize="1rem" />}
            onElement={<Icons iconType="moon" iconSize="1rem" />}
          />
        </Button>
      </Row>
    </Row>
  );
};
