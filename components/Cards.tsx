'use client';

import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// Base card interface
interface BaseCardProps {
  className?: string;
  children: React.ReactNode;
  animationType?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn';
}

// Base interactive card component
export const InteractiveCard = ({ 
  className = '', 
  children, 
  animationType = 'fadeInUp' 
}: BaseCardProps) => {
  const { ref, className: animationClass } = useScrollAnimation(animationType);

  return (
    <div 
      ref={ref}
      className={`interactive-card bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 hover:shadow-lg transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 ${animationClass} ${className}`}
      role="article"
    >
      {children}
    </div>
  );
};

// Project card interface
interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  category?: string;
  link?: string;
  animationType?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn';
}

// Project card component
export const ProjectCard = ({ 
  title, 
  description, 
  technologies, 
  category,
  link,
  animationType = 'fadeInUp' 
}: ProjectCardProps) => {
  const { ref, className: animationClass } = useScrollAnimation(animationType);

  const handleClick = () => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (link && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      handleClick();
    }
  };

  const CardContent = () => (
    <div className="flex flex-col md:flex-row md:items-start gap-6">
      <div className="flex-1">
        <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
          {title}
        </h3>
        <p className="poiret-one-regular text-lg text-black dark:text-white mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Technologies used">
          {technologies.map((tech, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white"
              role="listitem"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      {category && (
        <div className="md:w-32 flex flex-col gap-2">
          <div className="text-center p-3 bg-zinc-200 dark:bg-zinc-800 rounded-lg">
            <span className="text-sm lexend-400 text-black dark:text-white" aria-label={`Project category: ${category}`}>
              {category}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  if (link) {
    return (
      <div 
        ref={ref}
        className={`project-card interactive-card bg-zinc-50 dark:bg-zinc-900 p-8 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${animationClass}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`View project: ${title}`}
      >
        <CardContent />
      </div>
    );
  }

  return (
    <article 
      ref={ref}
      className={`project-card interactive-card bg-zinc-50 dark:bg-zinc-900 p-8 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 ${animationClass}`}
      aria-labelledby={`project-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <CardContent />
    </article>
  );
};

// Story card interface
interface StoryCardProps {
  title: string;
  description: string;
  tags: string[];
  status?: string;
  readTime?: string;
  link?: string;
  animationType?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn';
}

// Story card component
export const StoryCard = ({ 
  title, 
  description, 
  tags, 
  status = 'Coming Soon',
  readTime,
  link,
  animationType = 'fadeInUp' 
}: StoryCardProps) => {
  const { ref, className: animationClass } = useScrollAnimation(animationType);

  const handleClick = () => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (link && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      handleClick();
    }
  };

  const CardContent = () => (
    <>
      <div className="mb-4 flex justify-between items-center">
        <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400" aria-label={`Story status: ${status}`}>
          {status}
        </span>
        {readTime && (
          <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400" aria-label={`Estimated read time: ${readTime}`}>
            {readTime}
          </span>
        )}
      </div>
      <h3 className="lexend-600 text-xl sm:text-2xl mb-4 text-black dark:text-white">
        {title}
      </h3>
      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white mb-4">
        {description}
      </p>
      <div className="flex flex-wrap gap-2" role="list" aria-label="Story tags">
        {tags.map((tag, index) => (
          <span 
            key={index}
            className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white"
            role="listitem"
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  if (link) {
    return (
      <div 
        ref={ref}
        className={`bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg hover:shadow-lg transition-all duration-300 border border-zinc-200 dark:border-zinc-700 cursor-pointer hover:border-zinc-400 dark:hover:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${animationClass}`}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`Read story: ${title}`}
      >
        <CardContent />
      </div>
    );
  }

  return (
    <article 
      ref={ref}
      className={`bg-zinc-50 dark:bg-zinc-900 p-6 rounded-lg hover:shadow-lg transition-all duration-300 border border-zinc-200 dark:border-zinc-700 ${animationClass}`}
      aria-labelledby={`story-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <CardContent />
    </article>
  );
};

// Skill card interface
interface SkillCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  animationType?: 'fadeInUp' | 'fadeInLeft' | 'fadeInRight' | 'scaleIn';
}

// Skill card component
export const SkillCard = ({ 
  title, 
  description, 
  icon,
  animationType = 'scaleIn' 
}: SkillCardProps) => {
  const { ref, className: animationClass } = useScrollAnimation(animationType);

  return (
    <article 
      ref={ref}
      className={`text-center p-6 bg-zinc-50 dark:bg-zinc-900 rounded-lg hover:shadow-lg transition-all duration-300 border border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2 ${animationClass}`}
      aria-labelledby={`skill-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
    >
      {icon && (
        <div className="mb-4 flex justify-center" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 
        id={`skill-title-${title.replace(/\s+/g, '-').toLowerCase()}`}
        className="lexend-600 text-lg sm:text-xl mb-4 text-black dark:text-white"
      >
        {title}
      </h3>
      <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
        {description}
      </p>
    </article>
  );
};