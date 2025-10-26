'use client';

import { PageLoadingOverlay, usePageTransition } from '@/components/LoadingStates';
import { AnimatedSection } from '@/components/AnimatedSection';
import { ProjectCard, InteractiveCard, SkillCard } from '@/components/Cards';
import { useEffect } from 'react';

export default function AI() {
  const { isLoading } = usePageTransition();

  useEffect(() => {
    // Set page-specific metadata
    document.title = 'AI & Machine Learning Projects - Jay Panchal | Web with Jay';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Discover Jay Panchal\'s AI and machine learning projects, expertise in neural networks, NLP, computer vision, and ethical AI development.');
    }

    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'AI & Machine Learning Projects - Jay Panchal');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Discover Jay Panchal\'s AI and machine learning projects, expertise in neural networks, NLP, computer vision, and ethical AI development.');
    }
  }, []);

  return (
    <>
      <PageLoadingOverlay isLoading={isLoading} />
      <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="min-h-screen bg-white dark:bg-black" role="main" aria-label="AI and machine learning projects page content">
          {/* Hero Section */}
          <AnimatedSection 
            className="text-center poiret-one-regular py-30 min-h-screen sm:min-h-0 flex flex-col justify-center items-center"
            animationType="fadeInUp"
            id="hero"
          >
            <h1 className="text-6xl lg:text-8xl lexend-900 mb-8">
              AI & Machine Learning
            </h1>
            <p className="poiret-one-regular text-center text-lg mt-4 font-bold max-w-2xl">
              Exploring the frontiers of artificial intelligence and building intelligent solutions for tomorrow
            </p>
          </AnimatedSection>

          {/* Content Sections */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
            {/* AI Expertise Section */}
            <AnimatedSection id="ai-expertise">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                AI Expertise & Interests
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <InteractiveCard animationType="fadeInLeft">
                  <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
                    Machine Learning
                  </h3>
                  <p className="poiret-one-regular text-lg text-black dark:text-white mb-4">
                    Deep understanding of supervised and unsupervised learning algorithms, neural networks, 
                    and model optimization techniques. Experience with both traditional ML approaches and modern deep learning architectures.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Neural Networks
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Deep Learning
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Model Optimization
                    </span>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="fadeInRight">
                  <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
                    Natural Language Processing
                  </h3>
                  <p className="poiret-one-regular text-lg text-black dark:text-white mb-4">
                    Passionate about language understanding, text analysis, and conversational AI. 
                    Working with transformer models, sentiment analysis, and building intelligent chatbots and language applications.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Transformers
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Text Analysis
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Conversational AI
                    </span>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="fadeInLeft">
                  <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
                    Computer Vision
                  </h3>
                  <p className="poiret-one-regular text-lg text-black dark:text-white mb-4">
                    Exploring image recognition, object detection, and visual understanding systems. 
                    Experience with convolutional neural networks and modern computer vision architectures for practical applications.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      CNNs
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Object Detection
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Image Recognition
                    </span>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="fadeInRight">
                  <h3 className="lexend-600 text-2xl mb-4 text-black dark:text-white">
                    AI Ethics & Responsible AI
                  </h3>
                  <p className="poiret-one-regular text-lg text-black dark:text-white mb-4">
                    Committed to developing AI systems that are fair, transparent, and beneficial. 
                    Focus on bias detection, model interpretability, and ensuring AI solutions serve humanity responsibly.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Bias Detection
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Model Interpretability
                    </span>
                    <span className="px-3 py-1 bg-zinc-200 dark:bg-zinc-800 text-sm lexend-400 rounded-full text-black dark:text-white">
                      Ethical AI
                    </span>
                  </div>
                </InteractiveCard>
              </div>
            </AnimatedSection>

            {/* Machine Learning Projects Showcase */}
            <AnimatedSection id="featured-ai-projects">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Featured AI Projects
              </h2>
              <div className="space-y-8">
                <ProjectCard
                  title="Intelligent Document Analysis System"
                  description="Built an end-to-end document processing pipeline using computer vision and NLP techniques. The system automatically extracts, categorizes, and analyzes information from various document types, achieving 95% accuracy in classification and key information extraction."
                  technologies={['Computer Vision', 'NLP', 'TensorFlow', 'Python']}
                  category="Production Ready"
                  animationType="fadeInUp"
                />
                <ProjectCard
                  title="Predictive Analytics Platform"
                  description="Developed a machine learning platform for business forecasting and trend analysis. Implemented multiple ML algorithms including time series analysis, regression models, and ensemble methods to provide accurate predictions for business decision-making."
                  technologies={['Time Series', 'Scikit-learn', 'Pandas', 'FastAPI']}
                  category="ML Pipeline"
                  animationType="fadeInUp"
                />
                <ProjectCard
                  title="Conversational AI Assistant"
                  description="Created an intelligent chatbot using transformer models and natural language understanding. The system handles complex conversations, maintains context, and provides personalized responses while ensuring user privacy and data security."
                  technologies={['Transformers', 'Hugging Face', 'PyTorch', 'BERT']}
                  category="NLP Focus"
                  animationType="fadeInUp"
                />
              </div>
            </AnimatedSection>

            {/* Technologies and Tools */}
            <AnimatedSection id="ai-technologies">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                AI Technologies & Tools
              </h2>
              <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InteractiveCard animationType="scaleIn">
                  <h3 className="lexend-600 text-xl mb-4 text-black dark:text-white text-center">
                    ML Frameworks
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">TensorFlow</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">PyTorch</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Scikit-learn</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Keras</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="scaleIn">
                  <h3 className="lexend-600 text-xl mb-4 text-black dark:text-white text-center">
                    Data & Analytics
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Pandas</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">NumPy</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Jupyter</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Expert</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Matplotlib</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                  </div>
                </InteractiveCard>
                <InteractiveCard animationType="scaleIn">
                  <h3 className="lexend-600 text-xl mb-4 text-black dark:text-white text-center">
                    Cloud & Deployment
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">AWS SageMaker</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Google Cloud AI</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Intermediate</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">Docker</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Advanced</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="poiret-one-regular text-base text-black dark:text-white">MLflow</span>
                      <span className="text-sm lexend-400 text-zinc-600 dark:text-zinc-400">Intermediate</span>
                    </div>
                  </div>
                </InteractiveCard>
              </div>
            </AnimatedSection>

            {/* Research Interests and Future Goals */}
            <AnimatedSection id="research-interests">
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-8 text-center text-black dark:text-white">
                Research Interests & Future Goals
              </h2>
              <div className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                  <p className="poiret-one-regular text-base sm:text-lg leading-relaxed text-black dark:text-white mb-8">
                    My research interests lie at the intersection of practical AI applications and ethical considerations. 
                    I'm passionate about developing AI systems that are not only powerful but also transparent, fair, and beneficial to society.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  <div className="space-y-6">
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.2s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        Explainable AI
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        Developing methods to make AI decision-making processes more transparent and interpretable, 
                        especially in critical applications like healthcare and finance where understanding the 'why' is crucial.
                      </p>
                    </div>
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.4s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        Multimodal AI Systems
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        Exploring the integration of different AI modalities (text, vision, audio) to create more comprehensive 
                        and human-like AI systems that can understand and interact with the world more naturally.
                      </p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.6s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        AI for Social Good
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        Applying AI technologies to address societal challenges such as climate change, healthcare accessibility, 
                        and educational equity. I believe AI should be a force for positive change in the world.
                      </p>
                    </div>
                    <div className="border-l-4 border-zinc-300 dark:border-zinc-700 pl-4 sm:pl-6 opacity-0 translate-x-8 transition-all duration-700 ease-out animate-[fadeInLeft_0.7s_ease-out_0.8s_forwards]">
                      <h3 className="lexend-600 text-lg sm:text-xl mb-2 text-black dark:text-white">
                        Edge AI & Efficiency
                      </h3>
                      <p className="poiret-one-regular text-base sm:text-lg text-black dark:text-white">
                        Researching methods to make AI models more efficient and deployable on edge devices, 
                        enabling intelligent applications that work offline and respect user privacy.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Future Vision */}
            <AnimatedSection 
              className="text-center bg-zinc-50 dark:bg-zinc-900 p-8 sm:p-12 rounded-lg border border-zinc-200 dark:border-zinc-700"
              id="future-vision"
              animationType="fadeInUp"
            >
              <h2 className="lexend-700 text-3xl sm:text-4xl mb-6 text-black dark:text-white">
                The Future of AI
              </h2>
              <div className="poiret-one-regular text-base sm:text-lg leading-relaxed space-y-4 text-black dark:text-white max-w-2xl mx-auto">
                <p>
                  I envision a future where AI augments human capabilities rather than replacing them. 
                  My goal is to contribute to building AI systems that are ethical, accessible, and genuinely helpful 
                  in solving real-world problems.
                </p>
                <p>
                  Whether it's through developing more interpretable models, creating AI tools for social good, 
                  or advancing the field through research and collaboration, I'm committed to shaping a positive AI future.
                </p>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row justify-center sm:space-x-8 space-y-6 sm:space-y-0">
                <div className="text-center">
                  <h3 className="lexend-600 text-base sm:text-lg mb-2 text-black dark:text-white">
                    Current Focus
                  </h3>
                  <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
                    Explainable AI & Ethical ML
                  </p>
                </div>
                <div className="text-center">
                  <h3 className="lexend-600 text-base sm:text-lg mb-2 text-black dark:text-white">
                    Next Goals
                  </h3>
                  <p className="poiret-one-regular text-sm sm:text-base text-black dark:text-white">
                    Multimodal Systems & Edge AI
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