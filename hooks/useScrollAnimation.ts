'use client';

import { useEffect, useRef, useState } from 'react';
import { createScrollObserver } from '@/lib/scroll-animations';

export const useScrollAnimation = (animationType: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn' = 'fadeInUp') => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const observer = createScrollObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, []);

    const getAnimationClasses = () => {
        const baseClasses = {
            fadeInUp: 'opacity-0 translate-y-8 transition-all duration-700 ease-out',
            fadeInLeft: 'opacity-0 -translate-x-8 transition-all duration-700 ease-out',
            fadeInRight: 'opacity-0 translate-x-8 transition-all duration-700 ease-out',
            scaleIn: 'opacity-0 scale-95 transition-all duration-500 ease-out'
        };

        const activeClasses = {
            fadeInUp: 'opacity-100 translate-y-0',
            fadeInLeft: 'opacity-100 translate-x-0',
            fadeInRight: 'opacity-100 translate-x-0',
            scaleIn: 'opacity-100 scale-100'
        };

        return isVisible
            ? `${baseClasses[animationType]} ${activeClasses[animationType]}`
            : baseClasses[animationType];
    };

    return {
        ref: elementRef,
        className: getAnimationClasses(),
        isVisible
    };
};