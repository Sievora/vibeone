import React, { useRef, useState } from 'react';
import { ServiceOption } from '../data/studioData';
import {
  Object3DArtwork,
  VideoMotionArtwork,
  ImageCollageArtwork,
} from './StudioArtwork';

interface StackedServiceDeckProps {
  services: ServiceOption[];
  selectedServiceId: string | null;
  onSelectService: (service: ServiceOption) => void;
}

export function StackedServiceDeck({
  services,
  selectedServiceId,
  onSelectService,
}: StackedServiceDeckProps) {
  const initialFrontIndex = Math.max(
    0,
    services.findIndex((service) => service.id === 'video')
  );
  const [frontIndex, setFrontIndex] = useState(initialFrontIndex);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const lastWheelAt = useRef(0);

  const count = services.length;

  const stepForward = () => {
    setFrontIndex((prev) => (prev + 1) % count);
  };

  const stepBackward = () => {
    setFrontIndex((prev) => (prev - 1 + count) % count);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaY) < 8) return;
    event.stopPropagation();
    const now = performance.now();
    if (now - lastWheelAt.current < 360) return;
    lastWheelAt.current = now;
    if (event.deltaY > 0) {
      stepForward();
    } else {
      stepBackward();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartY.current = event.touches[0]?.clientY ?? null;
    touchStartX.current = event.touches[0]?.clientX ?? null;
    setDragOffset(0);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null || touchStartX.current === null) return;
    const currentY = event.touches[0]?.clientY ?? touchStartY.current;
    const currentX = event.touches[0]?.clientX ?? touchStartX.current;
    const deltaY = currentY - touchStartY.current;
    const deltaX = currentX - touchStartX.current;

    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      event.stopPropagation();
      const clamped = Math.max(-68, Math.min(68, deltaY * 0.6));
      setDragOffset(clamped);
    }
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartY.current === null || touchStartX.current === null) return;
    const endY = event.changedTouches[0]?.clientY ?? touchStartY.current;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaY = endY - touchStartY.current;
    const deltaX = endX - touchStartX.current;

    touchStartY.current = null;
    touchStartX.current = null;
    setDragOffset(0);

    if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 32) {
      event.stopPropagation();
      if (deltaY < 0) stepForward();
      else stepBackward();
    }
  };

  const handleCardClick = (service: ServiceOption, index: number, depth: number) => {
    if (depth !== 0) {
      setFrontIndex(index);
      onSelectService(service);
      return;
    }
    onSelectService(service);
  };

  return (
    <div
      className="relative w-full max-w-[440px] mx-auto select-none"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Scrollable service cards stack"
    >
      {/* Top padding reserves clean room for the peeking cards behind */}
      <div className="relative pt-[64px] sm:pt-[72px]">
        <div className="relative h-[168px] sm:h-[clamp(182px,25dvh,220px)]">
          {services.map((service, index) => {
            const depth = (index - frontIndex + count) % count;
            const isFront = depth === 0;
            const isSelected = selectedServiceId === service.id;

            const baseY = depth === 0 ? 0 : depth === 1 ? -34 : -64;
            const translateY = isFront ? baseY + dragOffset * 0.5 : baseY;
            const scale = depth === 0 ? 1 : depth === 1 ? 0.92 : 0.84;
            const opacity = depth === 0 ? 1 : depth === 1 ? 0.88 : 0.66;
            const blurPx = depth === 0 ? 0 : depth === 1 ? 0.8 : 1.8;
            const zIndex = count - depth;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => handleCardClick(service, index, depth)}
                aria-pressed={isSelected}
                aria-label={
                  isFront
                    ? `Select ${service.fullTitle}`
                    : `Bring ${service.fullTitle} to front`
                }
                style={{
                  transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale})`,
                  opacity,
                  filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                  zIndex,
                  transition:
                    dragOffset !== 0 && isFront
                      ? 'opacity 280ms ease, filter 280ms ease'
                      : 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms cubic-bezier(0.16, 1, 0.3, 1), filter 420ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 260ms ease',
                }}
                className={`group absolute inset-0 w-full h-full overflow-hidden rounded-[26px] sm:rounded-[30px] text-left p-4 sm:p-5 cursor-pointer will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#43a1ff] ${
                  service.cardClass
                } ${
                  isFront
                    ? isSelected
                      ? 'ring-2 ring-[#43a1ff] shadow-[0_24px_44px_-18px_rgba(33,81,227,0.34)]'
                      : 'shadow-[0_22px_40px_-20px_rgba(32,56,112,0.22)]'
                    : 'shadow-[0_12px_24px_-16px_rgba(32,56,112,0.16)]'
                }`}
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="text-[16px] sm:text-[18px] font-semibold tracking-[-0.02em] leading-[1.18] text-[#111317]">
                    <span className="inline sm:block">{service.titleTop} </span>
                    <span className="inline sm:block">{service.titleBottom}</span>
                  </div>
                  {isFront && (
                    <span className="rounded-[10px] bg-white/25 backdrop-blur-md border border-white/50 px-2.5 py-1 text-[11px] font-medium text-[#1b2230]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_12px_-6px_rgba(17,24,39,0.16)] whitespace-nowrap">
                      {service.turnaround}
                    </span>
                  )}
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] transition-transform duration-300 ease-out group-hover:scale-[1.04]">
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

      {/* Subtle stack step controls */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {services.map((service, index) => {
          const isFront = index === frontIndex;
          return (
            <button
              key={service.id}
              type="button"
              onClick={() => {
                setFrontIndex(index);
                onSelectService(service);
              }}
              aria-label={`Show ${service.fullTitle}`}
              className={`h-1.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                isFront ? 'w-5 bg-[#2151e3]' : 'w-1.5 bg-[#c8cfdc] hover:bg-[#9aa5b8]'
              }`}
            />
          );
        })}
        <span className="ml-1.5 text-[11px] text-[#7b8290]">Scroll stack</span>
      </div>
    </div>
  );
}
