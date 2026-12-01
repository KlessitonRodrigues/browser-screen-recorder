'use client';

import { recordingFormats } from '@/src/hooks/hooks.use.screen.recording';
import { Button, Column, Icons, Paper, Row, Switch, Text } from '@services/daisy-ui-storybook';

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
  <Paper className="flex flex-col rounded-xl border border-base-300 bg-base-200/60 p-5">
    <Text bold children="Recording setup" />

    <Column gap={3} className="mt-4">
      <Row flexX="between">
        <Text size="sm" opacity="70" children="Microphone" />
        <Switch label="" checked={microphone} onChange={val => setMicrophone(val)} />
      </Row>
      <Row flexX="between">
        <Text size="sm" opacity="70" children="System audio" />
        <Switch label="" checked={systemAudio} onChange={val => setSystemAudio(val)} />
      </Row>
      <Row flexX="between">
        <Text size="sm" opacity="70" children="Estimated size" />
        <Text size="sm" bold children={estimatedSizeFormatted} />
      </Row>
    </Column>

    <div className="my-4 border-t border-base-300" />

    <Text
      children="Format"
      className="text-[11px] font-semibold uppercase tracking-wider text-base-content/40"
    />

    <Column gap={1} className="mt-2" flexX="between">
      {recordingFormats.map(option => (
        <label
          key={option.value}
          className="flex cursor-pointer items-center justify-between rounded-lg px-1 py-1.5"
        >
          <Row gap={2} className="flex items-center w-fit">
            <input
              type="radio"
              name="format"
              value={option.value}
              className="radio radio-sm radio-primary"
              checked={format === option.value}
              onChange={() => setFormat(option.value)}
            />
            <Text size="sm" children={option.value} />
          </Row>
          <Text size="xs" opacity="50" children={option.description} />
        </label>
      ))}
    </Column>

    <Column gap={0} className="!mt-auto">
      <Text
        children="Auto-saved on this device"
        className="mt-6 text-center text-[11px] text-base-content/40"
      />
      <Button
        onClick={downloadRecording}
        disabled={!canDownload}
        className="btn btn-primary mt-2 h-12 min-h-0 w-full gap-2 rounded-xl text-sm font-semibold"
      >
        <Icons iconType="download" iconSize="1rem" />
        Download
      </Button>
    </Column>
  </Paper>
);
