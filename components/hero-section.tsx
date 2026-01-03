"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-b from-background to-secondary/30">
      <div
        className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <h1 className="font-serif text-6xl md:text-8xl text-balance text-foreground mb-12">Marcos & Giovanna</h1>

        <div className="relative w-full max-w-2xl mx-auto aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
          <Image src="/romantic-couple-embracing-soft-lighting-natural-ou.jpg" alt="Marcos e Giovanna" fill className="object-cover" priority />
        </div>
      </div>
    </section>
  )
}
