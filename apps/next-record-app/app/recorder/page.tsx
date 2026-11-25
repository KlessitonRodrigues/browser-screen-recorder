/* eslint-disable react/no-unescaped-entities */
'use client';

import { useScreenRecording } from '@/src/hooks/hooks.use.screen.recording';
import { useEffect, useState } from 'react';

type sourceOption = 'Screen' | 'Window' | 'Tab';
type formatOption = 'MP4' | 'GIF';

const sourceOptions: sourceOption[] = ['Screen', 'Window', 'Tab'];
const formatOptions: formatOption[] = ['MP4', 'GIF'];

const App = () => {
  const {
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    status,
    elapsedTime,
    elapsedTimeFormatted,
    previewUrl,
    error,
  } = useScreenRecording();

  const [source, setSource] = useState<sourceOption>('Screen');
  const [format, setFormat] = useState<formatOption>('MP4');
  const [microphone, setMicrophone] = useState(true);
  const [systemAudio, setSystemAudio] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
  }, [dark]);

  const totalSeconds = 24 * 60;
  const progress = status === 'finished' ? 100 : Math.min((elapsedTime / totalSeconds) * 100, 100);

  return (
    <div className="min-h-screen bg-base-200 px-4 py-6 md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm">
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
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[11px] font-medium text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Offline ready
            </span>
            <button
              type="button"
              aria-label="Help"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-base-300 text-xs font-semibold opacity-60"
            >
              ?
            </button>
            <button
              type="button"
              className="flex h-7 items-center justify-center rounded-full border border-base-300 px-2.5 text-[11px] font-semibold opacity-70"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setDark(value => !value)}
              aria-label="Toggle theme"
              className="flex h-7 w-7 items-center justify-center rounded-full opacity-60"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                />
              </svg>
            </button>
          </div>
        </header>

        <main className="space-y-6 p-5 md:p-6">
          {error && (
            <div className="alert alert-error">
              <span>{error.message}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
            <aside className="rounded-xl border border-base-300 bg-base-100 p-5">
              <h2 className="text-sm font-semibold">Recording setup</h2>

              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider opacity-50">
                  Source
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {sourceOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSource(option)}
                      className={`flex flex-col items-center gap-1.5 rounded-lg border py-2.5 text-[11px] font-medium transition-colors ${
                        source === option
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-base-300 opacity-70 hover:border-primary/50'
                      }`}
                    >
                      {option === 'Screen' && (
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      )}
                      {option === 'Window' && (
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM4 12h16v6H4z"
                          />
                        </svg>
                      )}
                      {option === 'Tab' && (
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 5h16v14H4zM4 9h16"
                          />
                        </svg>
                      )}
                      <span>{option}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider opacity-50">
                  Format
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {formatOptions.map(option => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormat(option)}
                      className={`rounded-lg border py-2 text-sm font-semibold transition-colors ${
                        format === option
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-base-300 opacity-70 hover:border-primary/50'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Microphone</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-sm toggle-success"
                    checked={microphone}
                    onChange={event => setMicrophone(event.target.checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">System audio</span>
                  <input
                    type="checkbox"
                    className="toggle toggle-sm toggle-success"
                    checked={systemAudio}
                    onChange={event => setSystemAudio(event.target.checked)}
                  />
                </div>
              </div>

              <div className="mt-5 border-t border-base-300 pt-4">
                <div className="flex items-start justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-wider opacity-50">
                    Elapsed time
                  </p>
                  <div className="text-right text-[11px] leading-tight opacity-50">
                    <div>60 FPS</div>
                    <div>1080p</div>
                  </div>
                </div>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight">
                  {elapsedTimeFormatted}
                </p>
              </div>

              <div className="mt-4 space-y-2">
                {status === 'idle' && (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="btn btn-primary h-11 min-h-0 w-full rounded-lg text-sm font-medium"
                  >
                    Start recording
                  </button>
                )}
                {status === 'recording' && (
                  <button
                    type="button"
                    onClick={pauseRecording}
                    className="btn btn-primary h-11 min-h-0 w-full rounded-lg text-sm font-medium"
                  >
                    Pause recording
                  </button>
                )}
                {status === 'paused' && (
                  <button
                    type="button"
                    onClick={resumeRecording}
                    className="btn btn-primary h-11 min-h-0 w-full rounded-lg text-sm font-medium"
                  >
                    Resume recording
                  </button>
                )}
                {status === 'finished' && (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="btn btn-primary h-11 min-h-0 w-full rounded-lg text-sm font-medium"
                  >
                    Record again
                  </button>
                )}

                {(status === 'recording' || status === 'paused') && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="btn btn-outline h-11 min-h-0 rounded-lg border-base-300 text-sm font-medium"
                    >
                      Stop &amp; save
                    </button>
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="btn h-11 min-h-0 rounded-lg border-0 bg-error/10 text-sm font-medium text-error hover:bg-error/20"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </aside>

            <section className="relative min-h-[360px] overflow-hidden rounded-xl border border-base-300 bg-[#0f172a] lg:min-h-[480px]">
              {status === 'finished' && previewUrl ? (
                <video
                  src={previewUrl}
                  className="absolute inset-0 h-full w-full object-contain"
                  controls
                  autoPlay
                />
              ) : (
                <>
                  <div className="absolute inset-0 p-3 md:p-5">
                    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-white/5">
                      <div className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-2">
                        <div className="flex gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                        </div>
                        <div className="mx-auto hidden rounded bg-white/5 px-12 py-0.5 text-[10px] text-white/40 sm:block">
                          screen-recorder.app
                        </div>
                      </div>

                      <div className="flex flex-1 gap-5 p-4 md:p-6">
                        <div className="hidden w-1/4 flex-col gap-2 sm:flex">
                          <div className="mb-3 h-7 w-7 rounded-full bg-primary" />
                          <div className="h-2 w-11/12 rounded bg-white/10" />
                          <div className="h-2 w-3/4 rounded bg-white/10" />
                          <div className="h-2 w-1/2 rounded bg-primary/70" />
                          <div className="mt-2 h-2 w-2/3 rounded bg-white/10" />
                          <div className="h-2 w-4/5 rounded bg-white/10" />
                          <div className="h-2 w-3/5 rounded bg-white/10" />
                        </div>

                        <div className="flex-1 space-y-2.5">
                          <div className="h-3 w-1/2 rounded bg-white/20" />
                          <div className="h-2 w-full rounded bg-white/10" />
                          <div className="h-2 w-5/6 rounded bg-white/10" />
                          <div className="h-2 w-2/3 rounded bg-white/10" />
                          <div className="mt-4 h-6 w-28 rounded bg-primary" />
                          <div className="h-2 w-1/3 rounded bg-white/10" />
                          <div className="mt-3 grid grid-cols-2 gap-3">
                            <div className="h-16 rounded bg-white/5" />
                            <div className="h-16 rounded bg-white/5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {status === 'recording' && (
                    <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur md:right-6 md:top-6">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-error" />
                      REC
                    </div>
                  )}

                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 md:inset-x-6 md:bottom-6">
                    <div className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 font-mono text-xs text-white backdrop-blur">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          status === 'recording' ? 'animate-pulse bg-error' : 'bg-error'
                        }`}
                      />
                      <span>{elapsedTimeFormatted}</span>
                    </div>
                    <div className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white/80 backdrop-blur">
                      {status === 'recording'
                        ? 'Recording'
                        : status === 'paused'
                          ? 'Paused'
                          : 'Ready'}
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>

          <div className="rounded-xl border border-base-300 bg-base-100 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Recording timeline</h2>
              <span className="text-[11px] opacity-50">Auto-saved locally</span>
            </div>

            <div className="mt-4">
              <div className="relative h-2.5 rounded-full bg-base-300">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-base-100 bg-primary shadow-sm"
                  style={{ left: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] opacity-50">
                <span>00:00</span>
                <span className="text-primary opacity-100">{elapsedTimeFormatted}</span>
                <span>24:00</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-base-300 pt-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium">Your recording never leaves this device</p>
                <p className="text-[11px] opacity-50">
                  Export when you are ready — no uploads, no accounts.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn btn-primary h-9 min-h-0 rounded-lg px-6 text-sm font-medium"
                >
                  Save MP4
                </button>
                <button
                  type="button"
                  className="btn btn-outline h-9 min-h-0 rounded-lg border-base-300 px-6 text-sm font-medium"
                >
                  Save GIF
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
