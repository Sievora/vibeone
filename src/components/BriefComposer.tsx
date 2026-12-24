import React, { useRef, useState, useEffect } from 'react';
import {
  WandSparkles,
  Image as ImageIcon,
  Paperclip,
  Mic,
  ArrowUp,
  X,
  Square,
  FileText,
  AudioLines,
} from 'lucide-react';
import { BriefAttachment, ServiceOption } from '../data/studioData';

interface BriefComposerProps {
  value: string;
  onChange: (value: string) => void;
  attachments: BriefAttachment[];
  onAddAttachment: (attachment: BriefAttachment) => void;
  onRemoveAttachment: (id: string) => void;
  selectedService: ServiceOption | null;
  onClearService: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function BriefComposer({
  value,
  onChange,
  attachments,
  onAddAttachment,
  onRemoveAttachment,
  selectedService,
  onClearService,
  onSubmit,
  isSubmitting,
  inputRef,
}: BriefComposerProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [removingIds, setRemovingIds] = useState<string[]>([]);
  const [isShaking, setIsShaking] = useState(false);

  const triggerShake = () => {
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      setIsShaking(true);
      inputRef.current?.focus();
      window.setTimeout(() => setIsShaking(false), 440);
    });
  };

  const handleAnimatedRemove = (id: string) => {
    setRemovingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    window.setTimeout(() => {
      onRemoveAttachment(id);
      setRemovingIds((prev) => prev.filter((item) => item !== id));
    }, 170);
  };

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const canSubmit = (value.trim().length > 0 || attachments.length > 0) && !isSubmitting;

  const handleImagePick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    onAddAttachment({
      id: `img-${Date.now()}`,
      name: file.name,
      kind: 'image',
      sizeLabel: formatFileSize(file.size),
      previewUrl,
    });
    event.target.value = '';
  };

  const handleFilePick = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    onAddAttachment({
      id: `file-${Date.now()}`,
      name: file.name,
      kind: 'file',
      sizeLabel: formatFileSize(file.size),
    });
    event.target.value = '';
  };

  const handleMicToggle = () => {
    if (isRecording) {
      const duration = Math.max(1, recordSeconds);
      const mins = Math.floor(duration / 60);
      const secs = String(duration % 60).padStart(2, '0');
      onAddAttachment({
        id: `voice-${Date.now()}`,
        name: `Voice brief (${mins}:${secs})`,
        kind: 'voice',
        sizeLabel: `${duration}s note`,
      });
      setIsRecording(false);
      setRecordSeconds(0);
    } else {
      setRecordSeconds(0);
      setIsRecording(true);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (canSubmit) {
        onSubmit();
      } else if (!isSubmitting) {
        triggerShake();
      }
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (canSubmit) {
          onSubmit();
        } else if (!isSubmitting) {
          triggerShake();
        }
      }}
      className={`composer-surface rounded-[28px] sm:rounded-[32px] px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4 transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[#58adff]/30 ${
        isShaking ? 'anim-shake' : ''
      }`}
    >
      {/* Hidden file pickers */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImagePick}
        aria-label="Upload reference image"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx,.fig,.sketch,.psd,.ai,.zip,.txt"
        className="hidden"
        onChange={handleFilePick}
        aria-label="Attach brief document"
      />

      {/* Selected context indicator (quiet unboxed text line) */}
      {selectedService && (
        <div
          key={selectedService.id}
          className="mb-2.5 flex items-center justify-between gap-3 text-[12px] text-[#555b66] anim-pop-in"
        >
          <span className="truncate font-medium text-[#2d62f0]">
            {selectedService.fullTitle}
            <span className="mx-1.5 text-[#b5bbc6]" aria-hidden="true">·</span>
            <span className="font-normal text-[#6f7683]">{selectedService.turnaround}</span>
          </span>
          <button
            type="button"
            onClick={onClearService}
            className="inline-flex items-center gap-1 text-[#7b818c] hover:text-[#111317] transition-colors shrink-0 cursor-pointer"
            aria-label="Clear selected service"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Prompt row */}
      <div className="flex items-start gap-3">
        <div className="relative group/hint shrink-0">
          <button
            type="button"
            onClick={() => {
              const promptText =
                selectedService?.suggestedBrief ??
                'Create a calm, sunlit product launch campaign with 3D hero stills and a 15-second vertical motion cut.';
              onChange(promptText);
              inputRef.current?.focus();
            }}
            className="mt-0.5 text-[#757c87] hover:text-[#2d62f0] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] rounded-md"
            aria-label="Insert sample brief"
          >
            <WandSparkles className="w-[19px] h-[19px]" strokeWidth={1.75} />
          </button>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(100%+8px)] left-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
          >
            Insert sample brief
          </div>
        </div>

        <textarea
          ref={inputRef}
          rows={2}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            selectedService
              ? selectedService.promptPlaceholder
              : 'Describe your project brief...'
          }
          className="w-full resize-none bg-transparent text-[15px] leading-[1.45] text-[#111317] placeholder:text-[#7a808b] focus:outline-none min-h-[38px] max-h-[82px]"
          aria-label="Project brief description"
        />
      </div>

      {/* Attachment preview strip (only shown when populated) */}
      {attachments.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {attachments.map((item) => {
            const isRemoving = removingIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`group inline-flex items-center gap-2 rounded-xl bg-[#f3f6fb] px-2.5 py-1.5 text-[12px] text-[#353b45] ${
                  isRemoving ? 'anim-pop-out' : 'anim-pop-in'
                }`}
              >
                {item.kind === 'image' && item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="w-5 h-5 rounded object-cover"
                  />
                ) : item.kind === 'voice' ? (
                  <AudioLines className="w-3.5 h-3.5 text-[#2d62f0]" />
                ) : (
                  <FileText className="w-3.5 h-3.5 text-[#5b616e]" />
                )}
                <span className="max-w-[140px] truncate font-medium">{item.name}</span>
                <span className="text-[#8b909a] tabular-nums">{item.sizeLabel}</span>
                <button
                  type="button"
                  onClick={() => handleAnimatedRemove(item.id)}
                  className="text-[#8b909a] hover:text-[#111317] transition-colors cursor-pointer"
                  aria-label={`Remove ${item.name}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Action toolbar row */}
      <div className="mt-2.5 sm:mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="relative group/hint">
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#1d2129] hover:bg-[#f2f5fa] hover:text-[#2d62f0] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff]"
              aria-label="Upload reference image"
            >
              <ImageIcon className="w-[21px] h-[21px]" strokeWidth={1.7} />
            </button>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%+8px)] left-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
            >
              Upload reference image
            </div>
          </div>

          <div className="relative group/hint">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#1d2129] hover:bg-[#f2f5fa] hover:text-[#2d62f0] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff]"
              aria-label="Attach project file"
            >
              <Paperclip className="w-[20px] h-[20px]" strokeWidth={1.7} />
            </button>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
            >
              Attach project file
            </div>
          </div>

          <div className="relative group/hint">
            <button
              type="button"
              onClick={handleMicToggle}
              className={`h-10 rounded-full inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] ${
                isRecording
                  ? 'px-3.5 bg-[#ffeef0] text-[#d62f4b] hover:bg-[#ffe1e5]'
                  : 'w-10 text-[#1d2129] hover:bg-[#f2f5fa] hover:text-[#2d62f0]'
              }`}
              aria-label={isRecording ? 'Stop recording voice brief' : 'Record voice brief'}
            >
              {isRecording ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span className="text-[12px] font-semibold tabular-nums whitespace-nowrap">
                    0:{String(recordSeconds).padStart(2, '0')}
                  </span>
                </>
              ) : (
                <Mic className="w-[21px] h-[21px]" strokeWidth={1.7} />
              )}
            </button>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
            >
              {isRecording ? 'Stop recording voice brief' : 'Record voice brief'}
            </div>
          </div>
        </div>

        <div className="relative group/hint">
          <button
            type="submit"
            aria-label="Send project brief"
            className={`w-[50px] h-[50px] rounded-full inline-flex items-center justify-center text-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#43a1ff] ${
              canSubmit
                ? 'bg-gradient-to-b from-[#69baff] to-[#3f9eff] hover:from-[#53aeff] hover:to-[#298eff] hover:-translate-y-0.5 active:translate-y-0 send-button-shadow'
                : 'bg-gradient-to-b from-[#89c8ff] to-[#6fb8ff] opacity-90 hover:opacity-100 send-button-shadow'
            }`}
          >
            <ArrowUp
              className={`w-[22px] h-[22px] transition-transform duration-200 ${
                isSubmitting ? '-translate-y-1 opacity-60' : ''
              }`}
              strokeWidth={2}
            />
          </button>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[calc(100%+8px)] right-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
          >
            Send project brief
          </div>
        </div>
      </div>
    </form>
  );
}
