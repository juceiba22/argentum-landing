import React from 'react'

const LiveProjectButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <button
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest cursor-pointer
        px-8 py-3 sm:px-10 sm:py-3.5
        text-sm sm:text-base
        transition-all duration-200 hover:bg-[#D7E2EA]/10 active:scale-95
        ${className}`}
    >
      Live Project
    </button>
  )
}

export default LiveProjectButton
