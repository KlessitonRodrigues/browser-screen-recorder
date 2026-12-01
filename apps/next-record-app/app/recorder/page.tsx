'use client';

import { RecorderHeader } from '@/src/components/recorder/RecorderHeader';
import { RecordingArea } from '@/src/components/recorder/RecordingArea';
import { SetupPanel } from '@/src/components/recorder/SetupPanel';
import { useLanguage } from '@/src/hooks/hooks.use.language';
import { useScreenRecording } from '@/src/hooks/hooks.use.screen.recording';
import { useTheme } from '@/src/hooks/hooks.use.theme';
import { Alert, Column, If, Page, Paper, Row, Text } from '@services/daisy-ui-storybook';
import { useTranslation } from 'react-i18next';

const App = () => {
  const { t } = useTranslation();
  const {
    startRecording,
    stopRecording,
    status,
    elapsedTimeFormatted,
    estimatedSizeFormatted,
    isLive,
    primaryLabel,
    handlePrimaryAction,
    previewVideoRef,
    previewUrl,
    canDownload,
    downloadRecording,
    error,
    format,
    setFormat,
    microphone,
    setMicrophone,
    systemAudio,
    setSystemAudio,
  } = useScreenRecording();

  const { language, toggleLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  return (
    <Page className="px-4 py-6">
      <Paper className="mx-auto max-w-6xl space-y-0 overflow-hidden rounded-2xl border border-base-300 bg-base-100 p-0 shadow-sm">
        <RecorderHeader
          toggleLanguage={toggleLanguage}
          toggleTheme={toggleTheme}
          language={language}
          isDark={isDark}
        />

        <Column
          gap={6}
          className="p-5 md:p-6"
          children={
            <>
              <If condition={!!error} true={<Alert>{error?.message}</Alert>} />

              <Row
                flexY="stretch"
                gap={6}
                className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px]"
                children={
                  <>
                    <RecordingArea
                      status={status}
                      previewUrl={previewUrl}
                      isLive={isLive}
                      previewVideoRef={previewVideoRef}
                      startRecording={startRecording}
                      elapsedTimeFormatted={elapsedTimeFormatted}
                      handlePrimaryAction={handlePrimaryAction}
                      primaryLabel={primaryLabel}
                      stopRecording={stopRecording}
                    />

                    <SetupPanel
                      microphone={microphone}
                      setMicrophone={setMicrophone}
                      systemAudio={systemAudio}
                      setSystemAudio={setSystemAudio}
                      estimatedSizeFormatted={estimatedSizeFormatted}
                      format={format}
                      setFormat={setFormat}
                      canDownload={canDownload}
                      downloadRecording={downloadRecording}
                    />
                  </>
                }
              />

              <Text
                children={t('recorder_footnote')}
                className="text-center text-[13px] text-base-content/50"
              />
            </>
          }
        />
      </Paper>
    </Page>
  );
};

export default App;
