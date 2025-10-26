// Smooth scroll utility functions
export const smoothScrollTo = (elementId: string, offset: number = 0) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// Intersection Observer for scroll animations
export const createScrollObserver = (
  callback: (entries: IntersectionObserverEntry[]) => void,
  options: IntersectionObserverInit = {}
) => {
  const defaultOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    ...options
  };

  return new IntersectionObserver(callback, defaultOptions);
};

// Animation classes for scroll effects
export const scrollAnimationClasses = {
  fadeInUp: 'opacity-0 translate-y-8 transition-all duration-700 ease-out',
  fadeInUpActive: 'opacity-100 translate-y-0',
  fadeInLeft: 'opacity-0 -translate-x-8 transition-all duration-700 ease-out',
  fadeInLeftActive: 'opacity-100 translate-x-0',
  fadeInRight: 'opacity-0 translate-x-8 transition-all duration-700 ease-out',
  fadeInRightActive: 'opacity-100 translate-x-0',
  scaleIn: 'opacity-0 scale-95 transition-all duration-500 ease-out',
  scaleInActive: 'opacity-100 scale-100'
};