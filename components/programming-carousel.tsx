"use client"

import { useState } from "react"

const programmingLanguages = [
  { name: "JavaScript", logo: "/javascript-logo.png", color: "#F7DF1E" },
  { name: "Python", logo: "/python-logo.png", color: "#3776AB" },
  { name: "React", logo: "/react-logo.png", color: "#61DAFB" },
  { name: "Node.js", logo: "/nodejs-logo.png", color: "#339933" },
  { name: "TypeScript", logo: "/typescript-logo.png", color: "#3178C6" },
  { name: "Vue.js", logo: "/vuejs-logo.png", color: "#4FC08D" },
  { name: "Angular", logo: "/angular-logo.png", color: "#DD0031" },
  { name: "Java", logo: "/java-logo.png", color: "#ED8B00" },
  { name: "C#", logo: "/letter-c-typography.png", color: "#239120" },
  { name: "PHP", logo: "/php-logo.png", color: "#777BB4" },
  { name: "Go", logo: "/go-programming-language-logo.png", color: "#00ADD8" },
  { name: "Rust", logo: "/rust-programming-language-logo.png", color: "#000000" },
]

export default function ProgrammingCarousel() {
  const [hoveredLang, setHoveredLang] = useState<string | null>(null)

  return (
    <section className="py-20 bg-card relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Technologies Maîtrisées par nos Développeurs
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Notre IA analyse les compétences techniques pour vous connecter avec les experts dans plus de 50 langages et
            frameworks de programmation.
          </p>
        </div>

        {/* AI Avatar in Center */}
        <div className="relative mx-auto mb-16">
          <div className="w-80 h-80 mx-auto relative">
            {/* Central AI Avatar */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-24 h-24 bg-gradient-to-br from-secondary to-secondary/70 rounded-full flex items-center justify-center float-animation">
                <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center">
                  <img src="/ai-robot-head-icon.png" alt="AI Assistant" className="w-10 h-10" />
                </div>
              </div>
            </div>

            {/* Rotating Carousel of Programming Languages */}
            <div className="carousel-rotate w-full h-full relative">
              {programmingLanguages.map((lang, index) => {
                const angle = (index * 360) / programmingLanguages.length
                const radius = 140
                const x = Math.cos((angle * Math.PI) / 180) * radius
                const y = Math.sin((angle * Math.PI) / 180) * radius

                return (
                  <div
                    key={lang.name}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
                    }}
                  >
                    <div
                      className="tech-logo w-16 h-16 bg-background rounded-full shadow-lg flex items-center justify-center cursor-pointer border-2 border-border hover:border-secondary"
                      onMouseEnter={() => setHoveredLang(lang.name)}
                      onMouseLeave={() => setHoveredLang(null)}
                    >
                      <img src={lang.logo || "/placeholder.svg"} alt={`${lang.name} logo`} className="w-8 h-8" />
                    </div>

                    {/* Tooltip */}
                    {hoveredLang === lang.name && (
                      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-foreground text-background px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap z-20">
                        {lang.name}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-foreground"></div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Technology Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {programmingLanguages.slice(0, 12).map((lang) => (
            <div
              key={lang.name}
              className="bg-background rounded-lg p-4 shadow-sm border border-border hover:shadow-md transition-all duration-300 hover:border-secondary"
            >
              <img src={lang.logo || "/placeholder.svg"} alt={`${lang.name} logo`} className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-sm font-medium text-foreground">{lang.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
