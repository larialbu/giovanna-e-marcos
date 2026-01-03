"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function JourneySection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-balance text-foreground mb-8">A Caminhada</h2>
        </div>

        <div
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="space-y-6 order-2 md:order-1">
            <p className="text-lg text-pretty leading-relaxed text-foreground/90">
              Minha vida melhorou em todos os aspectos ao seu lado. Obrigada por fazer parte dos meus muitos recomeços,
              por sonhar comigo e por ser casa e abrigo quando ninguém mais é.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/90 font-medium">
              Obrigada por ser meu companheiro, por ser fiel ao amor que construímos, porque aquilo que Deus uniu, nada
              separa.
            </p>
          </div>

          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl order-1 md:order-2">
            <Image src="/couple-holding-hands-walking-together-path-journey.jpg" alt="Nossa caminhada juntos" fill className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
