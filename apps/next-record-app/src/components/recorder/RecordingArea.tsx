'use client';

import {
  Button,
  Card,
  Icons,
  If,
  Paper,
  Row,
  SwapElements,
  Text,
} from '@services/daisy-ui-storybook';
import { useTranslation } from 'react-i18next';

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
}: RecordingAreaProps) => {
  const { t } = useTranslation();

  return (
    <Paper className="flex flex-col gap-2 space-y-0 rounded-xl border border-base-300 bg-base-200/60 p-5">
      <Card className="relative aspect-video overflow-hidden rounded-xl border-base-300 bg-[#0f172a] p-0">
        <If
          condition={status === 'finished' && !!previewUrl}
          true={
            <video
              src={previewUrl ?? undefined}
              className="absolute inset-0 h-full w-full object-contain"
              controls
              autoPlay
            />
          }
          false={
            <>
              <If
                condition={isLive}
                true={
                  <video
                    ref={previewVideoRef}
                    className="absolute inset-0 h-full w-full object-contain"
                    autoPlay
                    muted
                    playsInline
                  />
                }
              />

              <If
                condition={status === 'idle'}
                true={
                  <button
                    type="button"
                    onClick={startRecording}
                    aria-label={t('recorder_start_aria')}
                    className="group absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary ring-8 ring-primary/15 transition-transform group-hover:scale-105">
                      <Icons
                        iconType="play"
                        iconSize="1.8rem"
                        className="ml-1 text-primary-content"
                      />
                    </span>
                  </button>
                }
              />

              <If
                condition={isLive}
                true={
                  <Row
                    gap={1}
                    className="absolute right-4 top-4 w-auto rounded-full bg-black/50 px-3 py-1.5 backdrop-blur"
                  >
                    <span
                      className={`h-2 w-2 rounded-full bg-error ${
                        status === 'recording' ? 'animate-pulse' : ''
                      }`}
                    />
                    <SwapElements
                      active={status === 'recording'}
                      swapEffect="flip"
                      offElement={
                        <Text
                          size="xs"
                          bold
                          className="text-primary-content"
                          children={t('recorder_rec')}
                        />
                      }
                      onElement={
                        <Text
                          size="xs"
                          bold
                          className="text-primary-content"
                          children={t('recorder_paused')}
                        />
                      }
                    />
                  </Row>
                }
              />

              <Row
                gap={2}
                className="absolute bottom-4 left-4 w-auto rounded-full bg-black/50 px-3 py-1.5 backdrop-blur"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-error" />
                <Text
                  size="xs"
                  className="text-primary-content"
                  children={elapsedTimeFormatted}
                />
              </Row>
            </>
          }
        />
      </Card>

      <div className="border-t border-base-300" />

      <Row gap={3} className="w-auto">
        <Button
          onClick={handlePrimaryAction}
          color="primary"
          className="h-12 w-48 min-h-0 gap-2 rounded-xl px-5 text-sm font-semibold"
        >
          <SwapElements
            active={status === 'recording'}
            swapEffect="rotate"
            offElement={<Icons iconType="pause" iconSize="1rem" />}
            onElement={<Icons iconType="play" iconSize="1rem" />}
          />
          {primaryLabel}
        </Button>

        <If
          condition={isLive}
          true={
            <Button
              onClick={stopRecording}
              mode="outline"
              className="h-12 w-32 min-h-0 gap-2 rounded-xl px-0 text-sm font-medium"
            >
              <Icons iconType="stop" iconSize="1rem" />
              {t('recorder_stop')}
            </Button>
          }
        />
      </Row>
    </Paper>
  );
};
