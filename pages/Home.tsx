
import React from 'react';
import { PageView } from '../types';
import { Play, ArrowRight, Star, Hexagon, Layers, Zap, Globe } from 'lucide-react';
import { assets } from '../assets';

interface HomeProps {
  onNavigate: (page: PageView) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="bg-black overflow-hidden">
      
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 z-0">
          <img 
            src={assets.home.heroBackground}
            className="w-full h-full object-cover opacity-60 scale-110 animate-pulse-slow" 
            alt="Cinematic Background" 
          />
          {/* Cinema Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-500/10 via-transparent to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-7xl mx-auto flex flex-col items-center justify-center h-full pt-20">
            
            <div className="mb-6 md:mb-8 overflow-hidden">
                <div className="animate-slide-up flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
                    <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-red-500 animate-pulse"></div>
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-gray-300">Estado Producción: Activo</span>
                </div>
            </div>

            <h1 className="font-display font-black text-5xl sm:text-7xl md:text-9xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500 mb-6 md:mb-8 animate-slide-up leading-[0.9]" style={{animationDelay: '100ms'}}>
                VISIÓN<br/>INFINITA
            </h1>

            <p className="text-gray-300 text-base md:text-2xl font-light max-w-xl md:max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed animate-slide-up px-4" style={{animationDelay: '200ms'}}>
                No solo documentamos la realidad. Diseñamos legados digitales para marcas y personas que exigen <span className="text-brand-400 font-medium">inmortalidad</span>.
            </p>

            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 animate-slide-up w-full md:w-auto px-6" style={{animationDelay: '300ms'}}>
                <button 
                    onClick={() => onNavigate('contact')}
                    className="w-full md:w-auto group relative px-8 py-4 bg-white text-black rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                >
                    <span className="relative z-10 font-bold uppercase tracking-widest text-xs md:text-sm flex items-center justify-center gap-2">
                        Iniciar Proyecto <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                    </span>
                </button>
                
                <button 
                    onClick={() => onNavigate('portfolio')}
                    className="w-full md:w-auto flex items-center justify-center gap-4 group text-white hover:text-brand-400 transition-colors"
                >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-brand-400 group-hover:scale-110 transition-all backdrop-blur-sm">
                        <Play className="w-3 h-3 md:w-4 md:h-4 fill-current ml-1" />
                    </div>
                    <span className="font-bold uppercase tracking-widest text-xs md:text-sm text-left leading-tight">
                        Ver<br/>Showreel
                    </span>
                </button>
            </div>
        </div>
      </section>

      {/* SECTION 2: NEURO-PROOF / TRUST TICKER */}
      <section className="border-t border-white/5 bg-black py-8 md:py-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none"></div>
        <div className="flex gap-12 animate-float opacity-50 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
             {/* Simulating infinite scroll marquee content */}
             <div className="flex gap-12 md:gap-20 items-center justify-center w-full px-10 text-base md:text-xl font-display font-bold text-gray-500 whitespace-nowrap">
                <span>SONY CINEMA LINE</span>
                <span>•</span>
                <span>DAVINCI NEURAL ENGINE</span>
                <span>•</span>
                <span>DJI PRO ENTERPRISE</span>
                <span>•</span>
                <span>RED DIGITAL CINEMA</span>
                <span>•</span>
                <span>ARRI LIGHTING</span>
                <span>•</span>
                <span>NETFLIX APPROVED</span>
             </div>
        </div>
      </section>

      {/* SECTION 3: THE BENTO GRID (Services Reimagined) */}
      <section className="py-20 md:py-32 container mx-auto px-4 md:px-6">
         <div className="mb-12 md:mb-20 flex flex-col md:flex-row justify-between items-end gap-6 md:gap-8">
             <div className="max-w-2xl">
                 <h2 className="font-display text-4xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight">Diseñado para <br/><span className="text-gray-600">Impactar.</span></h2>
                 <p className="text-lg md:text-xl text-gray-400">Nuestro estudio opera en la intersección del arte y el algoritmo. Creamos activos visuales que convierten la atención en autoridad.</p>
             </div>
             <div className="hidden md:block">
                 <ArrowRight className="w-12 h-12 text-brand-500 -rotate-45" />
             </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:gap-6 md:h-[800px]">
             
             {/* Main Card: Corporate */}
             <div 
                onClick={() => onNavigate('corporate')}
                className="group md:col-span-2 md:row-span-2 relative rounded-3xl md:rounded-[2rem] overflow-hidden cursor-pointer border border-white/10 min-h-[400px]"
             >
                 <img src={assets.home.cardCorporate} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-50 group-hover:brightness-75" alt="Corporate" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                 <div className="absolute bottom-0 left-0 p-6 md:p-10">
                     <div className="w-10 h-10 md:w-12 md:h-12 bg-brand-600 rounded-full flex items-center justify-center mb-4 md:mb-6 text-white group-hover:scale-110 transition-transform">
                         <Globe className="w-5 h-5 md:w-6 md:h-6" />
                     </div>
                     <h3 className="font-display text-2xl md:text-4xl font-bold text-white mb-2">Autoridad Corporativa</h3>
                     <p className="text-gray-300 text-sm md:text-base max-w-md mb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                         Domina tu sector con producción comercial de alta gama. Desde spots de TV hasta documentales de marca.
                     </p>
                     <span className="text-brand-400 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                         Ver Soluciones <ArrowRight className="w-4 h-4" />
                     </span>
                 </div>
             </div>

             {/* Card: Weddings (Featuring Cony & Bede) */}
             <div 
                onClick={() => onNavigate('weddings')}
                className="group relative rounded-3xl md:rounded-[2rem] overflow-hidden cursor-pointer border border-white/10 bg-dark-900 min-h-[250px]"
             >
                 <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80">
                     <img src={assets.home.cardWedding} className="w-full h-full object-cover" alt="Weddings" />
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                 <div className="absolute bottom-0 left-0 p-6 md:p-8 z-10">
                     <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1">Bodas: Cony & Bede</h3>
                     <p className="text-xs md:text-sm text-gray-400">Historia Real • Patagonia</p>
                 </div>
                 <div className="absolute top-4 right-4 md:top-6 md:right-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 group-hover:bg-brand-500 group-hover:text-white transition-all">
                     <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform" />
                 </div>
             </div>

             {/* Card: Tech */}
             <div className="group relative rounded-3xl md:rounded-[2rem] overflow-hidden border border-white/10 bg-dark-800 p-6 md:p-8 flex flex-col justify-between hover:bg-dark-800/80 transition-colors min-h-[250px]">
                 <div>
                     <Zap className="w-8 h-8 md:w-10 md:h-10 text-yellow-400 mb-4 md:mb-6" />
                     <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">Edición Neural</h3>
                     <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                         Utilizamos IA para colorización y diseño sonoro, entregando resultados un 40% más rápido sin comprometer el look cinematográfico.
                     </p>
                 </div>
                 <div className="h-1 w-full bg-dark-700 rounded-full overflow-hidden mt-6">
                     <div className="h-full bg-yellow-400 w-3/4 animate-pulse"></div>
                 </div>
             </div>
         </div>
      </section>

      {/* SECTION 4: SOCIAL PROOF (Dark Mode) */}
      <section className="bg-dark-900 py-20 md:py-32 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full bg-brand-900/10 blur-[120px]"></div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
              <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                  <div className="flex gap-1 text-yellow-500 mb-6">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 md:w-6 md:h-6 fill-current" />)}
                  </div>
                  <h2 className="font-display text-3xl md:text-6xl font-bold mb-8 leading-tight">
                      "No solo grabaron.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">Capturaron el alma."</span>
                  </h2>
                  <div className="flex items-center gap-4">
                      <img src={assets.home.testimonialAvatar} className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-brand-500 p-1" alt="CEO" />
                      <div className="text-left">
                          <div className="font-bold text-white text-base md:text-lg">Alexander V.</div>
                          <div className="text-brand-400 text-xs font-bold tracking-widest uppercase">CEO, Terra Nova</div>
                      </div>
                  </div>
              </div>

              {/* Stats Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-white/5 py-12">
                  {[
                      { label: "Proyectos Entregados", val: "150+" },
                      { label: "Valor de Marca", val: "$2M+" },
                      { label: "Premios Ganados", val: "12" },
                      { label: "Retención Cliente", val: "98%" }
                  ].map((stat, i) => (
                      <div key={i} className="text-center">
                          <div className="font-display text-3xl md:text-5xl font-bold text-white mb-2">{stat.val}</div>
                          <div className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">{stat.label}</div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

    </div>
  );
};

export default Home;
