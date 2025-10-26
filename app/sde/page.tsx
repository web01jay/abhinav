'use client';

import { PageLoadingOverlay, usePageTransition } from '@/components/LoadingStates';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ProjectCard, InteractiveCard, SkillCard } from '@/components/Cards';
import { useEffect } from 'react';

export default function SDE() {
  const { isLoading } = usePageTransition();

  useEffect(() => {
    // Set page-specific metadata
    document.title = 'Software Development Portfolio - Jay Panchal | Web with Jay';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore Jay Panchal\'s software development portfolio featuring full-stack projects, technical expertise in React, Next.js, Node.js, and modern web technologies.');
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Software Development Portfolio - Jay Panchal');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Explore Jay Panchal\'s software development portfolio featuring full-stack projects and technical expertise.');
    }
  }, []);

  return (
    <>
      <PageLoadingOverlay isLoading={isLoading} />
      <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="min-h-screen bg-white dark:bg-black" role="main" aria-label="Software development portfolio page content">
          {/* Hero Section */}
          <AnimatedSection 
            className="text-center poiret-one-regular py-30 min-h-screen sm:min-h-0 flex flex-col justify-center items-center"
            animationType="fadeInUp"
            id="hero"
          >
            <h1 className="text-6xl lg:text-8xl lexend-900 mb-8">
              Software Development
            </h1>
            <p className="poiret-one-regular text-center text-lg mt-4 font-bold max-w-2xl">
              Building scalable applications with modern technologies and best practices
            </p>
          </AnimatedSection>

          {/* Content Sections */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
            {/* Technical Skills Section */}
            <AnimatedSection id="technical-expertise">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Technical Expertise
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <InteractiveCard animationType="fadeInLeft">
                  <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
                    Frontend Technologies
                  </h3>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        React
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Next.js
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        TypeScript
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        JavaScript
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Tailwind CSS
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        HTML5
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        CSS3
                      </span>
                    </div>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="fadeInRight">
                  <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
                    Backend & Tools
                  </h3>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Node.js
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Python
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Express.js
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        PostgreSQL
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Git
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        Docker
                      </span>
                      <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                        AWS
                      </span>
                    </div>
                  </div>
                </InteractiveCard>
              </div>
            </AnimatedSection>

            {/* Featured Projects Section */}
            <AnimatedSection id="featured-projects">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Featured Projects
              </h2>
              <div className="space-y-8">
                <ProjectCard
                  title="E-Commerce Platform"
                  description="A full-stack e-commerce solution built with Next.js and Node.js, featuring user authentication, payment processing, inventory management, and real-time order tracking. Implemented responsive design and optimized for performance with server-side rendering."
                  technologies={['Next.js', 'Node.js', 'PostgreSQL', 'Stripe API']}
                  category="Full Stack"
                  animationType="fadeInUp"
                />
                <ProjectCard
                  title="Task Management Dashboard"
                  description="A collaborative project management tool with real-time updates, drag-and-drop functionality, team collaboration features, and advanced filtering. Built with React and integrated with WebSocket for live updates and notifications."
                  technologies={['React', 'TypeScript', 'WebSocket', 'Express.js']}
                  category="Frontend Focus"
                  animationType="fadeInUp"
                />
                <ProjectCard
                  title="API Gateway & Microservices"
                  description="Designed and implemented a scalable microservices architecture with API gateway, service discovery, load balancing, and comprehensive monitoring. Deployed using Docker containers with automated CI/CD pipelines."
                  technologies={['Node.js', 'Docker', 'AWS', 'Redis']}
                  category="Backend Focus"
                  animationType="fadeInUp"
                />
              </div>
            </AnimatedSection>

            {/* Programming Languages & Frameworks */}
            <AnimatedSection id="languages-frameworks">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Languages & Frameworks
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InteractiveCard animationType="scaleIn">
                  <h3 className="lexend-600 text-xl mb-4 text-black dark:text-white text-center">
                    Primary Languages
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">JavaScript/TypeScript</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Python</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">HTML/CSS</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="scaleIn">
                  <h3 className="lexend-600 text-xl mb-4 text-black dark:text-white text-center">
                    Frameworks & Libraries
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">React/Next.js</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Node.js/Express</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Tailwind CSS</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="scaleIn">
                  <h3 className="lexend-600 text-xl mb-4 text-black dark:text-white text-center">
                    Tools & Platforms
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Git/GitHub</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Docker/AWS</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">PostgreSQL/MongoDB</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                  </div>
                </InteractiveCard>
              </div>
            </AnimatedSection>

            {/* Development Philosophy */}
            <AnimatedSection id="development-philosophy">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Development Philosophy
              </h2>
              <div className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <p className="poiret-one-regular text-base sm:text-lg leading-relaxed text-black dark:text-white mb-8">
                    My approach to software development is grounded in creating maintainable, scalable, and user-focused solutions. 
                    I believe in writing clean code that not only works today but can be easily understood and extended tomorrow.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-6">
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.2s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        Code Quality & Testing
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        I prioritize writing clean, well-documented code with comprehensive test coverage. 
                        Every feature is built with maintainability in mind, using established patterns and best practices.
                      </p>
                    </div>
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.4s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        User-Centered Design
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        Technology should serve people, not the other way around. I focus on creating intuitive interfaces 
                        and seamless user experiences that solve real problems effectively.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.6s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        Continuous Learning
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        The tech landscape evolves rapidly, and I stay current with emerging technologies, frameworks, 
                        and methodologies. I believe in adapting and growing with the industry.
                      </p>
                    </div>
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.8s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        Collaboration & Communication
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        Great software is built by great teams. I value clear communication, code reviews, 
                        and collaborative problem-solving to deliver the best possible solutions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Call to Action */}
            <AnimatedSection 
              className="text-center bg-zinc-50 dark:bg-zinc-900 p-8 sm:p-12 rounded-lg border border-zinc-200 dark:border-zinc-700"
              id="call-to-action"
              animationType="fadeInUp"
            >
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-6 text-black dark:text-white">
                Let's Build Something Great
              </h2>
              <div className="poiret-one-regular text-base sm:text-lg leading-relaxed space-y-4 text-black dark:text-white max-w-2xl mx-auto">
                <p>
                  I'm always excited to work on challenging projects that push the boundaries of what's possible. 
                  Whether you're looking for a full-stack developer, need help with a specific technology, 
                  or want to discuss innovative ideas, I'd love to hear from you.
                </p>
                <p>
                  Let's create software that makes a difference.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row justify-center sm:space-x-8 space-y-6 sm:space-y-0">
                <div className="text-center">
                  <h3 className="lexend-600 text-base sm:text-lg mb-2 text-black dark:text-white">
                    Available for
                  </h3>
                  <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
                    Full-time opportunities & Freelance projects
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="lexend-600 text-base sm:text-lg mb-2 text-black dark:text-white">
                    Interested in
                  </h3>
                  <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
                    Innovative tech solutions & Team collaboration
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </main>
      </div>
    </>
  );
}