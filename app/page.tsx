"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { MessageCircle, Menu as MenuIcon, X, MapPin, Clock, Phone } from "lucide-react";
import Link from "next/link";
import TransparentLogo from "@/components/TransparentLogo";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#f27d26]/30">
      {/* Header */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-[#050505]/95 backdrop-blur-md border-b border-white/5 py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo and Brand */}
            <Link href="#inicio" className="flex items-center gap-4 group" onClick={closeMenu}>
              <div className="relative w-14 h-14 flex-shrink-0 transition-transform duration-500 group-hover:scale-105">
                <TransparentLogo
                  src="https://v0-site-pizzaria-dona-rosa.vercel.app/Logo.jpg"
                  alt="Pizzaria Dona Rosa Logo"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] tracking-[0.3em] text-gray-400 uppercase font-sans">PIZZARIA</span>
                <span className="text-[#f27d26] font-serif text-2xl tracking-wide">Dona Rosa</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              <Link href="#inicio" className="text-xs font-medium text-gray-400 hover:text-[#f27d26] transition-colors tracking-widest uppercase">Início</Link>
              <Link href="#cardapio" className="text-xs font-medium text-gray-400 hover:text-[#f27d26] transition-colors tracking-widest uppercase">Cardápio</Link>
              <Link href="#contato" className="text-xs font-medium text-gray-400 hover:text-[#f27d26] transition-colors tracking-widest uppercase">Contato</Link>
              <Link 
                href="https://wa.me/5598984288598" 
                target="_blank"
                className="px-5 py-2.5 rounded-full bg-[#f27d26] text-white hover:bg-[#d96b1c] transition-all duration-300 text-xs font-bold tracking-widest uppercase flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Pedir Agora
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white p-2 transition-colors"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        <div 
          className={`md:hidden fixed inset-0 top-[88px] bg-[#050505]/98 backdrop-blur-xl transition-all duration-300 ease-in-out ${
            isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col items-center justify-center h-full gap-8 pb-20">
            <Link href="#inicio" onClick={closeMenu} className="text-xl font-serif text-gray-300 hover:text-[#f27d26] transition-colors tracking-widest uppercase">Início</Link>
            <Link href="#cardapio" onClick={closeMenu} className="text-xl font-serif text-gray-300 hover:text-[#f27d26] transition-colors tracking-widest uppercase">Cardápio</Link>
            <Link href="#contato" onClick={closeMenu} className="text-xl font-serif text-gray-300 hover:text-[#f27d26] transition-colors tracking-widest uppercase">Contato</Link>
            <Link 
              href="https://wa.me/5598984288598" 
              target="_blank"
              onClick={closeMenu}
              className="mt-4 px-8 py-4 rounded-full bg-[#f27d26] text-white hover:bg-[#d96b1c] transition-all duration-300 text-sm font-bold tracking-widest uppercase flex items-center gap-3 shadow-[0_0_20px_rgba(242,125,38,0.3)]"
            >
              <MessageCircle className="w-5 h-5" />
              Fazer Pedido
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#f27d26]/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#f27d26]/30 bg-[#f27d26]/5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#f27d26] animate-pulse" />
            <span className="text-xs font-medium tracking-widest text-[#f27d26] uppercase">Aberto agora</span>
          </div>

          <h2 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl tracking-[0.3em] uppercase mb-2">
            Pizzaria
          </h2>
          <h1 className="text-[#f27d26] font-serif text-7xl md:text-9xl lg:text-[140px] leading-none tracking-tight mb-8 drop-shadow-2xl">
            Dona Rosa
          </h1>
          
          <div className="mb-12 max-w-2xl mx-auto">
            <p className="text-gray-300 font-sans text-lg md:text-xl tracking-wide font-light">
              Sabor inconfundível e a verdadeira tradição em pizza no Brejo, Maranhão.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto">
            <Link 
              href="#cardapio" 
              className="px-8 py-4 rounded-full border border-white/20 hover:border-white hover:bg-white/5 transition-all duration-300 text-xs font-bold tracking-widest uppercase w-full sm:w-auto"
            >
              Ver Cardápio
            </Link>
            <Link 
              href="https://wa.me/5598984288598" 
              target="_blank"
              className="px-8 py-4 rounded-full bg-[#f27d26] text-white hover:bg-[#d96b1c] transition-all duration-300 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-3 w-full sm:w-auto shadow-[0_0_30px_rgba(242,125,38,0.2)] hover:shadow-[0_0_40px_rgba(242,125,38,0.4)]"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir pelo WhatsApp
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest text-gray-400">Deslize</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-gray-400 to-transparent" />
        </div>
      </section>

      {/* Menu Section */}
      <section id="cardapio" className="py-24 bg-[#0a0a0a] relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 flex flex-col items-center">
            <span className="text-[#f27d26] text-sm font-bold tracking-[0.3em] uppercase mb-4">Especialidades</span>
            <h2 className="text-white font-serif text-4xl md:text-5xl tracking-[0.1em] mb-6">
              Nosso Cardápio
            </h2>
            <div className="w-16 h-[2px] bg-[#f27d26] mb-8" />
            <p className="text-gray-400 max-w-2xl mx-auto font-sans tracking-wide text-lg">
              As melhores pizzas e pastéis da região, feitos com ingredientes selecionados, massa artesanal e muito amor.
            </p>
          </div>

          <div className="flex flex-col gap-16 max-w-4xl mx-auto">
            {[
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p1.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p2.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p3.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p4.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p5.jpg"
            ].map((src, index) => (
              <div key={index} className="relative w-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 bg-[#111] group">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
                <Image
                  src={src}
                  alt={`Cardápio Página ${index + 1}`}
                  width={1200}
                  height={1600}
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-[#050505] border-t border-white/10 pt-20 pb-10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#f27d26]/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            {/* Brand */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 flex-shrink-0">
                  <TransparentLogo
                    src="https://v0-site-pizzaria-dona-rosa.vercel.app/Logo.jpg"
                    alt="Pizzaria Dona Rosa Logo"
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-[8px] tracking-[0.3em] text-gray-500 uppercase font-sans">PIZZARIA</span>
                  <span className="text-[#f27d26] font-serif text-2xl tracking-wide">Dona Rosa</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed text-center md:text-left max-w-xs">
                A verdadeira experiência em pizza. Ingredientes frescos, massa no ponto certo e o sabor que você já conhece.
              </p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center md:items-start gap-6">
              <h3 className="text-white font-serif text-xl tracking-wider mb-2">Contato</h3>
              <div className="flex items-start gap-4 text-gray-400">
                <MapPin className="w-5 h-5 text-[#f27d26] flex-shrink-0 mt-1" />
                <p className="text-sm leading-relaxed">
                  Brejo, Maranhão<br />
                  Venha nos visitar!
                </p>
              </div>
              <div className="flex items-center gap-4 text-gray-400">
                <Phone className="w-5 h-5 text-[#f27d26] flex-shrink-0" />
                <p className="text-sm">(98) 98428-8598</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex flex-col items-center md:items-start gap-6">
              <h3 className="text-white font-serif text-xl tracking-wider mb-2">Horário</h3>
              <div className="flex items-start gap-4 text-gray-400">
                <Clock className="w-5 h-5 text-[#f27d26] flex-shrink-0 mt-1" />
                <div className="text-sm leading-relaxed">
                  <p className="text-white font-medium mb-1">Todos os dias</p>
                  <p>18:00 às 23:00</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-white/10 mb-8" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-sans tracking-wider">
            <p>© {new Date().getFullYear()} Pizzaria Dona Rosa. Todos os direitos reservados.</p>
            <p>Feito com ❤️ para Brejo, MA</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
