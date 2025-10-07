import React from 'react'
import { ContuctLeftCard } from './cards/ContuctLeftCard'
import { ContuctRightCard } from './cards/ContuctRightCard'

export default function ContactUs() {
  return (
    // Ekhane prothom code block theke layout classes gulo apply kora holo
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center w-full max-w-7xl mx-auto p-4 md:p-8">
      
      {/* ContuctLeftCard (Bamor diker card, jate "Get in Touch" info ache) */}
      <div className="w-full lg:w-1/2"> 
        {/* W-full o lg:w-1/2 dewa holo jeno duita card shoman jayga ney large screen e */}
        <ContuctLeftCard />
      </div>

      {/* ContuctRightCard (Dan diker form card) */}
      <div className="w-full lg:w-1/2">
        <ContuctRightCard />
      </div>
    </div>
  )
}