"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function FutureSection() {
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
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-4 py-20 bg-gradient-to-t from-background to-secondary/30"
    >
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center space-y-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-balance text-foreground">O Agora e O Futuro</h2>

          <div className="relative w-full max-w-2xl mx-auto aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
            <Image src="/couple-silhouette-watching-horizon-sunset-future-h.jpg" alt="Nosso futuro juntos" fill className="object-cover" />
          </div>

          <div className="space-y-6 max-w-2xl mx-auto">
            <p className="text-xl md:text-2xl text-pretty leading-relaxed text-foreground/90 font-medium">
              Todos os dias, escolho você novamente.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/80">
              E vou continuar escolhendo, em cada amanhecer, em cada desafio, em cada sonho. Porque com você, eu
              encontrei meu lar, meu amor, minha eternidade.
            </p>
          </div>

          <div className="pt-8">
            <p className="font-serif text-3xl md:text-4xl text-foreground">♡</p>
          </div>
        </div>
      </div>
    </section>
  )
}
