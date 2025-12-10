import React, { useState, useEffect } from 'react';
import { PageView, NavItem } from '../types';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

const navItems: NavItem[] = [
  { label: 'Portafolio', view: 'portfolio' },
  { label: 'Bodas', view: 'weddings' },
  { label: 'Corporativo', view: 'corporate' },
  { label: 'Estudio', view: 'about' },
];

// Custom Wayco Logo Component based on the provided image
const WaycoLogo: React.FC<{ className?: string, textClassName?: string }> = ({ className = "h-8", textClassName = "text-white" }) => (
  <div className="flex items-center gap-3 select-none">
    <svg viewBox="0 0 120 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Abstract W D shape based on image */}
      <path 
        d="M25 20 C25 20 20 40 30 60 C35 70 45 70 50 60 L60 40 L70 60 C75 70 85 70 90 60 C100 40 110 30 110 30 C110 30 100 30 90 30 C80 30 75 40 70 50 L65 40 L60 30 L55 40 L50 50 C45 40 40 30 30 30 C20 30 15 30 15 30" 
        stroke="currentColor" 
        strokeWidth="12" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="text-brand-900" 
      />
      {/* Dots */}
      <circle cx="20" cy="20" r="6" className="text-brand-900 fill-current" />
      <circle cx="50" cy="20" r="6" className="text-brand-900 fill-current" />
      
      {/* Gradient Definition for a deluxe look if supported, otherwise falling back to solid */}
      <defs>
        <linearGradient id="logoGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
    </svg>
    
    {/* Simplified Geometric Logo for reliable rendering */}
    <div className="hidden">
        {/* Backup text based representation if SVG fails visual check */}
    </div>

    <div className="flex flex-col justify-center">
      <div className={`font-display font-black leading-none tracking-tight ${textClassName}`}>
        <span className="text-xl md:text-2xl">WAYCO</span>
      </div>
      <span className={`text-[8px] md:text-[9px] font-bold tracking-[0.35em] uppercase opacity-70 ${textClassName}`}>Digital</span>
    </div>
  </div>
);

// High-fidelity Logo Replica
const WaycoLogoIcon: React.FC<{ size?: string }> = ({ size = "w-10 h-10" }) => (
    <div className={`${size} relative`}>
        <svg viewBox="0 0 100 60" className="w-full h-full drop-shadow-lg" xmlns="http://www.w3.org/2000/svg">
            {/* The W part */}
            <path d="M10 15 L25 50 L40 20 L55 50 L70 20" fill="none" stroke="#2563eb" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            {/* The D Curve */}
            <path d="M70 20 C90 20 90 50 70 50" fill="none" stroke="#1e3a8a" strokeWidth="8" strokeLinecap="round" />
            {/* The Dots */}
            <circle cx="10" cy="15" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
            <circle cx="40" cy="20" r="4" fill="white" stroke="#2563eb" strokeWidth="2" />
        </svg>
    </div>
);


const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-white font-sans selection:bg-brand-600 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled ? 'py-4' : 'py-6 md:py-8'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
            <div className={`
                flex justify-between items-center rounded-full transition-all duration-500
                ${isScrolled ? 'bg-dark-900/80 backdrop-blur-xl border border-white/10 px-4 md:px-6 py-3 shadow-2xl shadow-black/50' : 'bg-transparent px-0'}
            `}>
                {/* Logo */}
                <div 
                    onClick={() => handleNavClick('home')} 
                    className="flex items-center gap-3 cursor-pointer group z-50"
                >
                    <WaycoLogoIcon size="w-12 h-8 md:w-16 md:h-10" />
                    <div className="flex flex-col">
                        <span className="font-display font-extrabold text-lg md:text-xl leading-none tracking-tighter text-white">WAYCO</span>
                        <span className="text-[9px] md:text-[10px] tracking-[0.3em] text-brand-400 uppercase font-semibold">Digital</span>
                    </div>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1 lg:gap-2">
                    {navItems.map((item) => (
                    <button
                        key={item.view}
                        onClick={() => handleNavClick(item.view)}
                        className={`
                            px-4 lg:px-6 py-2 rounded-full text-xs lg:text-sm font-medium tracking-wide transition-all duration-300 relative overflow-hidden group
                            ${currentPage === item.view ? 'text-white' : 'text-gray-400 hover:text-white'}
                        `}
                    >
                        <span className="relative z-10">{item.label}</span>
                        {currentPage === item.view && (
                            <div className="absolute inset-0 bg-white/10 rounded-full"></div>
                        )}
                        <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full origin-center"></div>
                    </button>
                    ))}
                </nav>

                {/* CTA */}
                <div className="hidden md:flex items-center">
                    <button 
                        onClick={() => handleNavClick('contact')}
                        className={`
                            px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border
                            ${isScrolled 
                                ? 'bg-brand-600 border-brand-500 text-white hover:bg-brand-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]' 
                                : 'bg-white border-white text-dark-950 hover:bg-gray-200'}
                        `}
                    >
                        Hablemos
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button 
                    className="md:hidden z-50 p-2 text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-dark-950/95 backdrop-blur-xl flex flex-col justify-center items-center transition-all duration-500 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          {navItems.map((item, index) => (
              <button 
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`font-display text-4xl md:text-5xl font-bold mb-8 hover:text-brand-500 transition-colors transform ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                  {item.label}
              </button>
          ))}
           <button 
                onClick={() => handleNavClick('contact')}
                className="mt-8 px-8 py-4 bg-brand-600 rounded-full text-lg font-bold shadow-[0_0_30px_rgba(37,99,235,0.4)]"
            >
                Iniciar Proyecto
            </button>
      </div>

      <main className="flex-grow relative">
        {children}
      </main>

      {/* Modern Sitemap Footer */}
      <footer className="bg-dark-900 border-t border-white/5 pt-16 md:pt-24 pb-12 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row justify-between items-start mb-16 md:mb-24">
                <div className="mb-12 lg:mb-0 max-w-md">
                     <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 md:mb-8 leading-tight">Creemos lo<br/><span className="text-gray-600">imposible.</span></h2>
                     <button 
                        onClick={() => onNavigate('contact')}
                        className="group flex items-center gap-4 text-lg md:text-xl font-medium hover:text-brand-500 transition-colors"
                     >
                         <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-brand-600 group-hover:border-brand-600 group-hover:text-white transition-all">
                             <ArrowUpRight className="w-5 h-5" />
                         </span>
                         Iniciar un Proyecto
                     </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-24 w-full lg:w-auto">
                    <div>
                        <h4 className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-6">Mapa del Sitio</h4>
                        <ul className="space-y-4 font-display text-base md:text-lg">
                            <li><button onClick={() => onNavigate('home')} className="hover:text-brand-500 transition-colors text-left">Inicio</button></li>
                            <li><button onClick={() => onNavigate('weddings')} className="hover:text-brand-500 transition-colors text-left">Bodas</button></li>
                            <li><button onClick={() => onNavigate('corporate')} className="hover:text-brand-500 transition-colors text-left">Corporativo</button></li>
                            <li><button onClick={() => onNavigate('portfolio')} className="hover:text-brand-500 transition-colors text-left">Trabajos</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-6">Redes</h4>
                        <ul className="space-y-4 font-display text-base md:text-lg">
                            <li><a href="#" className="hover:text-brand-500 transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-brand-500 transition-colors">LinkedIn</a></li>
                            <li><a href="#" className="hover:text-brand-500 transition-colors">Vimeo</a></li>
                            <li><a href="#" className="hover:text-brand-500 transition-colors">Behance</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-8">
                 <div className="flex items-center gap-3 mb-4 md:mb-0 opacity-50 grayscale hover:grayscale-0 transition-all">
                     <WaycoLogoIcon size="w-10 h-6" />
                     <div className="flex flex-col">
                        <span className="font-display font-bold text-sm tracking-tight leading-none text-white">WAYCO</span>
                        <span className="text-[7px] tracking-widest uppercase text-brand-400">Digital</span>
                     </div>
                 </div>
                 <p className="text-gray-600 text-xs md:text-sm text-center md:text-right">© {new Date().getFullYear()} Punta Arenas, Chile. Todos los derechos reservados.</p>
            </div>
        </div>
        
        {/* Giant Watermark */}
        <div className="absolute -bottom-10 md:-bottom-20 left-1/2 transform -translate-x-1/2 font-display font-black text-[25vw] md:text-[20vw] text-brand-900 opacity-[0.05] pointer-events-none whitespace-nowrap select-none">
            WAYCO
        </div>
      </footer>
    </div>
  );
};

export default Layout;