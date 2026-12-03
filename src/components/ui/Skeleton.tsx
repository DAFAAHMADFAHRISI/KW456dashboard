import React from 'react';

interface SkeletonBoxProps {
  className?: string;
}

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({ className = '' }) => (
  <div className={`animate-pulse rounded-lg bg-slate-200/80 ${className}`} />
);

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="space-y-6" aria-label="Memuat dashboard">
      {/* Welcome Skeleton */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2.5">
            <SkeletonBox className="h-4 w-40" />
            <SkeletonBox className="h-7 w-72" />
            <SkeletonBox className="h-4 w-96 max-w-full" />
          </div>
          <div className="flex gap-3">
            <SkeletonBox className="h-10 w-32 rounded-xl" />
            <SkeletonBox className="h-10 w-36 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <SkeletonBox className="h-4 w-28" />
                <SkeletonBox className="h-8 w-32" />
              </div>
              <SkeletonBox className="h-10 w-10 rounded-xl" />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <SkeletonBox className="h-4 w-32" />
              <SkeletonBox className="h-8 w-20" />
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div className="space-y-2">
              <SkeletonBox className="h-5 w-48" />
              <SkeletonBox className="h-4 w-64" />
            </div>
            <SkeletonBox className="h-9 w-44 rounded-xl" />
          </div>
          <SkeletonBox className="h-72 w-full rounded-xl" />
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
          <div className="mb-6 space-y-2">
            <SkeletonBox className="h-5 w-40" />
            <SkeletonBox className="h-4 w-52" />
          </div>
          <SkeletonBox className="mx-auto h-52 w-52 rounded-full" />
          <div className="mt-6 space-y-2.5">
            <SkeletonBox className="h-4 w-full" />
            <SkeletonBox className="h-4 w-5/6" />
          </div>
        </div>
      </div>

      {/* Table + Side Widgets Skeleton */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs xl:col-span-2">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <SkeletonBox className="h-6 w-44" />
            <div className="flex gap-2">
              <SkeletonBox className="h-9 w-48 rounded-xl" />
              <SkeletonBox className="h-9 w-32 rounded-xl" />
            </div>
          </div>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, idx) => (
              <SkeletonBox key={idx} className="h-12 w-full rounded-xl" />
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <SkeletonBox className="mb-4 h-5 w-36" />
            <div className="grid grid-cols-2 gap-3">
              <SkeletonBox className="h-20 rounded-xl" />
              <SkeletonBox className="h-20 rounded-xl" />
              <SkeletonBox className="h-20 rounded-xl" />
              <SkeletonBox className="h-20 rounded-xl" />
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
            <SkeletonBox className="mb-4 h-5 w-36" />
            <div className="space-y-3">
              <SkeletonBox className="h-14 rounded-xl" />
              <SkeletonBox className="h-14 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
