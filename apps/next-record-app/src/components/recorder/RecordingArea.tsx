'use client';

import { Button, Icons } from '@services/daisy-ui-storybook';

interface RecordingAreaProps {
  status: string;
  previewUrl: string | null;
  isLive: boolean;
  previewVideoRef: React.RefObject<HTMLVideoElement | null>;
  startRecording: () => void;
  elapsedTimeFormatted: string;
  handlePrimaryAction: () => void;
  primaryLabel: string;
  stopRecording: () => void;
}

export const RecordingArea = ({
  status,
  previewUrl,
  isLive,
  previewVideoRef,
  startRecording,
  elapsedTimeFormatted,
  handlePrimaryAction,
  primaryLabel,
  stopRecording,
}: RecordingAreaProps) => (
  <div className="space-y-4">
    <section className="relative aspect-video overflow-hidden rounded-xl border border-base-300 bg-[#0f172a]">
      {status === 'finished' && previewUrl ? (
        <video
          src={previewUrl}
          className="absolute inset-0 h-full w-full object-contain"
          controls
          autoPlay
        />
      ) : (
        <>
          {isLive && (
            <video
              ref={previewVideoRef}
              className="absolute inset-0 h-full w-full object-contain"
              autoPlay
              muted
              playsInline
            />
          )}

          {status === 'idle' && (
            <button
              type="button"
              onClick={startRecording}
              aria-label="Start recording"
              className="group absolute inset-0 flex items-center justify-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary ring-8 ring-primary/15 transition-transform group-hover:scale-105">
                <Icons iconType="play" iconSize="1.75rem" className="ml-1 text-primary-content" />
              </span>
            </button>
          )}

          {isLive && (
            <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur">
              <span
                className={`h-2 w-2 rounded-full bg-error ${
                  status === 'recording' ? 'animate-pulse' : ''
                }`}
              />
              {status === 'recording' ? 'REC' : 'PAUSED'}
            </div>
          )}

          <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 font-mono text-xs text-white backdrop-blur">
            <span className="h-2.5 w-2.5 rounded-full bg-error" />
            <span>{elapsedTimeFormatted}</span>
          </div>
        </>
      )}
    </section>

    <div className="flex items-center gap-3">
      <Button
        onClick={handlePrimaryAction}
        className="btn btn-primary h-12 min-h-0 gap-2 rounded-xl px-5 text-sm font-semibold"
      >
        {status === 'recording' ? (
          <Icons iconType="pause" iconSize="1rem" />
        ) : (
          <Icons iconType="play" iconSize="1rem" />
        )}
        {primaryLabel}
      </Button>

      {isLive && (
        <Button
          onClick={stopRecording}
          className="btn btn-outline h-12 min-h-0 gap-2 rounded-xl border-base-300 px-4 text-sm font-medium"
        >
          <Icons iconType="stop" iconSize="0.875rem" />
          Stop
        </Button>
      )}
    </div>
  </div>
);
