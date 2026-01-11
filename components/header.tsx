"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag, Search, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-semibold tracking-wider text-foreground">
            MAISON ÉLÉGANCE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <Link
              href="#about"
              className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              ABOUT
            </Link>
            <Link
              href="#collection"
              className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              COLLECTION
            </Link>
            <Link
              href="#values"
              className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              VALUES
            </Link>
            <Link
              href="/careers"
              className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              채용정보
            </Link>
            <Link
              href="#contact"
              className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
            >
              CONTACT
            </Link>
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-foreground">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-foreground">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-foreground relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col gap-4">
              <Link
                href="#about"
                className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                ABOUT
              </Link>
              <Link
                href="#collection"
                className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                COLLECTION
              </Link>
              <Link
                href="#values"
                className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                VALUES
              </Link>
              <Link
                href="/careers"
                className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                채용정보
              </Link>
              <Link
                href="#contact"
                className="text-sm tracking-widest text-muted-foreground hover:text-foreground transition-colors"
              >
                CONTACT
              </Link>
              <div className="flex items-center gap-4 pt-4 border-t border-border">
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Search className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <User className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="text-foreground relative">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] rounded-full flex items-center justify-center">
                    0
                  </span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
