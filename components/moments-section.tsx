"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/giovanna-e-marcos/components/ui/button"

const moments = [
  {
    id: 1,
    image: "/beautiful-flower-bouquet-colorful-romantic-arrange.jpg",
    alt: "Primeiro buquê",
  },
  {
    id: 2,
    image: "/sunflower-field-yellow-flowers-bright-sunshine-gar.jpg",
    alt: "Girassol",
  },
  {
    id: 3,
    image: "/tangled-rapunzel-sun-ring-jewelry-disney-inspired.jpg",
    alt: "Anel de Enrolados",
  },
  {
    id: 4,
    image: "/concert-crowd-music-festival-lights-atmosphere-rom.jpg",
    alt: "Show da Anavitória",
  },
  {
    id: 5,
    image: "/concert-stage-lights-music-show-romantic-atmospher.jpg",
    alt: "Show do Luan Santana",
  },
]

export function MomentsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % moments.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + moments.length) % moments.length)
  }

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-accent/20">
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-4xl md:text-5xl text-balance text-foreground mb-8">Momentos Marcantes</h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="text-lg text-pretty leading-relaxed text-foreground/90">
              De todos os momentos que vivemos, alguns moram para sempre na minha memória.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/90">
              Como o meu primeiro buquê — o primeiro que recebi em toda a minha vida. Tanto aquele improvisado,
              arrancado de cada galho, quanto o que foi comprado com tanto carinho.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/90">
              O girassol que você plantou para mim, por ser a minha flor favorita.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/90">
              O meu anel de Enrolados, que, mesmo sendo caríssimo, você fez questão de me dar e que carrega tanto amor e
              significado.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/90">
              E os nossos shows, sonhos meus realizados ao seu lado. O da Anavitória, cheio de marcos da nossa história.
              E o do Luan Santana, onde vivi um sonho de criança com você.
            </p>
            <p className="text-lg text-pretty leading-relaxed text-foreground/90 font-medium">
              Obrigada por me proporcionar tudo isso.
            </p>
          </div>
        </div>

        <div
          className={`relative transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={moments[currentIndex].image || "/placeholder.svg"}
              alt={moments[currentIndex].alt}
              fill
              className="object-cover transition-opacity duration-500"
              key={currentIndex}
            />
          </div>

          <Button
            variant="secondary"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>

          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full shadow-lg"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>

          <div className="flex justify-center gap-2 mt-6">
            {moments.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
