import { StudioSlide } from '../data/studioData';

interface PageSkeletonProps {
  slide: StudioSlide;
}

export function PageSkeleton({ slide }: PageSkeletonProps) {
  if (slide === 'work') {
    return (
      <div
        aria-hidden="true"
        className="flex flex-col w-full py-1 pb-6 lg:my-auto"
      >
        {/* Heading + filter bar skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0">
          <div className="space-y-2">
            <div className="h-7 w-64 max-w-full rounded-xl skeleton-shimmer" />
            <div className="h-4 w-72 max-w-full rounded-lg skeleton-shimmer" />
          </div>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-2xl bg-[#f1f4f9] self-start sm:self-auto">
            <div className="h-7 w-16 rounded-xl skeleton-shimmer" />
            <div className="h-7 w-20 rounded-xl skeleton-shimmer" />
            <div className="h-7 w-14 rounded-xl skeleton-shimmer" />
            <div className="h-7 w-16 rounded-xl skeleton-shimmer" />
          </div>
        </div>

        {/* Template grid skeleton */}
        <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-[22px] bg-white/90 p-3 border border-[#eef1f6] shadow-[0_12px_28px_-20px_rgba(17,24,39,0.08)]"
            >
              <div className="h-[clamp(76px,12dvh,102px)] rounded-[16px] skeleton-shimmer" />
              <div className="mt-2.5 h-4 w-3/4 rounded-lg skeleton-shimmer" />
              <div className="mt-1.5 h-3 w-full rounded-md skeleton-shimmer" />
              <div className="mt-1 h-3 w-2/3 rounded-md skeleton-shimmer" />
              <div className="mt-2.5 pt-2 border-t border-[#f2f4f8] flex items-center gap-2">
                <div className="h-3 w-16 rounded-md skeleton-shimmer" />
                <div className="h-3 w-12 rounded-md skeleton-shimmer" />
                <div className="h-3 w-14 rounded-md skeleton-shimmer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slide === 'briefs') {
    return (
      <div
        aria-hidden="true"
        className="flex flex-col w-full py-1 pb-6 lg:my-auto"
      >
        {/* Heading + status tabs skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0">
          <div className="space-y-2">
            <div className="h-7 w-52 max-w-full rounded-xl skeleton-shimmer" />
            <div className="h-4 w-60 max-w-full rounded-lg skeleton-shimmer" />
          </div>

          <div className="inline-flex items-center gap-1.5 p-1 rounded-2xl bg-[#f1f4f9] self-start sm:self-auto">
            <div className="h-7 w-12 rounded-xl skeleton-shimmer" />
            <div className="h-7 w-20 rounded-xl skeleton-shimmer" />
            <div className="h-7 w-24 rounded-xl skeleton-shimmer" />
            <div className="h-7 w-20 rounded-xl skeleton-shimmer" />
          </div>
        </div>

        {/* Brief rows skeleton */}
        <div className="mt-4 sm:mt-5 space-y-2.5">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-[24px] bg-white/90 border border-[#edf0f5] px-5 py-4 shadow-[0_10px_24px_-18px_rgba(17,24,39,0.08)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-20 rounded-md skeleton-shimmer" />
                    <div className="h-3 w-16 rounded-md skeleton-shimmer" />
                    <div className="h-3 w-16 rounded-md skeleton-shimmer" />
                  </div>
                  <div className="h-4 w-3/5 rounded-lg skeleton-shimmer" />
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="w-8 h-8 rounded-full skeleton-shimmer" />
                  <div className="w-8 h-8 rounded-full skeleton-shimmer" />
                  <div className="w-8 h-8 rounded-full skeleton-shimmer" />
                </div>
              </div>
              {idx === 0 && (
                <div className="mt-3 pt-3 border-t border-[#f3f5f8] space-y-1.5">
                  <div className="h-3 w-full rounded-md skeleton-shimmer" />
                  <div className="h-3 w-4/5 rounded-md skeleton-shimmer" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Hub skeleton
  return (
    <div
      aria-hidden="true"
      className="flex flex-col flex-1 min-h-0 justify-center gap-4 sm:gap-5"
    >
      <div>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full skeleton-shimmer shrink-0" />
          <div className="h-7 sm:h-8 w-44 rounded-xl skeleton-shimmer" />
        </div>
        <div className="mt-2 h-4 sm:h-5 w-72 max-w-full rounded-lg skeleton-shimmer" />

        {/* Mobile / tablet stacked card skeleton */}
        <div className="mt-4 lg:hidden flex flex-col items-center">
          <div className="w-full max-w-[360px] h-[230px] rounded-[28px] skeleton-shimmer" />
          <div className="mt-3 flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full skeleton-shimmer" />
            <div className="h-1.5 w-5 rounded-full skeleton-shimmer" />
            <div className="h-1.5 w-1.5 rounded-full skeleton-shimmer" />
          </div>
        </div>

        {/* Desktop 3-column hero card skeleton */}
        <div className="mt-5 sm:mt-6 hidden lg:grid grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-[28px] h-[clamp(180px,26dvh,228px)] p-5 skeleton-shimmer flex flex-col justify-start"
            >
              <div className="h-12 w-24 rounded-[14px] bg-white/55" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom composer skeleton */}
      <div className="rounded-[28px] bg-white/90 border border-[#eef1f6] p-4 sm:p-5 shadow-[0_18px_40px_-24px_rgba(32,74,148,0.12)]">
        <div className="h-5 w-56 max-w-full rounded-lg skeleton-shimmer" />
        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full skeleton-shimmer" />
          <div className="w-[38px] h-[38px] sm:w-[44px] sm:h-[44px] rounded-full skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}
