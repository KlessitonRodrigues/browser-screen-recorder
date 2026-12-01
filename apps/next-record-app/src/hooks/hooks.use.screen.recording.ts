'use client';

import type { Dispatch, RefObject, SetStateAction } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

export type recordingStatus = 'idle' | 'recording' | 'paused' | 'finished';
export type recordingFormat = 'MP4' | 'WEBM';

export interface recordingFormatOption {
  value: recordingFormat;
  description: string;
}

export const recordingFormats: recordingFormatOption[] = [
  { value: 'MP4', description: 'Best quality' },
  { value: 'WEBM', description: 'Web native' },
];

const VIDEO_BITS_PER_SECOND = 5_000_000;

interface UseScreenRecording {
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<void>;
  pauseRecording: () => void;
  resumeRecording: () => void;
  status: recordingStatus;
  elapsedTime: number;
  elapsedTimeFormatted: string;
  estimatedSizeFormatted: string;
  isLive: boolean;
  primaryLabel: string;
  handlePrimaryAction: () => void;
  previewVideoRef: RefObject<HTMLVideoElement | null>;
  videoBlob: Blob | null;
  previewUrl: string | null;
  canDownload: boolean;
  downloadRecording: () => void;
  error: Error | null;
  format: recordingFormat;
  setFormat: Dispatch<SetStateAction<recordingFormat>>;
  microphone: boolean;
  setMicrophone: Dispatch<SetStateAction<boolean>>;
  systemAudio: boolean;
  setSystemAudio: Dispatch<SetStateAction<boolean>>;
}

interface UseScreenRecordingOptions {
  onRecordingComplete?: (blob: Blob, url: string) => void;
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const formatFileSize = (bytes: number): string => {
  if (bytes <= 0) return '0 MB';
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const getMimeType = (format: recordingFormat): string => {
  const candidates =
    format === 'MP4'
      ? ['video/mp4;codecs=h264', 'video/mp4']
      : ['video/webm;codecs=vp9', 'video/webm'];

  return candidates.find(type => MediaRecorder.isTypeSupported(type)) ?? '';
};
export const useScreenRecording = ({
  onRecordingComplete,
}: UseScreenRecordingOptions = {}): UseScreenRecording => {
  const { t } = useTranslation();
  const [status, setStatus] = useState<recordingStatus>('idle');
  const [elapsedTime, setElapsedTime] = useState(0);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [format, setFormat] = useState<recordingFormat>('MP4');
  const [microphone, setMicrophone] = useState(false);
  const [systemAudio, setSystemAudio] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [recordedBytes, setRecordedBytes] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (previewVideoRef.current) {
      previewVideoRef.current.srcObject = stream;
    }
  }, [stream, status]);

  useEffect(() => {
    return () => {
      cleanup();
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const cleanup = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.removeEventListener('dataavailable', handleDataAvailable);
      mediaRecorderRef.current.removeEventListener('stop', handleStop);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  }, []);

  const handleDataAvailable = useCallback((event: BlobEvent) => {
    if (event.data.size > 0) {
      chunksRef.current.push(event.data as Blob);
      setRecordedBytes(previous => previous + event.data.size);
    }
  }, []);

  const handleStop = useCallback(() => {
    const type = mediaRecorderRef.current?.mimeType || 'video/webm';
    const blob = new Blob(chunksRef.current, { type });
    const url = URL.createObjectURL(blob);
    setVideoBlob(blob);
    setPreviewUrl(url);
    onRecordingComplete?.(blob, url);
  }, [onRecordingComplete]);

  const startRecording = async (): Promise<void> => {
    cleanup();
    setError(null);
    chunksRef.current = [];
    setRecordedBytes(0);

    try {
      streamRef.current = await navigator.mediaDevices.getDisplayMedia({
        video: {
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          frameRate: { ideal: 60, max: 60 },
        },
        audio: microphone || systemAudio,
      });
      setStream(streamRef.current);

      const mimeType = getMimeType(format);
      const mediaRecorder = new MediaRecorder(streamRef.current, {
        ...(mimeType ? { mimeType } : {}),
        videoBitsPerSecond: VIDEO_BITS_PER_SECOND,
      });

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.addEventListener('dataavailable', handleDataAvailable);
      mediaRecorder.addEventListener('stop', handleStop);

      mediaRecorder.start(1000);

      streamRef.current.getVideoTracks()[0].onended = () => {
        stopRecording();
      };

      setStatus('recording');
      setElapsedTime(0);

      timerRef.current = window.setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to start recording');
      setError(error);
      setStatus('idle');
      setStream(null);
    }
  };

  const stopRecording = async (): Promise<void> => {
    if (mediaRecorderRef.current && (status === 'recording' || status === 'paused')) {
      mediaRecorderRef.current.stop();
      setStatus('finished');
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setStream(null);
  };

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && status === 'recording') {
      mediaRecorderRef.current.pause();
      setStatus('paused');

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  }, [status]);

  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && status === 'paused') {
      mediaRecorderRef.current.resume();
      setStatus('recording');

      timerRef.current = window.setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    }
  }, [status]);

  const handlePrimaryAction = () => {
    if (status === 'recording') {
      pauseRecording();
      return;
    }

    if (status === 'paused') {
      resumeRecording();
      return;
    }

    startRecording();
  };

  const downloadRecording = useCallback(() => {
    if (!previewUrl) return;

    const link = document.createElement('a');
    link.href = previewUrl;

    const now = new Date();
    const date = now.getDate().toString().padStart(2, '0');
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');

    const timestamp = `D${date}-${month}-T${hours}-${minutes}`;
    const extension = format.toLowerCase();

    link.download = `recording-${timestamp}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, [previewUrl, format]);

  const estimatedBytes = recordedBytes || Math.round((elapsedTime * VIDEO_BITS_PER_SECOND) / 8);
  const estimatedSizeFormatted = formatFileSize(estimatedBytes);

  const primaryLabel =
    status === 'recording'
      ? t('recorder_pause')
      : status === 'paused'
        ? t('recorder_resume')
        : status === 'finished'
          ? t('recorder_record_again')
          : t('recorder_start');

  return {
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    status,
    elapsedTime,
    elapsedTimeFormatted: formatTime(elapsedTime),
    estimatedSizeFormatted,
    isLive: status === 'recording' || status === 'paused',
    primaryLabel,
    handlePrimaryAction,
    previewVideoRef,
    videoBlob,
    previewUrl,
    canDownload: Boolean(previewUrl),
    downloadRecording,
    error,
    format,
    setFormat,
    microphone,
    setMicrophone,
    systemAudio,
    setSystemAudio,
  };
};

export default useScreenRecording;
