"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Sparkles } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-background to-card py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* AI Badge */}
        <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Sparkles className="h-4 w-4" />
          Alimenté par l'Intelligence Artificielle
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
          Connectez les Meilleurs
          <span className="text-secondary block">Développeurs</span>
          avec les Meilleures Opportunités
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
          Notre plateforme utilise l'IA pour matcher parfaitement les talents tech avec les projets qui leur
          correspondent. Trouvez votre prochain développeur star ou votre mission de rêve.
        </p>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Rechercher des développeurs, compétences, projets..."
                className="pl-10 h-12 text-base"
              />
            </div>
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 h-12 px-8">
              Rechercher
            </Button>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
            Embaucher un Développeur
          </Button>
          <Button variant="outline" size="lg" className="px-8 bg-transparent">
            Trouver du Travail
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">50K+</div>
            <div className="text-muted-foreground">Développeurs Actifs</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">10K+</div>
            <div className="text-muted-foreground">Projets Réalisés</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">98%</div>
            <div className="text-muted-foreground">Taux de Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  )
}
