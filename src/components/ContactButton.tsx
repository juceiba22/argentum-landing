import React from 'react'

const ContactButton: React.FC<{ className?: string; label?: string }> = ({
  className = '',
  label = 'Contact Me',
}) => {
  return (
    <button
      id="contact-button"
      className={`rounded-full font-medium uppercase tracking-widest text-white cursor-pointer
        px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4
        text-xs sm:text-sm md:text-base
        transition-all duration-300 hover:brightness-110 hover:scale-105 active:scale-95
        ${className}`}
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
      onClick={() => {
        const subject = encodeURIComponent('Project Inquiry')
        const body = encodeURIComponent("Hi Jack, I'd love to discuss a project with you!")
        window.location.href = `mailto:jack@3dcreator.com?subject=${subject}&body=${body}`
      }}
    >
      {label}
    </button>
  )
}

export default ContactButton
