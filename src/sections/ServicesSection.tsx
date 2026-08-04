import React from 'react'
import FadeIn from '../components/FadeIn'

interface Service {
  number: string
  name: string
  description: string
}

const SERVICES: Service[] = [
  {
    number: '01',
    name: 'Web-apps para tu negocio',
    description:
      'Desarrollamos aplicaciones y sistemas para tu negocio integrados a todos los medios de pago y ARCA. Nuestro objetivo es que digitalices tu comercio y tengas la contabilidad a un costo mínimo automatizando todos tus procesos.',
  },
  {
    number: '02',
    name: 'Automatizaciones',
    description:
      'Creamos bots personalizados de WhatsApp para tu negocio y automatizamos el contenido de tus redes sociales 100% con IA para que te desligues totalmente de ese trabajo y seas más eficiente.',
  },
  {
    number: '03',
    name: 'Acompañante IA',
    description:
      'Te ayudamos a aplicar IA a tu negocio, automatizando procesos con las herramientas que ya utilizas. Te enseñamos a usar las herramientas para que vos mismo la apliques.',
  },
  {
    number: '04',
    name: 'Argentum comunidad',
    description:
      'Desarrollamos video-juegos, salas de streaming privadas, fomentando la educación y un uso consciente y recreativo de las plataformas digitales.',
  },
  {
    number: '05',
    name: 'Web Design',
    description:
      'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
  },
]

const ServicesSection: React.FC = () => {
  return (
    <section
      className="rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#FFFFFF' }}
      id="price"
      aria-label="Services"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 leading-none tracking-tight"
          style={{ color: '#0C0C0C', fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Nuestros servicios
        </h2>
      </FadeIn>

      {/* Service list */}
      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={24}>
            <div
              className="flex items-start gap-4 sm:gap-6 md:gap-8 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom:
                  i < SERVICES.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : 'none',
                borderTop: i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : 'none',
              }}
            >
              {/* Number */}
              <span
                className="font-black leading-none flex-shrink-0 select-none"
                style={{
                  color: '#0C0C0C',
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                  lineHeight: 1,
                  opacity: 0.08,
                }}
                aria-hidden
              >
                {service.number}
              </span>

              {/* Name + description */}
              <div className="flex flex-col justify-center pt-1 sm:pt-2 md:pt-3">
                <h3
                  className="font-medium uppercase leading-tight"
                  style={{ color: '#0C0C0C', fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl mt-2 md:mt-3"
                  style={{
                    color: '#0C0C0C',
                    opacity: 0.6,
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
