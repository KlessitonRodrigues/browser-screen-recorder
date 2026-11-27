'use client';

import { recordingFormats } from '@/src/hooks/hooks.use.screen.recording';
import { RECORDER_SETUP_ITEMS } from '@/constants/recorder';

interface SetupPanelProps {
  microphone: boolean;
  setMicrophone: (val: boolean) => void;
  systemAudio: boolean;
  setSystemAudio: (val: boolean) => void;
  estimatedSizeFormatted: string;
  format: string;
  setFormat: (val: any) => void;
  canDownload: boolean;
  downloadRecording: () => void;
}

export const SetupPanel = ({
  microphone,
  setMicrophone,
  systemAudio,
  setSystemAudio,
  estimatedSizeFormatted,
  format,
  setFormat,
  canDownload,
  downloadRecording,
}: SetupPanelProps) => (
  <aside className="flex flex-col rounded-xl border border-base-300 bg-base-200/60 p-5">
    <h2 className="text-base font-bold">Recording setup</h2>

    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm text-base-content/70">Microphone</span>
        <input
          type="checkbox"
          className="toggle toggle-sm toggle-success"
          checked={microphone}
          onChange={event => setMicrophone(event.target.checked)}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-base-content/70">System audio</span>
        <input
          type="checkbox"
          className="toggle toggle-sm toggle-success"
          checked={systemAudio}
          onChange={event => setSystemAudio(event.target.checked)}
        />
      </div>
      {RECORDER_SETUP_ITEMS.map(item => (
        <div key={item.label} className="flex items-center justify-between">
          <span className="text-sm text-base-content/70">{item.label}</span>
          <span className="text-sm font-semibold">{item.value}</span>
        </div>
      ))}
      <div className="flex items-center justify-between">
        <span className="text-sm text-base-content/70">Estimated size</span>
        <span className="text-sm font-semibold">{estimatedSizeFormatted}</span>
      </div>
    </div>

    <div className="my-4 border-t border-base-300" />

    <p className="text-[11px] font-semibold uppercase tracking-wider text-base-content/40">
      Format
    </p>

    <div className="mt-2 space-y-1">
      {recordingFormats.map(option => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center justify-between rounded-lg px-1 py-1.5"
        >
          <span className="flex items-center gap-2.5">
            <input
              type="radio"
              name="format"
              value={option.value}
              className="radio radio-sm radio-primary"
              checked={format === option.value}
              onChange={() => setFormat(option.value)}
            />
            <span className="text-sm font-medium">{option.value}</span>
          </span>
          <span className="text-[11px] text-base-content/50">{option.description}</span>
        </label>
      ))}
    </div>

    <p className="mt-6 text-center text-[11px] text-base-content/40">
      Auto-saved on this device
    </p>

    <button
      type="button"
      onClick={downloadRecording}
      disabled={!canDownload}
      className="btn btn-primary mt-2 h-12 min-h-0 w-full gap-2 rounded-xl text-sm font-semibold"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"
        />
      </svg>
      Download
    </button>
  </aside>
);
