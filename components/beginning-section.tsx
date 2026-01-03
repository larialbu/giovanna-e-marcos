"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function BeginningSection() {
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
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-balance text-foreground mb-8">O Começo</h2>
          <p className="text-xl md:text-2xl text-pretty text-muted-foreground leading-relaxed max-w-3xl mx-auto italic">
            "Nem todo encontro é acaso.
            <br />
            Alguns são resposta.
            <br />
            Essa é a nossa história escrita com tempo, cuidado
            <br />e uma grande Jesuscidência."
          </p>
        </div>

        <div
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/star-map-constellation-romantic-night-sky-celestia.jpg"
              alt="Mapa Estelar - O céu de quando tudo começou"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <h3 className="font-serif text-2xl md:text-3xl text-foreground">O céu de quando tudo começou.</h3>
            <p className="text-lg text-pretty leading-relaxed text-foreground/80">
              Mas sabemos que isso não é 100% verdade, né?
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/80">
              Nossa história começou antes mesmo de existirmos. Quando minha vó, que tanto te ama, fez o bolo do
              casamento dos seus pais, Jesus já estava presente, cruzando nossos caminhos muito antes de nós.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/80">
              Esse mapa não marca o começo de tudo, mas o momento em que a nossa história começou a se unir.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/80 font-medium">
              O nosso primeiro beijo.
              <br />O nosso primeiro passo juntos,
              <br />
              achando que seria apenas um beijo…
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
