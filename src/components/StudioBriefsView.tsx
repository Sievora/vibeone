import React, { useState } from 'react';
import { Trash2, Plus, ChevronDown, Paperclip, CheckCircle2 } from 'lucide-react';
import { StudioBrief } from '../data/studioData';
import { TiltCard } from './TiltCard';

interface StudioBriefsViewProps {
  briefs: StudioBrief[];
  onCycleStatus: (id: string) => void;
  onDeleteBrief: (id: string) => void;
  onStartNewBrief: () => void;
}

const STATUS_TABS: ('All' | StudioBrief['status'])[] = [
  'All',
  'In Review',
  'In Production',
  'Delivered',
];

export function StudioBriefsView({
  briefs,
  onCycleStatus,
  onDeleteBrief,
  onStartNewBrief,
}: StudioBriefsViewProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | StudioBrief['status']>('All');
  const [expandedId, setExpandedId] = useState<string | null>(briefs[0]?.id ?? null);
  const [removingIds, setRemovingIds] = useState<string[]>([]);

  const handleAnimatedDelete = (id: string) => {
    setRemovingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    window.setTimeout(() => {
      onDeleteBrief(id);
      setRemovingIds((prev) => prev.filter((item) => item !== id));
    }, 190);
  };

  const visibleBriefs =
    statusFilter === 'All'
      ? briefs
      : briefs.filter((brief) => brief.status === statusFilter);

  return (
    <div className="flex flex-col flex-1 min-h-0 justify-center">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0">
        <div>
          <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-[#111317]">
            Active Studio Briefs
          </h2>
          <p className="mt-1 text-[14px] text-[#5b616e] tabular-nums">
            {briefs.length} {briefs.length === 1 ? 'project' : 'projects'} tracked in your workspace.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-2xl bg-[#f1f4f9] overflow-x-auto no-scrollbar max-w-full">
          {STATUS_TABS.map((status) => {
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-xl text-[12px] font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#111317] shadow-[0_2px_6px_-2px_rgba(17,24,39,0.08)]'
                    : 'text-[#6a707d] hover:text-[#111317]'
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>

      <div key={statusFilter} className="mt-4 sm:mt-5 space-y-2.5 overflow-y-auto no-scrollbar max-h-full pr-0.5 py-0.5">
        {visibleBriefs.length === 0 ? (
          <div className="anim-pop-in rounded-[26px] bg-white/80 border border-[#edf0f5] py-12 px-6 text-center">
            <p className="text-[15px] font-semibold text-[#111317]">
              No briefs in {statusFilter.toLowerCase()}
            </p>
            <p className="mt-1 text-[13px] text-[#68707d]">
              Switch filters or kick off a fresh project brief from Studio Home.
            </p>
            <button
              type="button"
              onClick={onStartNewBrief}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#111317] text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-[#232732] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Start new brief</span>
            </button>
          </div>
        ) : (
          visibleBriefs.map((brief, idx) => {
            const isExpanded = expandedId === brief.id;
            const isRemoving = removingIds.includes(brief.id);
            const statusColor =
              brief.status === 'Delivered'
                ? 'text-[#1c7c54]'
                : brief.status === 'In Production'
                ? 'text-[#2d62f0]'
                : 'text-[#8c5a18]';

            return (
              <div
                key={brief.id}
                style={{ animationDelay: isRemoving ? '0ms' : `${idx * 45}ms` }}
                className={isRemoving ? 'anim-slide-out-left pointer-events-none' : 'anim-fade-up'}
              >
                <TiltCard maxTilt={3.2} scale={1.008}>
                  <div className="rounded-[24px] bg-white border border-[#edf0f5] shadow-[0_10px_24px_-18px_rgba(17,24,39,0.12)] hover:shadow-[0_16px_32px_-18px_rgba(33,81,227,0.16)] transition-shadow duration-200">
                <div className="flex items-center justify-between gap-3 px-5 py-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : brief.id)}
                    className="flex-1 text-left min-w-0 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#808794] tabular-nums">
                      <span className="font-medium text-[#525866]">{brief.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{brief.createdAt}</span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-semibold ${statusColor}`}>{brief.status}</span>
                    </div>
                    <h3 className="mt-1 text-[15px] font-semibold text-[#111317] truncate">
                      {brief.title}
                    </h3>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <div className="relative group/hint">
                      <button
                        type="button"
                        onClick={() => onCycleStatus(brief.id)}
                        aria-label={`Advance status for ${brief.title}`}
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#6b7280] hover:bg-[#eff5ff] hover:text-[#2d62f0] transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-[17px] h-[17px]" strokeWidth={1.75} />
                      </button>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[calc(100%+6px)] right-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
                      >
                        Advance project status
                      </div>
                    </div>
                    <div className="relative group/hint">
                      <button
                        type="button"
                        onClick={() => handleAnimatedDelete(brief.id)}
                        aria-label={`Remove ${brief.title}`}
                        className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#6b7280] hover:bg-[#fff0f2] hover:text-[#c92a44] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-[16px] h-[16px]" strokeWidth={1.75} />
                      </button>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[calc(100%+6px)] right-0 z-20 rounded-xl bg-[#111317] px-2.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(17,24,39,0.28)] opacity-0 translate-y-1 group-hover/hint:opacity-100 group-hover/hint:translate-y-0 group-focus-within/hint:opacity-100 group-focus-within/hint:translate-y-0 transition-all duration-150"
                      >
                        Remove brief
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : brief.id)}
                      aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#6b7280] hover:bg-[#f3f5f8] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-[17px] h-[17px] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 pt-2 border-t border-[#f3f5f8] text-[13px] leading-[1.55] text-[#4b515e]">
                      <p>{brief.message}</p>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#7c8391] tabular-nums">
                        <span>Estimated turnaround: {brief.turnaround}</span>
                        {brief.attachments.length > 0 && (
                          <span className="inline-flex items-center gap-1.5 text-[#4a505c]">
                            <Paperclip className="w-3.5 h-3.5" />
                            <span>
                              {brief.attachments.map((att) => att.name).join(', ')}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </TiltCard>
            </div>
            );
          })
        )}
      </div>
    </div>
  );
}
