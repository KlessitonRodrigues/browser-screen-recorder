/* eslint-disable react/no-unescaped-entities */
'use client';

import { useLanguage } from '@/src/hooks/hooks.use.language';
import { useScreenRecording } from '@/src/hooks/hooks.use.screen.recording';
import { useTheme } from '@/src/hooks/hooks.use.theme';
import { RecorderHeader } from '@/components/recorder/RecorderHeader';
import { RecordingArea } from '@/components/recorder/RecordingArea';
import { SetupPanel } from '@/components/recorder/SetupPanel';

const App = () => {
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
    <div className="min-h-screen bg-base-200 px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
        <RecorderHeader 
          toggleLanguage={toggleLanguage} 
          toggleTheme={toggleTheme} 
          language={language} 
          isDark={isDark} 
        />

        <main className="space-y-6 p-5 md:p-6">
          {error && (
            <div className="alert alert-error">
              <span>{error.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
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
          </div>

          <p className="text-center text-[13px] text-base-content/50">
            Your recording never leaves this device — export when you are ready.
          </p>
        </main>
      </div>
    </div>
  );
};

export default App;
