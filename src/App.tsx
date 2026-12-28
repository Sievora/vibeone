/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { flushSync } from 'react-dom';
import { Check } from 'lucide-react';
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
import { CursorRing } from './components/CursorRing';
import { LiquidPreloader } from './components/LiquidPreloader';
import { TiltCard } from './components/TiltCard';
import { StackedServiceDeck } from './components/StackedServiceDeck';
import { PageSkeleton } from './components/PageSkeleton';
import { ThemeToggleButton, ThemeMode } from './components/ThemeToggleButton';

function getTimestampLabel(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `Today, ${hh}:${mm}`;
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState<StudioSlide>('hub');
  const [displayedSlide, setDisplayedSlide] = useState<StudioSlide>('hub');
  const [contentVersion, setContentVersion] = useState(0);
  const [skeletonSlide, setSkeletonSlide] = useState<StudioSlide>('hub');
  const [slidePhase, setSlidePhase] = useState<'idle' | 'exiting' | 'skeleton' | 'revealing'>('idle');
  const [transitionRun, setTransitionRun] = useState<{
    id: number;
    target: StudioSlide;
    withSkeleton: boolean;
  } | null>(null);
  const transitionCounterRef = useRef(0);
  const visitedSlidesRef = useRef<Set<StudioSlide>>(new Set(['hub']));
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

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
  const [contactOrigin, setContactOrigin] = useState<{ x: number; y: number } | null>(null);
  const [appReady, setAppReady] = useState(false);

  const handleOpenContact = useCallback((origin?: { x: number; y: number }) => {
    setContactOrigin(origin ?? null);
    setContactOpen(true);
  }, []);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    try {
      return window.localStorage.getItem('sievora-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [fallbackWave, setFallbackWave] = useState<{ id: number; mode: ThemeMode } | null>(null);
  const waveIdRef = useRef(0);

  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('sievora-theme', theme);
    } catch {
      // Ignore storage errors in private contexts
    }
  }, [theme]);

  const handleTriggerTheme = useCallback((next: ThemeMode, origin: { x: number; y: number }) => {
    const root = document.documentElement;
    const endRadius = Math.hypot(
      Math.max(origin.x, window.innerWidth - origin.x),
      Math.max(origin.y, window.innerHeight - origin.y)
    );
    root.style.setProperty('--theme-origin-x', `${origin.x}px`);
    root.style.setProperty('--theme-origin-y', `${origin.y}px`);
    root.style.setProperty('--theme-radius', `${endRadius}px`);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!prefersReduced && typeof docWithTransition.startViewTransition === 'function') {
      docWithTransition.startViewTransition(() => {
        flushSync(() => {
          root.setAttribute('data-theme', next);
          setTheme(next);
        });
      });
      return;
    }

    root.setAttribute('data-theme', next);
    setTheme(next);

    if (!prefersReduced) {
      waveIdRef.current += 1;
      const currentId = waveIdRef.current;
      setFallbackWave({ id: currentId, mode: next });
      window.setTimeout(() => {
        setFallbackWave((prev) => (prev?.id === currentId ? null : prev));
      }, 520);
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setAppReady(true);
  }, []);

  const composerInputRef = useRef<HTMLTextAreaElement | null>(null);

  const navigateToSlide = useCallback(
    (target: StudioSlide) => {
      if (target === activeSlide) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const shouldShowSkeleton = !visitedSlidesRef.current.has(target);
      visitedSlidesRef.current.add(target);
      setActiveSlide(target);

      if (prefersReduced) {
        setTransitionRun(null);
        setDisplayedSlide(target);
        setSkeletonSlide(target);
        setContentVersion((v) => v + 1);
        setSlidePhase('idle');
        scrollContainerRef.current?.scrollTo({ top: 0 });
        return;
      }

      transitionCounterRef.current += 1;
      setSkeletonSlide(target);
      setSlidePhase('exiting');
      setTransitionRun({
        id: transitionCounterRef.current,
        target,
        withSkeleton: shouldShowSkeleton,
      });
    },
    [activeSlide]
  );

  useEffect(() => {
    if (!transitionRun) return;
    const { target, withSkeleton } = transitionRun;

    if (!withSkeleton) {
      // Already visited in this session: direct blurred cross-fade without skeleton replay
      const toReveal = window.setTimeout(() => {
        scrollContainerRef.current?.scrollTo({ top: 0 });
        setDisplayedSlide(target);
        setContentVersion((v) => v + 1);
        setSlidePhase('revealing');
      }, 240);

      const toIdle = window.setTimeout(() => {
        setSlidePhase('idle');
        setTransitionRun(null);
      }, 720);

      return () => {
        window.clearTimeout(toReveal);
        window.clearTimeout(toIdle);
      };
    }

    // First visit this session: blur out -> 2s target skeleton -> blurred cross-fade reveal
    const toSkeleton = window.setTimeout(() => {
      scrollContainerRef.current?.scrollTo({ top: 0 });
      setSlidePhase('skeleton');
    }, 240);

    const toReveal = window.setTimeout(() => {
      setDisplayedSlide(target);
      setContentVersion((v) => v + 1);
      setSlidePhase('revealing');
    }, 2240);

    const toIdle = window.setTimeout(() => {
      setSlidePhase('idle');
      setTransitionRun(null);
    }, 2740);

    return () => {
      window.clearTimeout(toSkeleton);
      window.clearTimeout(toReveal);
      window.clearTimeout(toIdle);
    };
  }, [transitionRun]);

  useEffect(() => {
    return () => {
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

  const handleStartNewBrief = () => {
    const switching = activeSlide !== 'hub';
    navigateToSlide('hub');
    setSelectedService(null);
    setBriefText('');
    setAttachments([]);
    window.setTimeout(() => composerInputRef.current?.focus(), switching ? 740 : 120);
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
    navigateToSlide('hub');
    window.setTimeout(() => composerInputRef.current?.focus(), 740);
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

  const contentPhaseClass =
    slidePhase === 'exiting'
      ? 'anim-blur-out pointer-events-none'
      : slidePhase === 'revealing'
      ? 'anim-page-reveal'
      : '';

  return (
    <div className="h-dvh w-screen overflow-hidden studio-shell flex flex-col p-3.5 sm:p-5 lg:p-6">
      <LiquidPreloader onComplete={handlePreloaderComplete} />
      <CursorRing />
      {fallbackWave && (
        <div
          key={fallbackWave.id}
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-[80] anim-theme-wave-fallback ${
            fallbackWave.mode === 'dark' ? 'bg-[#080808]' : 'bg-[#f3f3f4]'
          }`}
        />
      )}

      {/* Main centered floating soft-glass showcase card */}
      <main className="w-full flex-1 min-h-0 flex flex-col">
        <section
          aria-label="Sievora Studio Workspace"
          className={`relative overflow-hidden w-full flex-1 min-h-0 showcase-card rounded-[34px] sm:rounded-[48px] px-5 py-4 sm:px-9 sm:py-6 transition-all duration-300 flex flex-col ${
            appReady ? 'anim-card-rise' : 'opacity-0'
          }`}
        >
          {/* Inner card header bar matching screenshot */}
          <div className="flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-4 sm:gap-6 min-w-0">
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open studio navigation"
                className={`w-11 h-11 rounded-full inline-flex flex-col items-center justify-center gap-[6px] hover:bg-[#eef3f9]/80 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] ${
                  menuOpen ? 'anim-menu-trigger-bounce' : ''
                }`}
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

            <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
              <ThemeToggleButton theme={theme} onTriggerTheme={handleTriggerTheme} />

              <div className="relative">
                <button
                  type="button"
                  data-profile-trigger="true"
                  onClick={() => setProfileOpen((prev) => !prev)}
                  aria-label="Open account menu"
                  aria-expanded={profileOpen}
                  className={`w-11 h-11 sm:w-[50px] sm:h-[50px] rounded-full overflow-hidden ring-2 ring-white/90 circle-action-shadow hover:scale-[1.04] active:scale-[0.98] transition-transform duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] ${
                    profileOpen ? 'anim-profile-trigger-bounce' : ''
                  }`}
                >
                  <StudioAvatar />
                </button>

                <StudioProfileMenu
                  open={profileOpen}
                  onClose={() => setProfileOpen(false)}
                  briefCount={briefs.length}
                  onNewBrief={handleStartNewBrief}
                  onViewBriefs={() => navigateToSlide('briefs')}
                  onOpenContact={handleOpenContact}
                />
              </div>
            </div>
          </div>

          {/* Slide Body with skeleton loader and blurred cross-fade reveal */}
          <div
            ref={scrollContainerRef}
            className="mt-3 sm:mt-4 flex-1 min-h-0 -mx-5 px-5 sm:-mx-9 sm:px-9 py-2 flex flex-col overflow-y-auto no-scrollbar"
          >
            <div className="relative w-full max-w-[900px] mx-auto px-2 flex-1 flex flex-col">
            {slidePhase !== 'skeleton' && (
            <div
              key={`${displayedSlide}-${contentVersion}`}
              className={`flex flex-col flex-1 ${contentPhaseClass}`}
            >
            {displayedSlide === 'hub' && (
              <div className="flex flex-col flex-1 min-h-0 justify-center gap-4 sm:gap-5">
                <div>
                  {/* Greeting copy with inline sparkle emblem */}
                  <h1
                    className="anim-fade-up flex items-center gap-2 text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#111317] leading-tight"
                    style={{ animationDelay: '65ms' }}
                  >
                    <SparkleEmblem className="w-7 h-7 sm:w-8 sm:h-8 shrink-0 anim-sparkle-float" />
                    <span>
                      Hi, there{' '}
                      <span className="inline-block origin-bottom-right" role="img" aria-label="wave">
                        👋
                      </span>
                    </span>
                  </h1>
                  <p
                    className="anim-fade-up mt-1 text-[14px] sm:text-[16px] text-[#4b525f] leading-[1.4] max-w-[46ch]"
                    style={{ animationDelay: '125ms' }}
                  >
                    Tell us what you need, and we&apos;ll handle the rest.
                  </p>

                  {/* Stacked Cards With Depth on mobile & tablet */}
                  <div className="mt-4 lg:hidden anim-fade-up" style={{ animationDelay: '160ms' }}>
                    <StackedServiceDeck
                      services={SERVICE_OPTIONS}
                      selectedServiceId={selectedService?.id ?? null}
                      onSelectService={handleSelectServiceCard}
                    />
                  </div>

                  {/* 3-Card Creative Grid on desktop */}
                  <div className="mt-5 sm:mt-6 hidden lg:grid grid-cols-3 gap-4">
                    {SERVICE_OPTIONS.map((service, idx) => {
                      const isSelected = selectedService?.id === service.id;
                      return (
                        <div
                          key={service.id}
                          style={{ animationDelay: `${160 + idx * 55}ms` }}
                          className="anim-fade-up flex"
                        >
                          <TiltCard
                            maxTilt={9}
                            scale={1.03}
                            className="flex w-full"
                          >
                            <button
                              type="button"
                              onClick={() => handleSelectServiceCard(service)}
                              aria-pressed={isSelected}
                              className={`group relative overflow-hidden w-full rounded-[28px] text-left h-[clamp(180px,26dvh,228px)] p-5 transition-shadow duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] ${
                                service.cardClass
                              } ${
                                isSelected
                                  ? 'ring-2 ring-[#43a1ff] shadow-[0_24px_42px_-16px_rgba(33,81,227,0.32)]'
                                  : 'hover:shadow-[0_24px_42px_-16px_rgba(33,81,227,0.22)]'
                              }`}
                            >
                              <div className="relative z-10 inline-block rounded-[14px] bg-white/55 backdrop-blur-md border border-white/65 px-3 py-1.5 shadow-[0_8px_20px_-12px_rgba(17,24,39,0.14),inset_0_1px_0_rgba(255,255,255,0.75)] text-[16px] font-semibold tracking-[-0.02em] leading-[1.2] text-[#111317]">
                                <span className="block">{service.titleTop}</span>
                                <span className="block">{service.titleBottom}</span>
                              </div>

                              <div className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">
                                {service.id === '3d-object' ? (
                                  <Object3DArtwork />
                                ) : service.id === 'video' ? (
                                  <VideoMotionArtwork />
                                ) : (
                                  <ImageCollageArtwork />
                                )}
                              </div>
                            </button>
                          </TiltCard>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Inline submission confirmation message (only visible briefly after send) */}
                {toastMessage && (
                  <div
                    role="status"
                    className={`flex items-center justify-between gap-3 rounded-2xl bg-[#eef6ff] px-4 py-2 text-[13px] text-[#1a49c4] ${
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
                <div className="anim-fade-up" style={{ animationDelay: '260ms' }}>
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
            )}

            {transitionRun?.withSkeleton && (slidePhase === 'skeleton' || slidePhase === 'revealing') && (
              <div
                key={`skeleton-${transitionRun.id}`}
                aria-label="Loading view"
                role="status"
                className={
                  slidePhase === 'skeleton'
                    ? 'flex flex-col flex-1 anim-blur-in'
                    : 'absolute inset-0 flex flex-col pointer-events-none anim-skeleton-out'
                }
              >
                <PageSkeleton slide={skeletonSlide} />
              </div>
            )}
            </div>
          </div>

          <StudioMenuDrawer
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            activeSlide={activeSlide}
            onNavigate={navigateToSlide}
            briefCount={briefs.length}
            onQuickStart={(service) => {
              if (activeSlide !== 'hub') navigateToSlide('hub');
              handleSelectServiceCard(service);
            }}
            onNewChat={handleStartNewBrief}
            onOpenContact={handleOpenContact}
          />
        </section>
      </main>

      {/* Contact Dialog */}
      <StudioContactModal
        open={contactOpen}
        origin={contactOrigin}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
