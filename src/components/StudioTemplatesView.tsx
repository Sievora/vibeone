import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ServiceCategory,
  STUDIO_TEMPLATES,
  StudioTemplate,
} from '../data/studioData';
import {
  Object3DArtwork,
  VideoMotionArtwork,
  ImageCollageArtwork,
} from './StudioArtwork';
import { TiltCard } from './TiltCard';

interface StudioTemplatesViewProps {
  onSelectTemplate: (template: StudioTemplate) => void;
}

const FILTERS: { id: 'all' | ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: '3d-object', label: '3D Objects' },
  { id: 'video', label: 'Video' },
  { id: 'image', label: 'Images' },
];

export function StudioTemplatesView({ onSelectTemplate }: StudioTemplatesViewProps) {
  const [filter, setFilter] = useState<'all' | ServiceCategory>('all');

  const visibleTemplates =
    filter === 'all'
      ? STUDIO_TEMPLATES
      : STUDIO_TEMPLATES.filter((item) => item.category === filter);

  return (
    <div className="flex flex-col w-full py-1 pb-6 lg:my-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0">
        <div>
          <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#111317] text-balance">
            Selected Work & Templates
          </h2>
          <p className="mt-1 text-[14px] text-[#5b616e]">
            Pick any direction to pre-fill a fresh creative brief.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#f1f4f9] self-start sm:self-auto overflow-x-auto no-scrollbar max-w-full"
          role="tablist"
          aria-label="Filter work by discipline"
        >
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`px-3 py-1.5 rounded-xl text-[12px] font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111317] shadow-[0_2px_6px_-2px_rgba(17,24,39,0.08)]'
                    : 'text-[#6a707d] hover:text-[#111317]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={filter}
        className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5"
      >
        {visibleTemplates.map((template, idx) => (
          <div
            key={template.id}
            style={{ animationDelay: `${idx * 45}ms` }}
            className="anim-fade-up flex"
          >
            <TiltCard
              maxTilt={7}
              scale={1.02}
              className="flex w-full"
            >
              <button
                type="button"
                onClick={() => onSelectTemplate(template)}
                className="group w-full text-left rounded-[22px] bg-white p-3 shadow-[0_12px_28px_-20px_rgba(17,24,39,0.12)] border border-[#eef1f6] hover:shadow-[0_22px_40px_-18px_rgba(33,81,227,0.2)] transition-shadow duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`relative h-[clamp(76px,12dvh,102px)] rounded-[16px] overflow-hidden ${template.accentGradient}`}
                  >
                    <div className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                      {template.category === '3d-object' ? (
                        <Object3DArtwork />
                      ) : template.category === 'video' ? (
                        <VideoMotionArtwork />
                      ) : (
                        <ImageCollageArtwork />
                      )}
                    </div>
                    <span className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm inline-flex items-center justify-center text-[#111317] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-[13.5px] font-semibold text-[#111317] leading-snug group-hover:text-[#1e4de0] transition-colors">
                    {template.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] leading-[1.4] text-[#646b78] line-clamp-2">
                    {template.description}
                  </p>
                </div>

                <div className="mt-2 pt-2 border-t border-[#f2f4f8] flex items-center gap-1.5 text-[11px] text-[#7c8391] tabular-nums">
                  <span>{template.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{template.format}</span>
                  <span aria-hidden="true">·</span>
                  <span>{template.turnaround}</span>
                </div>
              </button>
            </TiltCard>
          </div>
        ))}
      </div>
    </div>
  );
}
