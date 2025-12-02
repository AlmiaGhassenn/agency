"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              NEXUS
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground/80 hover:text-foreground transition">
              Services
            </a>
            <a href="#process" className="text-foreground/80 hover:text-foreground transition">
              Process
            </a>
            <a href="#portfolio" className="text-foreground/80 hover:text-foreground transition">
              Portfolio
            </a>
            <a href="#contact" className="text-foreground/80 hover:text-foreground transition">
              Contact
            </a>
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition">
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <a href="#services" className="block px-4 py-2 text-foreground/80 hover:text-foreground">
              Services
            </a>
            <a href="#process" className="block px-4 py-2 text-foreground/80 hover:text-foreground">
              Process
            </a>
            <a href="#portfolio" className="block px-4 py-2 text-foreground/80 hover:text-foreground">
              Portfolio
            </a>
            <a href="#contact" className="block px-4 py-2 text-foreground/80 hover:text-foreground">
              Contact
            </a>
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition">
              Get Started
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
