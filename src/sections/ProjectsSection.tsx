import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import LiveProjectButton from '../components/LiveProjectButton'

interface Project {
  number: string
  name: string
  category: string
  col1Img1: string
  col1Img2: string
  col2Img: string
}

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'Nextlevel Studio',
    category: 'Client',
    col1Img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1Img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2Img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    number: '02',
    name: 'Aura Brand Identity',
    category: 'Personal',
    col1Img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1Img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2Img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    number: '03',
    name: 'Solaris Digital',
    category: 'Client',
    col1Img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1Img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2Img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
  },
]

const TOTAL_CARDS = PROJECTS.length

interface ProjectCardProps {
  project: Project
  index: number
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress']
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, scrollYProgress }) => {
  const targetScale = 1 - (TOTAL_CARDS - 1 - index) * 0.03
  const scale = useTransform(
    scrollYProgress,
    [index / TOTAL_CARDS, 1],
    [1, targetScale]
  )

  return (
    <div
      className="h-[85vh] sticky"
      style={{ top: '6rem' }}
    >
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] p-4 sm:p-6 md:p-8 h-full"
        id={`project-card-${index}`}
        aria-label={`Project: ${project.name}`}
      >
        {/* Background */}
        <div
          className="absolute inset-0 rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
          style={{ background: '#0C0C0C' }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full gap-4 sm:gap-5 md:gap-6">
          {/* Top row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
              {/* Number */}
              <span
                className="font-black leading-none select-none"
                style={{
                  color: '#D7E2EA',
                  fontSize: 'clamp(2.5rem, 8vw, 120px)',
                  opacity: 0.12,
                }}
                aria-hidden
              >
                {project.number}
              </span>
              {/* Category + Name */}
              <div className="flex flex-col">
                <span
                  className="font-light uppercase tracking-widest"
                  style={{ color: '#D7E2EA', fontSize: 'clamp(0.65rem, 1vw, 0.9rem)', opacity: 0.5 }}
                >
                  {project.category}
                </span>
                <h3
                  className="font-black uppercase leading-tight"
                  style={{ color: '#D7E2EA', fontSize: 'clamp(1rem, 2.5vw, 2.5rem)' }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <LiveProjectButton />
          </div>

          {/* Image grid */}
          <div className="flex gap-3 sm:gap-4 flex-1 min-h-0">
            {/* Left column — 40% */}
            <div className="flex flex-col gap-3 sm:gap-4" style={{ width: '40%' }}>
              <img
                src={project.col1Img1}
                alt={`${project.name} preview 1`}
                loading="lazy"
                className="w-full object-cover rounded-[28px] sm:rounded-[36px] md:rounded-[46px]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              />
              <img
                src={project.col1Img2}
                alt={`${project.name} preview 2`}
                loading="lazy"
                className="w-full object-cover rounded-[28px] sm:rounded-[36px] md:rounded-[46px] flex-1"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              />
            </div>
            {/* Right column — 60% */}
            <div style={{ width: '60%' }}>
              <img
                src={project.col2Img}
                alt={`${project.name} preview 3`}
                loading="lazy"
                className="w-full h-full object-cover rounded-[28px] sm:rounded-[36px] md:rounded-[46px]"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={containerRef}
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24"
      style={{ background: '#0C0C0C' }}
      id="projects"
      aria-label="Selected projects"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight text-center"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Proyectos
        </h2>
      </FadeIn>

      {/* Sticky stacking cards */}
      <div className="flex flex-col">
        {PROJECTS.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
