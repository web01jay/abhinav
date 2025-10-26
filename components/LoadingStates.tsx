'use client';

import { useEffect, useState } from 'react';

// Page loading overlay
export const PageLoadingOverlay = ({ isLoading }: { isLoading: boolean }) => {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-white dark:bg-black z-50 flex items-center justify-center transition-opacity duration-300">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zinc-900 dark:border-zinc-100 mb-4"></div>
        <p className="lexend-400 text-lg text-black dark:text-white">Loading...</p>
      </div>
    </div>
  );
};

// Section loading skeleton
export const SectionLoadingSkeleton = () => {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mx-auto"></div>
      <div className="space-y-2">
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6"></div>
        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-4/6"></div>
      </div>
    </div>
  );
};

// Card loading skeleton
export const CardLoadingSkeleton = () => {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 animate-pulse">
      <div className="space-y-4">
        <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-5/6"></div>
          <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-4/6"></div>
        </div>
        <div className="flex gap-2">
          <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full w-16"></div>
          <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full w-20"></div>
          <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded-full w-14"></div>
        </div>
      </div>
    </div>
  );
};

// Page transition hook
export const usePageTransition = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500); // Simulate loading time

    return () => clearTimeout(timer);
  }, []);

  return { isLoading, setIsLoading };
};