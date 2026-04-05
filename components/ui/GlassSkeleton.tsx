'use client';

import { cn } from '@/lib/utils';

interface GlassSkeletonProps {
  className?: string;
}

export function GlassSkeleton({ className }: GlassSkeletonProps) {
  return (
    <div className={cn('glass-skeleton', className)}>
      <div className="skeleton-shimmer" />
    </div>
  );
}