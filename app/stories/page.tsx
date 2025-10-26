'use client';

import { PageLoadingOverlay, usePageTransition } from '@/components/LoadingStates';
import { AnimatedSection } from '@/components/AnimatedSection';
import { StoryCard, SkillCard } from '@/components/Cards';
import { useEffect } from 'react';

export default function Stories() {
  const { isLoading } = usePageTransition();

  useEffect(() => {
    // Set page-specific metadata
    document.title = 'Stories & Thoughts - Jay Panchal\'s Blog | Web with Jay';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Read Jay Panchal\'s stories, thoughts, and insights about software development, AI, technology trends, and personal experiences in the tech industry.');
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Stories & Thoughts - Jay Panchal\'s Blog');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Read Jay Panchal\'s stories, thoughts, and insights about software development, AI, technology trends, and personal experiences.');
    }
  }, []);

  return (
    <>
      <PageLoadingOverlay isLoading={isLoading} />
      <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="min-h-screen bg-white dark:bg-black" role="main" aria-label="Stories and thoughts page content">
          {/* Hero Section */}
          <AnimatedSection 
            className="text-center poiret-one-regular py-30 min-h-screen sm:min-h-0 flex flex-col justify-center items-center"
            animationType="fadeInUp"
            id="hero"
          >
            <h1 className="text-6xl lg:text-8xl lexend-900 mb-8">
              Stories & Thoughts
            </h1>
            <p className="poiret-one-regular text-center text-lg mt-4 font-bold max-w-2xl">
              Sharing experiences, insights, and reflections from the intersection of technology and life
            </p>
          </AnimatedSection>

          {/* Content Sections */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
            {/* Introduction Section */}
            <AnimatedSection className="text-center" animationType="fadeInUp" id="introduction">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-black dark:text-white">
                Welcome to My Stories
              </h2>
              <div className="poiret-one-regular text-base sm:text-lg leading-relaxed space-y-4 text-black dark:text-white">
                <p>
                  This is where I share my thoughts, experiences, and insights from my journey as a software developer and AI enthusiast. 
                  From technical deep-dives to personal reflections, these stories capture the lessons learned and wisdom gained along the way.
                </p>
                <p>
                  Whether you're here for technical tutorials, career insights, or just curious about the human side of technology, 
                  I hope these stories resonate with you and perhaps inspire your own journey.
                </p>
              </div>
            </AnimatedSection>

            {/* Featured Stories Section */}
            <AnimatedSection id="featured-stories">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Featured Stories
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <StoryCard
                  title="The Journey into AI: From Curiosity to Career"
                  description="A personal reflection on how artificial intelligence transformed from a fascinating concept into a central part of my professional journey, including the challenges and breakthroughs along the way."
                  tags={['AI', 'Career', 'Personal Growth']}
                  status="Coming Soon"
                  animationType="fadeInLeft"
                />
                <StoryCard
                  title="Building Scalable Applications: Lessons from the Trenches"
                  description="Real-world insights from developing and maintaining large-scale applications, including architectural decisions, performance optimizations, and team collaboration strategies."
                  tags={['Software Development', 'Architecture', 'Best Practices']}
                  status="Coming Soon"
                  animationType="fadeInRight"
                />
                <StoryCard
                  title="The Art of Problem Solving in Code"
                  description="Exploring different approaches to tackling complex programming challenges, from algorithmic thinking to creative debugging techniques that have saved the day."
                  tags={['Problem Solving', 'Algorithms', 'Debugging']}
                  status="Coming Soon"
                  animationType="fadeInLeft"
                />
                <StoryCard
                  title="Balancing Innovation and Practicality"
                  description="Thoughts on navigating the tension between cutting-edge technology and practical business needs, and how to make smart decisions about when to adopt new tools and frameworks."
                  tags={['Innovation', 'Technology', 'Business']}
                  status="Coming Soon"
                  animationType="fadeInRight"
                />
              </div>
            </AnimatedSection>

            {/* Categories Section */}
            <AnimatedSection id="categories">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Story Categories
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SkillCard
                  title="Tech Insights"
                  description="Deep dives into programming concepts, frameworks, and emerging technologies that are shaping the future of development."
                  animationType="scaleIn"
                />
                <SkillCard
                  title="Career Journey"
                  description="Personal experiences, lessons learned, and advice for navigating a career in technology and software development."
                  animationType="scaleIn"
                />
                <SkillCard
                  title="AI & Innovation"
                  description="Explorations of artificial intelligence, machine learning applications, and the ethical considerations of emerging AI technologies."
                  animationType="scaleIn"
                />
              </div>
            </AnimatedSection>

            {/* Coming Soon Message */}
            <AnimatedSection 
              className="text-center bg-zinc-50 dark:bg-zinc-900 p-8 sm:p-12 rounded-lg border border-zinc-200 dark:border-zinc-700"
              id="coming-soon"
              animationType="fadeInUp"
            >
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-6 text-black dark:text-white">
                More Stories Coming Soon
              </h2>
              <div className="poiret-one-regular text-base sm:text-lg leading-relaxed space-y-4 text-black dark:text-white max-w-2xl mx-auto">
                <p>
                  I'm currently working on bringing these stories to life. Each post will be crafted with care, 
                  sharing genuine insights and practical knowledge from my experiences in software development and AI.
                </p>
                <p>
                  In the meantime, feel free to explore the other sections of my website to learn more about my work, 
                  projects, and background. I'm excited to share these stories with you soon!
                </p>
              </div>
              <div className="mt-8">
                <p className="lexend-600 text-base sm:text-lg text-black dark:text-white">
                  Stay tuned for updates
                </p>
              </div>
            </AnimatedSection>
          </div>
        </main>
      </div>
    </>
  );
}