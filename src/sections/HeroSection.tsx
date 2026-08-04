import React from 'react'
import FadeIn from '../components/FadeIn'
import WhatsAppButton from '../components/WhatsAppButton'
import Magnet from '../components/Magnet'

// Image served from /public
const PORTRAIT_IMG = '/Sol de Mayo morado.png'

const navLinks = [
  { label: 'Acerca de', href: '#about' },
  { label: 'Servicios',  href: '#price' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Contacto',  href: '#contact' },
]

const HeroSection: React.FC = () => {
  return (
    <section
      className="h-screen flex flex-col relative"
      style={{ overflowX: 'clip', background: '#0C0C0C' }}
      id="hero"
    >
      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm md:text-lg lg:text-[1.4rem] font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70"
              style={{ color: '#D7E2EA' }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <FadeIn delay={0.15} y={40} className="overflow-hidden">
        <h1
          className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center
            text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]
            mt-6 sm:mt-4 md:-mt-5"
        >
          Argentum.devs
        </h1>
      </FadeIn>

      {/* Portrait — centered absolutely.
          IMPORTANT: the outer div owns all CSS positional transforms
          (translate-x-1/2, translate-y-1/2). FadeIn lives INSIDE so that
          Framer Motion's entrance transform never conflicts with centering. */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10
          top-1/2 -translate-y-1/2
          sm:top-auto sm:translate-y-0 sm:bottom-0
          w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]"
      >
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={PORTRAIT_IMG}
              alt="Argentum.devs — equipo"
              className="w-full h-auto select-none pointer-events-none"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-end mt-auto px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        {/* Left: tagline */}
        <FadeIn delay={0.35} y={20}>
          <p
            className="font-light uppercase tracking-wide leading-snug
              max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{
              color: '#D7E2EA',
              fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)',
            }}
          >
            Desarrollamos webs y apps enlatadas y a medida. Somos Argentum.devs
          </p>
        </FadeIn>

        {/* Right: WhatsApp CTA */}
        <FadeIn delay={0.5} y={20}>
          <WhatsAppButton />
        </FadeIn>
      </div>
    </section>
  )
}

export default HeroSection
