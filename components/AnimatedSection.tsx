'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useEffect, useState, useRef, useCallback } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animationType?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn';
  id?: string;
  lazyLoad?: boolean;
}

export const AnimatedSection = ({ 
  children, 
  className = '', 
  animationType = 'fadeInUp',
  id,
  lazyLoad = true
}: AnimatedSectionProps) => {
  const { ref: animationRef, className: animationClass } = useScrollAnimation(animationType);
  const [isVisible, setIsVisible] = useState(!lazyLoad);
  const lazyLoadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lazyLoad || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px 0px',
        threshold: 0.1,
      }
    );

    if (lazyLoadRef.current) {
      observer.observe(lazyLoadRef.current);
    }

    return () => observer.disconnect();
  }, [lazyLoad, isVisible]);

  // Combine refs using useCallback
  const combinedRef = useCallback((node: HTMLDivElement | null) => {
    // Set the animation ref
    if (animationRef && 'current' in animationRef) {
      animationRef.current = node;
    }
    // Set the lazy load ref
    lazyLoadRef.current = node;
  }, [animationRef]);

  return (
    <div 
      ref={combinedRef}
      id={id}
      className={`${animationClass} ${className}`}
      aria-label={id ? `Section: ${id.replace('-', ' ')}` : undefined}
    >
      {isVisible ? children : (
        <div className="min-h-[200px] flex items-center justify-center">
          <div className="animate-pulse bg-zinc-200 dark:bg-zinc-800 rounded-lg w-full h-32" />
        </div>
      )}
    </div>
  );
};