import Image from "next/image";
import { MessageCircle, Menu as MenuIcon, X } from "lucide-react";
import Link from "next/link";
import TransparentLogo from "@/components/TransparentLogo";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500/30">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo and Brand */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 flex-shrink-0">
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
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#cardapio" className="text-xs font-medium text-gray-300 hover:text-white transition-colors tracking-widest uppercase">CARDÁPIO</Link>
              <Link href="#especiais" className="text-xs font-medium text-gray-300 hover:text-white transition-colors tracking-widest uppercase">ESPECIAIS</Link>
              <Link href="#pasteis" className="text-xs font-medium text-gray-300 hover:text-white transition-colors tracking-widest uppercase">PASTÉIS</Link>
              <Link href="#bebidas" className="text-xs font-medium text-gray-300 hover:text-white transition-colors tracking-widest uppercase">BEBIDAS</Link>
              <Link href="#contato" className="text-xs font-medium text-gray-300 hover:text-white transition-colors tracking-widest uppercase">CONTATO</Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button className="text-gray-300 hover:text-white p-2">
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[80vh]">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f27d26]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <h2 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl tracking-[0.4em] uppercase mb-4">
            PIZZARIA
          </h2>
          <h1 className="text-[#f27d26] font-serif text-6xl md:text-8xl lg:text-[130px] leading-none tracking-tight mb-10 drop-shadow-lg">
            DONA ROSA
          </h1>
          
          <div className="mb-14">
            <p className="text-gray-400 font-sans text-sm md:text-base tracking-widest">
              Brejo, Maranhao — desde sempre
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link 
              href="#cardapio" 
              className="px-8 py-3.5 rounded-md border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300 text-xs font-medium tracking-widest uppercase w-full sm:w-auto"
            >
              VER CARDAPIO
            </Link>
            <Link 
              href="https://wa.me/5598999999999" 
              target="_blank"
              className="px-8 py-3.5 rounded-md border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300 text-xs font-medium tracking-widest uppercase flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" />
              FAZER PEDIDO
            </Link>
          </div>
        </div>

        {/* Decorative bottom line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#f27d26]/50 to-transparent" />
      </section>

      {/* Menu Section */}
      <section id="cardapio" className="py-24 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 flex flex-col items-center">
            <h2 className="text-white font-serif text-3xl md:text-4xl tracking-[0.2em] uppercase mb-4">
              Nosso Cardápio
            </h2>
            <div className="w-12 h-[1px] bg-[#f27d26] mb-6" />
            <p className="text-gray-400 max-w-2xl mx-auto font-sans tracking-wide">
              As melhores pizzas e pastéis da região, feitos com ingredientes selecionados e muito amor.
            </p>
          </div>

          <div className="flex flex-col gap-12 max-w-4xl mx-auto">
            {[
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p1.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p2.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p3.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p4.jpg",
              "https://v0-site-pizzaria-dona-rosa.vercel.app/p5.jpg"
            ].map((src, index) => (
              <div key={index} className="relative w-full rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-[#111]">
                <Image
                  src={src}
                  alt={`Cardápio Página ${index + 1}`}
                  width={1200}
                  height={1600}
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <TransparentLogo
                src="https://v0-site-pizzaria-dona-rosa.vercel.app/Logo.jpg"
                alt="Pizzaria Dona Rosa Logo"
                className="object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] tracking-[0.3em] text-gray-500 uppercase font-sans">PIZZARIA</span>
              <span className="text-[#f27d26] font-serif text-xl tracking-wide">Dona Rosa</span>
            </div>
          </div>
          
          <div className="text-gray-500 text-xs tracking-wider text-center md:text-right font-sans">
            <p>Brejo, Maranhão. Aberto todos os dias das 18h às 23h.</p>
            <p className="mt-2 text-gray-600">© {new Date().getFullYear()} Pizzaria Dona Rosa. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
