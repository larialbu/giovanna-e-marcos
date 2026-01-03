"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-blue-50">
      {/* Floating Hearts Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-8 h-8 text-rose-300 opacity-30 animate-float">✨</div>
        <div className="absolute top-40 right-20 w-6 h-6 text-sky-300 opacity-30 animate-float-delayed">💙</div>
        <div className="absolute top-60 left-1/3 w-5 h-5 text-blue-300 opacity-30 animate-float">✨</div>
        <div className="absolute bottom-40 left-1/4 w-10 h-10 text-rose-200 opacity-25 animate-float">💫</div>
        <div className="absolute top-80 right-1/3 w-7 h-7 text-sky-200 opacity-30 animate-float-delayed">✨</div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 py-16 overflow-hidden">
        {/* Animated gradient background */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-sky-200/40 via-blue-100/30 to-rose-100/30"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />

        {/* Decorative shapes */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-sky-300/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Names at top */}
          <div className="mb-8 overflow-hidden">
            <h1 className="font-serif text-5xl md:text-7xl text-balance bg-gradient-to-r from-sky-600 via-blue-500 to-sky-600 bg-clip-text text-transparent animate-fade-in-up drop-shadow-sm">
              Giovanna & Marcos
            </h1>
          </div>

          {/* Smaller image */}
          <div className="relative w-full max-w-xs mx-auto aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl animate-fade-in-up-delay-1 group">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 via-transparent to-blue-400/20 z-10 group-hover:from-sky-400/30 group-hover:to-blue-400/30 transition-all duration-500" />
            <img
              src="/image1.png"
              alt="Giovanna e Marcos"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Decorative border effect */}
            <div className="absolute inset-0 border-4 border-white/90 rounded-3xl" />
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-white via-sky-50/50 to-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="relative bg-white/60 backdrop-blur-sm p-12 rounded-3xl shadow-xl border border-sky-200/50">
            <div className="absolute -top-6 -left-6 text-9xl text-sky-300/40 font-serif leading-none">"</div>
            <blockquote className="relative z-10 font-serif text-2xl md:text-3xl text-gray-800 leading-relaxed px-8">
              Nem todo encontro é acaso.
              <br />
              Alguns são resposta.
              <br />
              <span className="text-sky-600 font-bold">Essa é a nossa história escrita com tempo, cuidado</span>
              <br />e uma grande Jesuscidência.
            </blockquote>
            <div className="absolute -bottom-6 -right-6 text-9xl text-sky-300/40 font-serif leading-none rotate-180">
              "
            </div>
          </div>
        </div>
      </section>

      {/* Beginning Section */}
      <section className="py-28 px-4 bg-gradient-to-b from-white via-sky-50/30 to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-200/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="font-serif text-5xl md:text-6xl text-center bg-gradient-to-r from-sky-600 via-blue-500 to-sky-600 bg-clip-text text-transparent mb-16">
            O Começo
          </h2>

          <div className="mb-12 text-center">
            <div className="inline-block bg-white/80 backdrop-blur-sm px-8 py-6 rounded-2xl shadow-lg border border-sky-200/50">
              <h3 className="font-serif text-3xl text-sky-600 mb-3">O céu de quando tudo começou.</h3>
              <p className="text-lg text-gray-600 italic">Mas sabemos que isso não é 100% verdade, né?</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div className="relative group">
  <div className="absolute -inset-6 bg-gradient-to-r from-sky-400/30 to-blue-500/30 rounded-3xl opacity-50 group-hover:opacity-70 transition-opacity blur-2xl" />

<div className="relative rounded-3xl shadow-2xl bg-white p-6">
  <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 via-transparent to-blue-500/20 z-10 group-hover:from-sky-400/30 group-hover:to-blue-500/30 transition-all duration-500 rounded-3xl" />

  <img
    src="/image.png"
    alt="Mapa de estrelas"
    className="w-full h-auto max-h-[520px] mx-auto object-contain transition-transform duration-700 group-hover:scale-105 relative z-0"
  />

  <div className="absolute inset-0 border-4 border-white/80 rounded-3xl pointer-events-none" />
</div>

</div>


            <div className="space-y-6">
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-sky-200/50 hover:shadow-2xl hover:border-sky-300/50 transition-all duration-300">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Nossa história começou antes mesmo de existirmos. Quando minha vó, que tanto te ama, fez o bolo do
                  casamento dos seus pais, Jesus já estava presente, cruzando nossos caminhos muito antes de nós.
                </p>
              </div>

              <div className="bg-gradient-to-br from-sky-50/80 to-blue-50/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-sky-200/50 hover:shadow-2xl hover:border-sky-300/50 transition-all duration-300">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Esse mapa não marca o começo de tudo, mas o momento em que a nossa história começou a se unir.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50/80 to-sky-50/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-blue-200/50 hover:shadow-2xl hover:border-blue-300/50 transition-all duration-300">
                <p className="text-lg text-gray-700 leading-relaxed">
                  O nosso primeiro beijo.
                  <br />
                  <span className="text-sky-600 font-serif text-xl">O nosso primeiro passo juntos,</span>
                  <br />
                  achando que seria apenas um beijo…
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-28 px-4 bg-gradient-to-b from-white via-blue-50/40 to-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-sky-200/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="font-serif text-5xl md:text-6xl text-center bg-gradient-to-r from-sky-600 via-blue-500 to-sky-600 bg-clip-text text-transparent mb-16">
            A Caminhada
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 order-2 md:order-1">
              <div className="bg-white/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border-l-4 border-sky-400 hover:shadow-2xl transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="text-3xl group-hover:scale-110 transition-transform">💝</div>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Minha vida melhorou em todos os aspectos ao seu lado. Obrigada por fazer parte dos meus muitos
                    recomeços, por sonhar comigo e por ser casa e abrigo quando ninguém mais é.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-sky-50/80 to-blue-50/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border-l-4 border-blue-500 hover:shadow-2xl transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="text-3xl group-hover:scale-110 transition-transform">🙏</div>
                  <div>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Obrigada por ser meu companheiro, por ser fiel ao amor que construímos,
                    </p>
                    <p className="mt-3 font-serif text-xl text-blue-600 italic">
                      porque aquilo que Deus uniu, nada separa.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group order-1 md:order-2">
              <div className="absolute -inset-6 bg-gradient-to-r from-blue-500/30 to-sky-400/30 rounded-3xl opacity-50 group-hover:opacity-70 transition-opacity blur-2xl" />
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-transparent to-sky-400/20 z-10 group-hover:from-blue-400/30 group-hover:to-sky-400/30 transition-all duration-500" />
                <img
                  src="/image copy.png"
                  alt="Caminhada juntos"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute inset-0 border-4 border-white/80 rounded-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moments Section */}
      <section className="py-28 px-4 bg-gradient-to-b from-white via-sky-50/30 to-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-5xl md:text-6xl text-center bg-gradient-to-r from-sky-600 via-blue-500 to-sky-600 bg-clip-text text-transparent mb-10">
            Momentos Marcantes
          </h2>

          <div className="text-center mb-14">
            <div className="inline-block bg-white/80 backdrop-blur-sm px-8 py-6 rounded-2xl shadow-lg border border-sky-200/50">
              <p className="text-xl text-gray-700 leading-relaxed font-serif">
                De todos os momentos que vivemos, alguns moram para sempre na minha memória.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-rose-200/50 hover:shadow-2xl hover:border-rose-300/50 transition-all duration-300 group">
              <div className="flex items-start gap-6">
                <div className="text-5xl md:text-6xl group-hover:scale-110 transition-transform">💐</div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-rose-600 mb-3">O Meu Primeiro Buquê</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    O primeiro que recebi em toda a minha vida. Tanto aquele improvisado, arrancado de cada galho,
                    quanto o que foi comprado com tanto carinho.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-50/80 to-yellow-50/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-amber-200/50 hover:shadow-2xl hover:border-amber-300/50 transition-all duration-300 group">
              <div className="flex items-start gap-6">
                <div className="text-5xl md:text-6xl group-hover:scale-110 transition-transform group-hover:rotate-12">
                  🌻
                </div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-amber-600 mb-3">O Girassol</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    O girassol que você plantou para mim, por ser a minha flor favorita.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-violet-50/80 to-purple-50/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-violet-200/50 hover:shadow-2xl hover:border-violet-300/50 transition-all duration-300 group">
              <div className="flex items-start gap-6">
                <div className="text-5xl md:text-6xl group-hover:scale-110 transition-transform group-hover:rotate-12">
                  💍
                </div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-violet-600 mb-3">O Anel de Enrolados</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    O meu anel de Enrolados, que, mesmo sendo caríssimo, você fez questão de me dar e que carrega tanto
                    amor e significado.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-50/80 to-blue-50/80 backdrop-blur-md p-8 md:p-10 rounded-3xl shadow-xl border border-sky-200/50 hover:shadow-2xl hover:border-sky-300/50 transition-all duration-300 group">
              <div className="flex items-start gap-6">
                <div className="text-5xl md:text-6xl group-hover:scale-110 transition-transform">🎵</div>
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-sky-600 mb-4">Nossos Shows</h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-4">
                    E os nossos shows, sonhos meus realizados ao seu lado.
                  </p>
                    <p className="text-gray-700 flex items-center gap-3">
                      <span className="text-2xl">🎤</span>
                      <span>
                        <span className="font-semibold text-sky-600">Anavitória</span> — cheio de marcos da nossa
                        história.
                      </span>
                    </p>
                    <p className="text-gray-700 flex items-center gap-3">
                      <span className="text-2xl">🎸</span>
                      <span>
                        <span className="font-semibold text-sky-600">Luan Santana</span> — onde vivi um sonho de criança
                        com você.
                      </span>
                    </p>
                  <p className="text-lg text-gray-700 leading-relaxed mt-6 font-serif italic text-sky-700">
                    Obrigada por me proporcionar tudo isso.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Improved Photo Carousel with Navigation */}
          <div className="mt-20">
            <h3 className="font-serif text-3xl md:text-4xl text-center text-sky-700 mb-12">
              Nossa Galeria de Memórias
            </h3>

            <div className="relative">
              {/* Carousel Navigation */}
              <button
                onClick={() => {
                  const container = document.getElementById("photo-carousel")
                  if (container) container.scrollBy({ left: -400, behavior: "smooth" })
                }}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-xl hover:bg-sky-100 transition-all hover:scale-110"
              >
                <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={() => {
                  const container = document.getElementById("photo-carousel")
                  if (container) container.scrollBy({ left: 400, behavior: "smooth" })
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-xl hover:bg-sky-100 transition-all hover:scale-110"
              >
                <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Scrollable Photo Container */}
              <div
                id="photo-carousel"
                className="flex gap-6 overflow-x-auto px-12 pb-6 snap-x snap-mandatory scrollbar-hide scroll-smooth"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {[
                 
                 
                  { src: "/image copy 4.png", label: "Show Anavitoria", color: "amber" },
                  { src: "/image copy 5.png", label: "Show Luan Santana", color: "rose" },
                   { src: "/image copy 6.png", label: "Anel de Enrolados", color: "violet" },
                   { src: "/image copy 2.png", label: "Flores", color: "emerald" },
                  { src: "/image copy 3.png", label: "Buque de flores", color: "blue" },
                  { src: "/image copy 7.png", label: "Por do sol", color: "cyan" },
                  { src: "/image copy 8.png", label: "Formatura", color: "indigo" },
                ].map((moment, i) => (
                  <div key={i} className="group relative flex-shrink-0 w-80 snap-center">
                    <div className="absolute -inset-3 bg-gradient-to-r from-sky-400/30 to-blue-600/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl duration-500" />
                    <div className="relative space-y-4">
                      <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 to-transparent z-10 group-hover:from-sky-400/40 transition-all duration-500" />
                        <img
                          src={moment.src || "/placeholder.svg"}
                          alt={moment.label}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 border-4 border-white/80 rounded-3xl" />
                      </div>
                      <p className="text-center text-gray-700 font-serif text-lg">{moment.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Section */}
      <section className="py-32 px-4 bg-gradient-to-b from-white via-sky-100/50 to-blue-200/50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-sky-300/30 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-300/20 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-5xl md:text-6xl bg-gradient-to-r from-sky-600 via-blue-500 to-sky-600 bg-clip-text text-transparent mb-16">
            O Agora & O Futuro
          </h2>

          <div className="space-y-8">
            <div className="bg-white/90 backdrop-blur-lg p-10 md:p-12 rounded-3xl shadow-2xl border border-sky-300/50">
              <p className="text-2xl md:text-3xl text-gray-800 leading-relaxed font-serif">
                Cada dia é uma escolha.
                <br />
                <span className="text-sky-600">E eu escolho você, sempre.</span>
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-100/90 to-blue-100/90 backdrop-blur-lg p-10 md:p-12 rounded-3xl shadow-2xl border border-blue-300/50">
              <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
                Obrigada por ser meu lar, meu amor, meu melhor amigo.
                <br />
                Por transformar os dias comuns em extraordinários.
              </p>
            </div>

            <div className="mt-16 bg-white/80 backdrop-blur-lg p-12 rounded-3xl shadow-2xl border border-rose-300/50">
              <p className="font-serif text-4xl md:text-5xl bg-gradient-to-r from-rose-500 via-sky-600 to-blue-600 bg-clip-text text-transparent animate-pulse-slow mb-6">
                Te amo, Marcos
              </p>
              <div className="flex justify-center gap-3 text-4xl md:text-5xl">
                <span className="animate-bounce-slow">💙</span>
                <span className="animate-bounce-slow" style={{ animationDelay: "0.2s" }}>
                  ✨
                </span>
                <span className="animate-bounce-slow" style={{ animationDelay: "0.4s" }}>
                  💙
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Final Love Section */}
<section className="py-32 px-4 bg-gradient-to-b from-blue-50 via-white to-sky-100 relative overflow-hidden">
  {/* Soft background lights */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-20 left-1/4 w-72 h-72 bg-sky-300/30 rounded-full blur-3xl" />
    <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl" />
  </div>

  <div className="relative z-10 max-w-4xl mx-auto text-center">
    <div className="bg-white/80 backdrop-blur-lg p-12 md:p-16 rounded-3xl shadow-2xl border border-sky-200/50">
      <p className="font-serif text-lg md:text-xl text-gray-800 leading-relaxed space-y-4">
        <span className="block text-sky-600 font-semibold text-xl md:text-2xl">
          Por fim, meu bem,
        </span>
        <br />

        É por você que eu me apaixono todos os dias.
        <br />
        É você quem eu escolho amar.
        <br /><br />

        Te dedico todas as músicas de amor, todos os clichês que existem,
        <br />
        porque tudo que é amor me lembra você.
        <br /><br />

        Espero o dia em que construiremos nossa família.
        <br />
        Eu te amo, te honro
        <br />
        e celebro, hoje e sempre, nós dois.
      </p>

      {/* YouTube Video */}
      <div className="mt-16 relative aspect-video w-full max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl border-4 border-white">
        <iframe
          src="https://www.youtube.com/embed/kuOupk-lKq0"
          title="Vídeo especial"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  </div>
</section>


    </main>
  )
}
