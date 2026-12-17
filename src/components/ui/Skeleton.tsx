import React from 'react';

interface SkeletonBoxProps {
  className?: string;
}

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({ className = '' }) => (
  <div className={`animate-pulse rounded-lg bg-slate-200/80 ${className}`} />
);

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-4 sm:space-y-6" aria-label="Memuat dashboard">
      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 space-y-2">
                <SkeletonBox className="h-4 w-28 max-w-full" />
                <SkeletonBox className="h-8 w-20 max-w-full" />
              </div>
              <SkeletonBox className="h-10 w-10 shrink-0 rounded-xl" />
            </div>
            <div className="mt-4">
              <SkeletonBox className="h-3.5 w-32 max-w-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Team Progress Skeleton */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6">
        <div className="mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <SkeletonBox className="h-5 w-40 max-w-full" />
            <SkeletonBox className="h-3.5 w-64 max-w-full" />
          </div>
          <div className="flex flex-wrap gap-2">
            <SkeletonBox className="h-7 w-36 rounded-xl" />
            <SkeletonBox className="h-7 w-24 rounded-xl" />
            <SkeletonBox className="h-7 w-28 rounded-xl" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200/70 bg-slate-50/50 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <SkeletonBox className="h-5 w-28" />
                <SkeletonBox className="h-5 w-12" />
              </div>
              <SkeletonBox className="h-4 w-40 max-w-full" />
              <SkeletonBox className="mt-3 h-8 w-full rounded-lg" />
              <SkeletonBox className="mt-4 h-2 w-full rounded-full" />
              <SkeletonBox className="mt-3 h-8 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6 lg:col-span-2">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-2">
              <SkeletonBox className="h-5 w-48 max-w-full" />
              <SkeletonBox className="h-4 w-64 max-w-full" />
            </div>
            <SkeletonBox className="h-7 w-24 rounded-lg" />
          </div>
          <SkeletonBox className="h-60 w-full rounded-xl sm:h-72" />
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-6">
          <div className="mb-6 space-y-2">
            <SkeletonBox className="h-5 w-40 max-w-full" />
            <SkeletonBox className="h-4 w-52 max-w-full" />
          </div>
          <SkeletonBox className="mx-auto h-44 w-44 rounded-full sm:h-52 sm:w-52" />
          <div className="mt-6 space-y-2">
            <SkeletonBox className="h-8 w-full rounded-xl" />
            <SkeletonBox className="h-8 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
};
