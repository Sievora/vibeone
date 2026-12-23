/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Plus, ArrowRight, Check } from 'lucide-react';
import {
  SERVICE_OPTIONS,
  INITIAL_BRIEFS,
  ServiceOption,
  StudioSlide,
  StudioBrief,
  BriefAttachment,
  StudioTemplate,
} from './data/studioData';
import {
  BrandMark,
  SparkleEmblem,
  StudioAvatar,
  Object3DArtwork,
  VideoMotionArtwork,
  ImageCollageArtwork,
} from './components/StudioArtwork';
import { BriefComposer } from './components/BriefComposer';
import { StudioMenuDrawer } from './components/StudioMenuDrawer';
import { StudioProfileMenu } from './components/StudioProfileMenu';
import { StudioContactModal } from './components/StudioContactModal';
import { StudioTemplatesView } from './components/StudioTemplatesView';
import { StudioBriefsView } from './components/StudioBriefsView';

const SLIDE_ORDER: StudioSlide[] = ['hub', 'work', 'briefs'];

function getTimestampLabel(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `Today, ${hh}:${mm}`;
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState<StudioSlide>('hub');
  const [displayedSlide, setDisplayedSlide] = useState<StudioSlide>('hub');
  const [slidePhase, setSlidePhase] = useState<'idle' | 'exiting' | 'entering'>('idle');
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');
  const slideTimerRef = useRef<number | null>(null);

  const [selectedService, setSelectedService] = useState<ServiceOption | null>(null);
  const [briefText, setBriefText] = useState('');
  const [attachments, setAttachments] = useState<BriefAttachment[]>([]);
  const [briefs, setBriefs] = useState<StudioBrief[]>(INITIAL_BRIEFS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastExiting, setToastExiting] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const toastClearRef = useRef<number | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const composerInputRef = useRef<HTMLTextAreaElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const navigateToSlide = useCallback(
    (target: StudioSlide, explicitDir?: 'next' | 'prev') => {
      if (target === activeSlide) return;
      const currentIdx = SLIDE_ORDER.indexOf(activeSlide);
      const targetIdx = SLIDE_ORDER.indexOf(target);
      const dir = explicitDir ?? (targetIdx >= currentIdx ? 'next' : 'prev');

      setActiveSlide(target);
      setSlideDirection(dir);
      setSlidePhase('exiting');

      if (slideTimerRef.current) window.clearTimeout(slideTimerRef.current);
      slideTimerRef.current = window.setTimeout(() => {
        setDisplayedSlide(target);
        setSlidePhase('entering');
        slideTimerRef.current = window.setTimeout(() => {
          setSlidePhase('idle');
        }, 360);
      }, 190);
    },
    [activeSlide]
  );

  useEffect(() => {
    return () => {
      if (slideTimerRef.current) window.clearTimeout(slideTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (toastClearRef.current) window.clearTimeout(toastClearRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    if (toastClearRef.current) window.clearTimeout(toastClearRef.current);
    setToastExiting(false);
    setToastMessage(message);

    toastTimerRef.current = window.setTimeout(() => {
      setToastExiting(true);
      toastClearRef.current = window.setTimeout(() => {
        setToastMessage(null);
        setToastExiting(false);
      }, 200);
    }, 3800);
  }, []);

  const goNextSlide = useCallback(() => {
    const idx = SLIDE_ORDER.indexOf(activeSlide);
    const next = SLIDE_ORDER[(idx + 1) % SLIDE_ORDER.length];
    navigateToSlide(next, 'next');
  }, [activeSlide, navigateToSlide]);

  const goPrevSlide = useCallback(() => {
    const idx = SLIDE_ORDER.indexOf(activeSlide);
    const prev = SLIDE_ORDER[(idx - 1 + SLIDE_ORDER.length) % SLIDE_ORDER.length];
    navigateToSlide(prev, 'prev');
  }, [activeSlide, navigateToSlide]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || menuOpen || contactOpen) return;
      if (event.key === 'ArrowRight') goNextSlide();
      if (event.key === 'ArrowLeft') goPrevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNextSlide, goPrevSlide, menuOpen, contactOpen]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 60) return;
    if (delta > 0) goNextSlide();
    else goPrevSlide();
  };

  const handleStartNewBrief = () => {
    navigateToSlide('hub');
    setSelectedService(null);
    setBriefText('');
    setAttachments([]);
    window.setTimeout(() => composerInputRef.current?.focus(), 260);
  };

  const handleSelectServiceCard = (service: ServiceOption) => {
    setSelectedService(service);
    if (!briefText.trim()) {
      setBriefText(service.suggestedBrief);
    }
    window.setTimeout(() => composerInputRef.current?.focus(), 50);
  };

  const handleSelectTemplate = (template: StudioTemplate) => {
    const matchedService =
      SERVICE_OPTIONS.find((item) => item.id === template.category) ?? SERVICE_OPTIONS[0];
    setSelectedService(matchedService);
    setBriefText(template.briefText);
    navigateToSlide('hub', 'prev');
    window.setTimeout(() => composerInputRef.current?.focus(), 260);
  };

  const handleAddAttachment = (attachment: BriefAttachment) => {
    setAttachments((prev) => [...prev, attachment]);
  };

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleSubmitBrief = () => {
    const trimmed = briefText.trim();
    if (!trimmed && attachments.length === 0) return;

    setIsSubmitting(true);
    const activeService = selectedService ?? SERVICE_OPTIONS[0];
    const generatedTitle = trimmed
      ? trimmed.split(/[.!?\n]/)[0].slice(0, 44).trim() +
        (trimmed.length > 44 ? '…' : '')
      : `${activeService.fullTitle} Brief`;

    window.setTimeout(() => {
      const newBrief: StudioBrief = {
        id: `brief-${Date.now()}`,
        title: generatedTitle,
        category: activeService.id,
        categoryLabel:
          activeService.id === '3d-object'
            ? '3D Object'
            : activeService.id === 'video'
            ? 'Motion Film'
            : 'Campaign Imagery',
        message:
          trimmed ||
          `Submitted ${attachments.length} reference file${attachments.length > 1 ? 's' : ''} for studio review.`,
        attachments,
        status: 'In Review',
        createdAt: getTimestampLabel(),
        turnaround: activeService.turnaround,
      };

      setBriefs((prev) => [newBrief, ...prev]);
      setBriefText('');
      setAttachments([]);
      setSelectedService(null);
      setIsSubmitting(false);
      showToast('Brief sent to Sievora Studio');
    }, 240);
  };

  const handleCycleBriefStatus = (id: string) => {
    setBriefs((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus: StudioBrief['status'] =
          item.status === 'In Review'
            ? 'In Production'
            : item.status === 'In Production'
            ? 'Delivered'
            : 'In Review';
        return { ...item, status: nextStatus };
      })
    );
  };

  const handleDeleteBrief = (id: string) => {
    setBriefs((prev) => prev.filter((item) => item.id !== id));
  };

  const swipeLabel =
    activeSlide === 'hub'
      ? 'Swipe for More'
      : activeSlide === 'work'
      ? 'View Active Briefs'
      : 'Back to Studio';

  const slideAnimationClass =
    slidePhase === 'exiting'
      ? slideDirection === 'next'
        ? 'anim-slide-out-left pointer-events-none'
        : 'anim-slide-out-right pointer-events-none'
      : slidePhase === 'entering'
      ? slideDirection === 'next'
        ? 'anim-slide-in-next'
        : 'anim-slide-in-prev'
      : '';

  return (
    <div
      className="min-h-screen studio-shell flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-5 sm:py-7"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top outer frame bar — quiet minimal balance matching screenshot */}
      <header className="anim-fade-down w-full max-w-[1280px] mx-auto flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => navigateToSlide('hub')}
          className="inline-flex items-center gap-2.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] rounded-lg whitespace-nowrap shrink-0"
          aria-label="Sievora Studio home"
        >
          <BrandMark className="w-[26px] h-[26px] transition-transform duration-200 group-hover:scale-105" />
          <span className="text-[19px] font-bold tracking-[-0.03em] text-[#111317]">
            Sievora
          </span>
        </button>

        <nav className="flex items-center gap-5 sm:gap-7" aria-label="Primary navigation">
          {(
            [
              { id: 'hub', label: 'Studio' },
              { id: 'work', label: 'Work' },
              { id: 'briefs', label: 'Briefs' },
            ] as { id: StudioSlide; label: string }[]
          ).map((item) => {
            const isActive = activeSlide === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToSlide(item.id)}
                className={`relative text-[15px] sm:text-[16px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] rounded ${
                  isActive
                    ? 'text-[#393f4a]'
                    : 'text-[#8b909a] hover:text-[#111317]'
                }`}
              >
                {item.label}
                {item.id === 'briefs' && briefs.length > 0 && (
                  <span className="ml-1 text-[12px] text-[#9aa0ab] tabular-nums">
                    {briefs.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main centered floating soft-glass showcase card */}
      <main className="w-full flex-1 flex flex-col items-center justify-center py-7 sm:py-10">
        <section
          aria-label="Sievora Studio Workspace"
          className="anim-card-rise relative overflow-hidden w-full max-w-[740px] showcase-card rounded-[38px] sm:rounded-[52px] px-5 py-6 sm:px-10 sm:py-9 transition-all duration-300 flex flex-col"
        >
          {/* Inner card header bar matching screenshot */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 sm:gap-6 min-w-0">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open studio navigation"
                className="w-11 h-11 rounded-full inline-flex flex-col items-center justify-center gap-[6px] hover:bg-[#eef3f9]/80 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff]"
              >
                <span className="w-6 h-[2px] rounded-full bg-[#111317]" />
                <span className="w-6 h-[2px] rounded-full bg-[#111317]" />
              </button>

              <button
                type="button"
                onClick={() => navigateToSlide('hub')}
                className="text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] text-[#111317] hover:text-[#2d62f0] transition-colors truncate cursor-pointer"
              >
                Sievora Studio
              </button>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
              <div className="relative group/hint">
                <button
                  type="button"
                  onClick={handleStartNewBrief}
                  aria-label="Start a new brief"
                  className="w-12 h-12 sm:w-[58px] sm:h-[58px] rounded-full bg-white circle-action-shadow inline-flex items-center justify-center text-[#111317] hover:scale-[1.04] active:scale-[0.98] hover:text-[#2d62f0] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff]"
                >
                  <Plus className="w-6 h-6 sm:w-[26px] sm:h-[26px]" strokeWidth={1.7} />
                </button>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[calc(100%+8px)] left-1/2 -translate-x-1/2 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
                >
                  Start a new brief
                </div>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-label="Open account menu"
                  aria-expanded={profileOpen}
                  className="w-12 h-12 sm:w-[58px] sm:h-[58px] rounded-full overflow-hidden ring-2 ring-white/90 circle-action-shadow hover:scale-[1.04] active:scale-[0.98] transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff]"
                >
                  <StudioAvatar />
                </button>

                <StudioProfileMenu
                  open={profileOpen}
                  onClose={() => setProfileOpen(false)}
                  briefCount={briefs.length}
                  onNewBrief={handleStartNewBrief}
                  onViewBriefs={() => navigateToSlide('briefs')}
                  onOpenContact={() => setContactOpen(true)}
                />
              </div>
            </div>
          </div>

          {/* Slide Body with directional enter/exit transitions */}
          <div className={`mt-6 sm:mt-8 flex-1 flex flex-col ${slideAnimationClass}`}>
            {displayedSlide === 'hub' && (
              <div className="flex flex-col flex-1 justify-between">
                <div>
                  {/* Signature blue sparkle emblem */}
                  <div className="-ml-1.5 mb-3 sm:mb-4 anim-fade-up" style={{ animationDelay: '40ms' }}>
                    <SparkleEmblem className="w-12 h-12 sm:w-14 sm:h-14 anim-sparkle-float" />
                  </div>

                  {/* Greeting copy */}
                  <h1
                    className="anim-fade-up text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#111317] leading-tight"
                    style={{ animationDelay: '85ms' }}
                  >
                    Hi, there{' '}
                    <span className="inline-block origin-bottom-right" role="img" aria-label="wave">
                      👋
                    </span>
                  </h1>
                  <p
                    className="anim-fade-up mt-1.5 text-[15px] sm:text-[17px] text-[#4b525f] leading-[1.45] max-w-[46ch]"
                    style={{ animationDelay: '125ms' }}
                  >
                    Tell us what you need, and we&apos;ll handle the rest.
                  </p>

                  {/* 3-Card Creative Grid matching screenshot proportions */}
                  <div className="mt-7 sm:mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                    {SERVICE_OPTIONS.map((service, idx) => {
                      const isSelected = selectedService?.id === service.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleSelectServiceCard(service)}
                          aria-pressed={isSelected}
                          style={{ animationDelay: `${160 + idx * 55}ms` }}
                          className={`anim-fade-up group relative overflow-hidden rounded-[28px] sm:rounded-[30px] text-left aspect-[1.6/1] sm:aspect-[1/1.02] min-h-[178px] sm:min-h-[212px] p-5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] ${
                            service.cardClass
                          } ${
                            isSelected
                              ? 'ring-2 ring-[#43a1ff] -translate-y-1 shadow-[0_22px_38px_-18px_rgba(45,98,240,0.3)]'
                              : 'hover:-translate-y-1.5 hover:shadow-[0_20px_36px_-18px_rgba(32,56,112,0.2)]'
                          }`}
                        >
                          <div className="relative z-10 text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#111317]">
                            <span className="block">{service.titleTop}</span>
                            <span className="block">{service.titleBottom}</span>
                          </div>

                          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] sm:h-[60%] transition-transform duration-300 ease-out group-hover:scale-[1.06] group-hover:-translate-y-0.5">
                            {service.id === '3d-object' ? (
                              <Object3DArtwork />
                            ) : service.id === 'video' ? (
                              <VideoMotionArtwork />
                            ) : (
                              <ImageCollageArtwork />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inline submission confirmation message (only visible briefly after send) */}
                {toastMessage && (
                  <div
                    role="status"
                    className={`mt-5 flex items-center justify-between gap-3 rounded-2xl bg-[#eef6ff] px-4 py-2.5 text-[13px] text-[#1a49c4] ${
                      toastExiting ? 'anim-pop-out' : 'anim-pop-in'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                      <span>{toastMessage}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateToSlide('briefs')}
                      className="font-semibold underline underline-offset-2 hover:text-[#111317] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View brief
                    </button>
                  </div>
                )}

                {/* Bottom floating white composer card */}
                <div className="mt-6 sm:mt-7 anim-fade-up" style={{ animationDelay: '260ms' }}>
                  <BriefComposer
                    value={briefText}
                    onChange={setBriefText}
                    attachments={attachments}
                    onAddAttachment={handleAddAttachment}
                    onRemoveAttachment={handleRemoveAttachment}
                    selectedService={selectedService}
                    onClearService={() => setSelectedService(null)}
                    onSubmit={handleSubmitBrief}
                    isSubmitting={isSubmitting}
                    inputRef={composerInputRef}
                  />
                </div>
              </div>
            )}

            {displayedSlide === 'work' && (
              <StudioTemplatesView onSelectTemplate={handleSelectTemplate} />
            )}

            {displayedSlide === 'briefs' && (
              <StudioBriefsView
                briefs={briefs}
                onCycleStatus={handleCycleBriefStatus}
                onDeleteBrief={handleDeleteBrief}
                onStartNewBrief={handleStartNewBrief}
              />
            )}
          </div>

          <StudioMenuDrawer
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            activeSlide={activeSlide}
            onNavigate={navigateToSlide}
            briefCount={briefs.length}
            onQuickStart={(service) => {
              navigateToSlide('hub', 'prev');
              handleSelectServiceCard(service);
            }}
            onOpenContact={() => setContactOpen(true)}
          />
        </section>

        {/* Quiet slide indicator dots */}
        <div
          className="anim-fade-up mt-5 flex items-center gap-2"
          style={{ animationDelay: '300ms' }}
          role="tablist"
          aria-label="Workspace slides"
        >
          {SLIDE_ORDER.map((slide) => {
            const active = activeSlide === slide;
            return (
              <button
                key={slide}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to ${slide} view`}
                onClick={() => navigateToSlide(slide)}
                className={`h-1.5 rounded-full transition-all duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                  active ? 'w-6 bg-[#4b5563]' : 'w-1.5 bg-[#c8ccd3] hover:bg-[#9aa0aa]'
                }`}
              />
            );
          })}
        </div>
      </main>

      {/* Bottom outer frame bar matching screenshot */}
      <footer
        className="anim-fade-up w-full max-w-[1280px] mx-auto flex items-center justify-between gap-4 text-[14px] sm:text-[16px]"
        style={{ animationDelay: '220ms' }}
      >
        <button
          type="button"
          onClick={() => setContactOpen(true)}
          className="text-[#8b909a] hover:text-[#111317] transition-colors tracking-[-0.01em] cursor-pointer whitespace-nowrap"
        >
          sievora.studio
        </button>

        <button
          type="button"
          onClick={goNextSlide}
          className="group inline-flex items-center gap-2 text-[#8b909a] hover:text-[#111317] transition-colors tracking-[-0.01em] cursor-pointer whitespace-nowrap"
        >
          <span>{swipeLabel}</span>
          <ArrowRight
            className="w-[18px] h-[18px] transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </button>
      </footer>

      {/* Contact Dialog */}
      <StudioContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
