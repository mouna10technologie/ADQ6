"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Target, Zap, Shield, Users, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "Matching Intelligent",
    description:
      "Notre IA analyse les compétences, l'expérience et les préférences pour créer des matches parfaits entre développeurs et projets.",
  },
  {
    icon: Target,
    title: "Recommandations Précises",
    description:
      "Algorithmes avancés qui apprennent de chaque interaction pour améliorer continuellement la qualité des recommandations.",
  },
  {
    icon: Zap,
    title: "Processus Accéléré",
    description:
      "Réduisez le temps de recrutement de 70% grâce à notre pré-sélection automatisée et nos évaluations techniques.",
  },
  {
    icon: Shield,
    title: "Vérification Automatique",
    description:
      "Validation automatique des compétences techniques et vérification des références pour garantir la qualité.",
  },
  {
    icon: Users,
    title: "Collaboration Optimisée",
    description: "Outils de collaboration intégrés avec suivi de projet et communication en temps réel.",
  },
  {
    icon: TrendingUp,
    title: "Analytics Avancées",
    description: "Tableaux de bord détaillés avec insights sur les performances, tendances du marché et ROI.",
  },
]

export default function AIFeatures() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Brain className="h-4 w-4" />
            Intelligence Artificielle
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">L'IA au Service du Recrutement Tech</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Découvrez comment notre intelligence artificielle révolutionne le recrutement en créant des connexions plus
            intelligentes et plus efficaces.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="border-border hover:border-secondary transition-all duration-300 hover:shadow-lg"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Process Visualization */}
        <div className="mt-20 bg-card rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-foreground text-center mb-12">Comment Notre IA Fonctionne</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">1</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Analyse des Profils</h4>
              <p className="text-sm text-muted-foreground">
                Scan automatique des compétences, expériences et préférences
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">2</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Matching Intelligent</h4>
              <p className="text-sm text-muted-foreground">Algorithmes de correspondance basés sur la compatibilité</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">3</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Évaluation Technique</h4>
              <p className="text-sm text-muted-foreground">
                Tests automatisés et évaluation des compétences techniques
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">4</span>
              </div>
              <h4 className="font-semibold text-foreground mb-2">Connexion Parfaite</h4>
              <p className="text-sm text-muted-foreground">Mise en relation optimale entre talents et opportunités</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
