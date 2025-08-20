"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  
  const handleNavigation = (section: string) => {
    // Si estamos en la página principal, solo hacemos scroll
    if (window.location.pathname === '/') {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Si estamos en otra página, vamos a la principal y luego hacemos scroll
      router.push(`/#${section}`);
    }
    setOpen(false);
  };
  
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-bold text-xl gradient-text group-hover:text-glow transition-all duration-300">
            Initial <span className="text-white">D</span>
          </span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="nav-link">
            Inicio
          </Link>
          <button 
            onClick={() => handleNavigation('equipos')}
            className="nav-link"
          >
            Equipos
          </button>
          <button 
            onClick={() => handleNavigation('personajes')}
            className="nav-link"
          >
            Personajes
          </button>
          <button 
            onClick={() => handleNavigation('leyendas')}
            className="nav-link"
          >
            Leyendas
          </button>
        </nav>
        
        {/* CTA Button */}
        <div className="hidden md:block">
          <button 
            onClick={() => handleNavigation('equipos')}
            className="btn-primary px-6 py-2 text-sm glow-hover hover-lift"
          >
            Explorar
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-xl hover:bg-white/10 transition-all duration-300 group"
          onClick={() => setOpen((v) => !v)} 
          aria-label="Abrir menú"
        >
          <div className="w-6 h-6 flex flex-col justify-center items-center gap-1">
            <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? 'opacity-0' : ''}`}></span>
            <span className={`w-5 h-0.5 bg-white rounded-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </div>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-4 space-y-4">
          <Link 
            href="/" 
            className="block nav-link text-lg py-3"
            onClick={() => setOpen(false)}
          >
            Inicio
          </Link>
          <button 
            onClick={() => handleNavigation('equipos')}
            className="block nav-link text-lg py-3 w-full text-left"
          >
            Equipos
          </button>
          <button 
            onClick={() => handleNavigation('personajes')}
            className="block nav-link text-lg py-3 w-full text-left"
          >
            Personajes
          </button>
          <button 
            onClick={() => handleNavigation('leyendas')}
            className="block nav-link text-lg py-3 w-full text-left"
          >
            Leyendas
          </button>
          <div className="pt-4">
            <button 
              onClick={() => handleNavigation('equipos')}
              className="btn-primary w-full text-center py-3 glow-hover hover-lift block"
            >
              Explorar Equipos
            </button>
          </div>
        </div>
      )}
    </header>
  );
}


