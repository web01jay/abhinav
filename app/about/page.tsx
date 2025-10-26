'use client';

import { PageLoadingOverlay, usePageTransition } from '@/components/LoadingStates';
import { AnimatedSection } from '@/components/AnimatedSection';
import { InteractiveCard, SkillCard } from '@/components/Cards';
import { useEffect } from 'react';

export default function About() {
  const { isLoading } = usePageTransition();

  useEffect(() => {
    // Set page-specific metadata
    document.title = 'About Jay Panchal - Software Developer & AI Enthusiast | Web with Jay';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn about Jay Panchal, a passionate software developer with expertise in AI, machine learning, and full-stack development. Discover his professional journey, technical skills, and interests.');
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'About Jay Panchal - Software Developer & AI Enthusiast');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Learn about Jay Panchal, a passionate software developer with expertise in AI, machine learning, and full-stack development.');
    }
  }, []);

  return (
    <>
      <PageLoadingOverlay isLoading={isLoading} />
      <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="min-h-screen bg-white dark:bg-black" role="main" aria-label="About Jay Panchal page content">
          {/* Hero Section */}
          <AnimatedSection 
            className="text-center poiret-one-regular py-30 min-h-screen sm:min-h-0 flex flex-col justify-center items-center"
            animationType="fadeInUp"
            id="hero"
          >
            <h1 className="text-6xl lg:text-8xl lexend-900 mb-8" tabIndex={0}>
              About Jay
            </h1>
            <p className="poiret-one-regular text-center text-lg mt-4 font-bold max-w-2xl" role="doc-subtitle">
              Software Developer, AI Enthusiast, and Storyteller
            </p>
          </AnimatedSection>

          {/* Content Sections */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
            {/* Personal Introduction */}
            <AnimatedSection className="text-center" animationType="fadeInUp" id="introduction">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-black dark:text-white">
                Hello, I'm Jay
              </h2>
              <div className="poiret-one-regular text-base sm:text-lg leading-relaxed space-y-4 text-black dark:text-white">
                <p>
                  Welcome to my corner of the internet! I'm a passionate software developer with a deep fascination for artificial intelligence and a love for sharing stories through code and words.
                </p>
                <p>
                  My journey in technology has been driven by curiosity and a desire to create meaningful solutions that make a difference. Whether I'm building applications, exploring AI possibilities, or writing about my experiences, I believe in the power of technology to connect and inspire.
                </p>
              </div>
            </AnimatedSection>

            {/* Professional Journey */}
            <AnimatedSection id="professional-journey">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Professional Journey
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <InteractiveCard animationType="fadeInLeft">
                  <h3 className="lexend-600 text-xl sm:text-2xl mb-4 text-black dark:text-white">
                    Software Development
                  </h3>
                  <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                    With years of experience in full-stack development, I've worked with modern technologies to build scalable applications. My expertise spans from frontend frameworks to backend systems, always focusing on clean code and user experience.
                  </p>
                </InteractiveCard>
                <InteractiveCard animationType="fadeInRight">
                  <h3 className="lexend-600 text-xl sm:text-2xl mb-4 text-black dark:text-white">
                    AI & Machine Learning
                  </h3>
                  <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                    The intersection of AI and practical applications fascinates me. I explore machine learning models, natural language processing, and how AI can solve real-world problems while remaining ethical and accessible.
                  </p>
                </InteractiveCard>
              </div>
            </AnimatedSection>

            {/* Experience & Skills */}
            <AnimatedSection id="experience-skills">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Experience & Expertise
              </h2>
              <div className="space-y-6">
                <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.2s_forwards]">
                  <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                    Technical Skills
                  </h3>
                  <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                    JavaScript/TypeScript, React, Next.js, Node.js, Python, Machine Learning frameworks, Cloud platforms, and modern development tools. I believe in continuous learning and staying current with emerging technologies.
                  </p>
                </div>
                <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.4s_forwards]">
                  <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                    Problem-Solving Approach
                  </h3>
                  <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                    I approach challenges with analytical thinking, breaking down complex problems into manageable solutions. My development philosophy centers on writing maintainable code, thorough testing, and creating intuitive user experiences.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Interests & Hobbies */}
            <AnimatedSection id="beyond-code">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Beyond Code
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SkillCard
                  title="Writing & Storytelling"
                  description="I enjoy sharing experiences and insights through writing, whether it's technical tutorials, personal reflections, or stories about the intersection of technology and life."
                  animationType="scaleIn"
                />
                <SkillCard
                  title="Continuous Learning"
                  description="Technology evolves rapidly, and I'm passionate about staying curious. I regularly explore new frameworks, attend tech talks, and experiment with emerging technologies."
                  animationType="scaleIn"
                />
                <SkillCard
                  title="Community & Collaboration"
                  description="I believe in the power of community in tech. Whether it's contributing to open source, mentoring others, or collaborating on innovative projects, I value connection and shared growth."
                  animationType="scaleIn"
                />
              </div>
            </AnimatedSection>

            {/* Contact Information */}
            <AnimatedSection className="text-center" id="contact" animationType="fadeInUp">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-black dark:text-white">
                Let's Connect
              </h2>
              <div className="space-y-4">
                <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                  I'm always interested in connecting with fellow developers, discussing new ideas, or exploring potential collaborations.
                </p>
                <div className="flex flex-col sm:flex-row justify-center sm:space-x-8 space-y-6 sm:space-y-0 mt-8">
                  <div className="text-center">
                    <h3 className="lexend-600 text-base sm:text-lg mb-2 text-black dark:text-white">
                      Professional
                    </h3>
                    <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
                      Available for freelance projects and full-time opportunities
                    </p>
                  </div>
                  <div className="text-center">
                    <h3 className="lexend-600 text-base sm:text-lg mb-2 text-black dark:text-white">
                      Collaboration
                    </h3>
                    <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
                      Open to discussing innovative projects and ideas
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </main>
      </div>
    </>
  );
}