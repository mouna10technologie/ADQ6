"use client"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">DevRecruit</h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors px-3 py-2 text-sm font-medium"
              >
                Trouver des Talents
              </a>
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors px-3 py-2 text-sm font-medium"
              >
                Trouver du Travail
              </a>
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors px-3 py-2 text-sm font-medium"
              >
                À Propos
              </a>
              <a
                href="#"
                className="text-foreground hover:text-secondary transition-colors px-3 py-2 text-sm font-medium"
              >
                Contact
              </a>
            </div>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm">
              Se Connecter
            </Button>
            <Button size="sm" className="bg-secondary hover:bg-secondary/90">
              Commencer
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border">
              <a href="#" className="text-foreground hover:text-secondary block px-3 py-2 text-base font-medium">
                Trouver des Talents
              </a>
              <a href="#" className="text-foreground hover:text-secondary block px-3 py-2 text-base font-medium">
                Trouver du Travail
              </a>
              <a href="#" className="text-foreground hover:text-secondary block px-3 py-2 text-base font-medium">
                À Propos
              </a>
              <a href="#" className="text-foreground hover:text-secondary block px-3 py-2 text-base font-medium">
                Contact
              </a>
              <div className="flex flex-col space-y-2 px-3 pt-4">
                <Button variant="outline" size="sm">
                  Se Connecter
                </Button>
                <Button size="sm" className="bg-secondary hover:bg-secondary/90">
                  Commencer
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
