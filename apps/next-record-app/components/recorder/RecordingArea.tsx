'use client';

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
                <svg
                  className="ml-1 h-7 w-7 text-primary-content"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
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
      <button
        type="button"
        onClick={handlePrimaryAction}
        className="btn btn-primary h-12 min-h-0 gap-2 rounded-xl px-5 text-sm font-semibold"
      >
        {status === 'recording' ? (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
          </svg>
        ) : (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
        {primaryLabel}
      </button>

      {isLive && (
        <button
          type="button"
          onClick={stopRecording}
          className="btn btn-outline h-12 min-h-0 gap-2 rounded-xl border-base-300 px-4 text-sm font-medium"
        >
          <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="1.5" />
          </svg>
          Stop
        </button>
      )}
    </div>
  </div>
);
