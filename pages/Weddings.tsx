
import React, { useState } from 'react';
import { PageView, Package } from '../types';
import { Check, Play, Star, MapPin, Calendar, Camera, ArrowRight, Image as ImageIcon, Aperture } from 'lucide-react';
import { assets } from '../assets';

interface WeddingsProps {
  onNavigate: (page: PageView) => void;
}

// --- CONFIGURACIÓN DE GALERÍAS ---
// Las imágenes ahora se cargan desde assets.ts
interface WeddingStory {
  id: string;
  couple: string;
  location: string;
  year: string;
  category: string;
  quote: string;
  description: string;
  images: string[];
}

const stories: WeddingStory[] = [
  {
    id: 'cony-bede',
    couple: 'Cony & Bede',
    location: 'Patagonia, Chile',
    year: '2024',
    category: 'Elopement',
    quote: "El amor en el fin del mundo.",
    description: "Wayco capturó la esencia mágica de nuestro día. Desde los detalles azules en mi vestido hasta las imponentes montañas de fondo. No fue solo un video, fue revivir el día.",
    images: assets.weddings.gallery.conyBede
  },
  {
    id: 'sofia-matias',
    couple: 'Sofía & Matías',
    location: 'Viña del Mar, Chile',
    year: '2023',
    category: 'Sunset Beach',
    quote: "Atardecer eterno frente al mar.",
    description: "La luz dorada que lograron capturar durante la ceremonia fue increíble. Cada foto parece sacada de una película romántica antigua.",
    images: assets.weddings.gallery.sofiaMatias
  },
  {
    id: 'val-lucas',
    couple: 'Valentina & Lucas',
    location: 'Santiago, Chile',
    year: '2023',
    category: 'Classic Elegant',
    quote: "Elegancia urbana y sofisticación.",
    description: "Queríamos algo moderno pero atemporal en la ciudad. El equipo supo jugar con la arquitectura y las luces nocturnas de forma magistral.",
    images: assets.weddings.gallery.valLucas
  },
  {
    id: 'isa-gabriel',
    couple: 'Isabella & Gabriel',
    location: 'Torres del Paine, Chile',
    year: '2022',
    category: 'Adventure',
    quote: "Nuestra gran aventura comienza aquí.",
    description: "Caminamos horas para llegar al punto perfecto y los chicos de Wayco no dudaron un segundo. El resultado valió cada paso.",
    images: assets.weddings.gallery.isaGabriel
  }
];

const packages: Package[] = [
  {
    name: "Esencial",
    price: "$350.000",
    features: [
      "6 Horas de Cobertura",
      "1 Fotógrafo Profesional",
      "Galería Online (300+ fotos)",
      "Edición y Colorización",
      "Entrega en 10 días"
    ],
    cta: "Reservar Fecha"
  },
  {
    name: "Full Experience",
    price: "$650.000",
    isPopular: true,
    features: [
      "8 Horas de Cobertura",
      "1 Fotógrafo + 1 Videógrafo",
      "Galería Online (500+ fotos)",
      "Video Highlight Cinematic (4-5 mins)",
      "Drone 4K",
      "Sesión Pre-Boda",
      "Entrega Express"
    ],
    cta: "Asegurar Fecha"
  },
  {
    name: "Legacy Cinema",
    price: "$950.000",
    features: [
      "Cobertura Ilimitada",
      "2 Fotógrafos + 2 Videógrafos",
      "Galería Ilimitada",
      "Documental Largo (20 mins)",
      "Teaser Instagram (24h)",
      "Photobook Premium 30x30",
      "Entrega Master 4K"
    ],
    cta: "Ser Exclusivo"
  }
];

const Weddings: React.FC<WeddingsProps> = ({ onNavigate }) => {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);

  return (
    <div className="bg-black text-white selection:bg-rose-500 selection:text-white">
      
      {/* Hero Section */}
      <div className="relative h-[80vh] md:h-[90vh] w-full flex items-center justify-center overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0">
          <img 
            src={assets.weddings.heroBackground}
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow" 
            alt="Wedding Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center max-w-5xl px-6 pt-20">
            <span className="font-display font-bold text-rose-500 tracking-[0.3em] md:tracking-[0.4em] uppercase text-xs md:text-sm mb-4 block animate-slide-up">
              Wayco Digital Bodas
            </span>
            <h1 className="font-display font-black text-6xl sm:text-8xl md:text-9xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-400 mb-6 md:mb-8 animate-slide-up leading-[0.9]" style={{animationDelay: '100ms'}}>
                ETERNO
            </h1>
            <p className="font-serif italic text-xl md:text-3xl text-gray-200 mb-8 md:mb-12 animate-slide-up leading-relaxed drop-shadow-lg" style={{animationDelay: '200ms'}}>
                "Fotografía que emociona. Video que revive.<br className="hidden md:block"/>
                Creamos tu legado visual completo."
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center animate-slide-up" style={{animationDelay: '300ms'}}>
                <button 
                    onClick={() => onNavigate('contact')}
                    className="bg-white text-black px-8 py-3 md:px-10 md:py-4 rounded-full font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-rose-500 hover:text-white transition-all duration-300 shadow-lg shadow-white/10"
                >
                    Cotizar Mi Boda
                </button>
                <button 
                    className="flex items-center gap-2 text-white/80 hover:text-white text-xs md:text-sm font-bold uppercase tracking-widest px-6 py-3"
                >
                   <Play className="w-4 h-4" /> Ver Showreel
                </button>
            </div>
        </div>
      </div>

      {/* REAL STORIES SECTION - 4 GALLERIES */}
      <div className="py-20 bg-dark-900 border-y border-white/5 relative">
        <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-16">
                <span className="text-rose-500 font-bold uppercase tracking-widest text-xs mb-2 block">Portafolio</span>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">Historias Reales</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">Explora nuestras últimas coberturas de fotografía y video.</p>
            </div>

            {/* Gallery Navigation Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {stories.map((story, index) => (
                <button
                  key={story.id}
                  onClick={() => setActiveStoryIndex(index)}
                  className={`
                    px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border
                    ${activeStoryIndex === index 
                      ? 'bg-rose-500 text-white border-rose-500' 
                      : 'bg-transparent text-gray-400 border-white/10 hover:border-white/30 hover:text-white'}
                  `}
                >
                  {story.couple}
                </button>
              ))}
            </div>

            {/* Active Story Display */}
            <div className="animate-reveal">
                {stories.map((story, index) => (
                  <div key={story.id} className={`${index === activeStoryIndex ? 'block' : 'hidden'}`}>
                    
                    {/* Header Info */}
                    <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-white/5 pb-8">
                       <div>
                          <h3 className="font-display text-3xl md:text-5xl font-bold text-white mb-2">{story.couple}</h3>
                          <div className="flex items-center gap-6 text-gray-400 text-sm">
                              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-rose-500"/> {story.location}</span>
                              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-rose-500"/> {story.year}</span>
                              <span className="flex items-center gap-2 px-2 py-0.5 bg-white/5 rounded text-xs border border-white/10">{story.category}</span>
                          </div>
                       </div>
                       <div className="mt-6 md:mt-0 text-right max-w-md">
                          <p className="font-serif italic text-xl text-gray-300">"{story.quote}"</p>
                       </div>
                    </div>

                    {/* 5-Photo Grid Layout (Bento) */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[600px] mb-12">
                        {/* Main Image (Large Left) */}
                        <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                            <img 
                                src={story.images[0]} 
                                alt={`${story.couple} Main`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                  <Camera className="w-3 h-3" /> Cinema Shot
                                </span>
                            </div>
                        </div>

                        {/* Detail 1 (Top Middle) */}
                        <div className="col-span-1 relative rounded-2xl overflow-hidden group h-full">
                            <img 
                                src={story.images[1]} 
                                alt={`${story.couple} Detail 1`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Detail 2 (Top Right) */}
                        <div className="col-span-1 relative rounded-2xl overflow-hidden group h-full">
                            <img 
                                src={story.images[2]} 
                                alt={`${story.couple} Detail 2`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Detail 3 (Bottom Middle) */}
                        <div className="col-span-1 relative rounded-2xl overflow-hidden group h-full">
                            <img 
                                src={story.images[3]} 
                                alt={`${story.couple} Detail 3`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>

                        {/* Detail 4 (Bottom Right) */}
                        <div className="col-span-1 relative rounded-2xl overflow-hidden group h-full">
                            <img 
                                src={story.images[4]} 
                                alt={`${story.couple} Detail 4`} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            {/* "View More" Overlay hint */}
                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                <span className="text-xs uppercase font-bold tracking-widest flex items-center gap-2">
                                  <ImageIcon className="w-4 h-4" /> +15
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="bg-white/5 rounded-2xl p-8 border border-white/5 flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-1">
                             <p className="text-gray-300 text-lg leading-relaxed">
                                {story.description}
                            </p>
                        </div>
                        <div className="shrink-0">
                            <button onClick={() => onNavigate('contact')} className="group flex items-center gap-3 text-white font-bold uppercase tracking-widest text-xs hover:text-rose-500 transition-colors">
                                Quiero mi boda así <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                  </div>
                ))}
            </div>
        </div>
      </div>

      {/* The Difference Section */}
      <div className="py-20 md:py-32 container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div>
                  <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 md:mb-8 leading-tight">
                    Capturamos emociones, <br/>no solo eventos.
                  </h2>
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8">
                      Somos un equipo híbrido de fotógrafos y cineastas. Entendemos que una imagen estática puede detener el tiempo, mientras que el video captura el susurro y el movimiento.
                  </p>
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8">
                      No tienes que elegir entre buenas fotos o buen video. Con Wayco, obtienes ambos con una estética cinematográfica unificada.
                  </p>
                  <ul className="space-y-4">
                      {['Fotografía Editorial', 'Cine 4K con Audio Pro', 'Estilo Discreto y Documental'].map((item, i) => (
                          <li key={i} className="flex items-center gap-4 text-gray-300 text-sm md:text-base">
                              <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 shrink-0">
                                  <Check className="w-3 h-3" />
                              </span>
                              {item}
                          </li>
                      ))}
                  </ul>
              </div>
              <div className="relative px-4 md:px-0">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden relative z-10 shadow-2xl">
                      <img src={assets.weddings.emotionSection} alt="Wedding Emotion" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/20 group hover:bg-black/40 transition-colors flex items-center justify-center cursor-pointer">
                           <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30">
                               <Aperture className="w-6 h-6 md:w-8 md:h-8 text-white ml-1" />
                           </div>
                      </div>
                  </div>
                  {/* Decorative Elements */}
                  <div className="absolute -top-6 -right-6 md:-top-10 md:-right-10 w-full h-full border border-white/10 rounded-2xl z-0 hidden md:block"></div>
              </div>
          </div>
      </div>

      {/* Pricing Tier */}
      <div className="bg-dark-900 py-20 md:py-32 relative overflow-hidden">
         {/* Background Glow */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-900/10 blur-[120px] rounded-full pointer-events-none"></div>

         <div className="container mx-auto px-4 md:px-6 relative z-10">
             <div className="text-center mb-16 md:mb-20">
                 <h2 className="font-display text-3xl md:text-4xl font-bold">Inversión</h2>
                 <p className="text-gray-500 mt-4 text-sm md:text-base">Paquetes diseñados para cada tipo de celebración.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                 {packages.map((pkg, i) => (
                     <div 
                        key={i} 
                        className={`
                            relative p-8 rounded-2xl border transition-all duration-300 group
                            ${pkg.isPopular 
                                ? 'bg-white/5 border-rose-500/50 shadow-2xl shadow-rose-900/20' 
                                : 'bg-transparent border-white/10 hover:border-white/20'}
                        `}
                     >
                         {pkg.isPopular && (
                             <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-rose-500 text-white px-4 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full shadow-lg">
                                 Más Elegido
                             </div>
                         )}
                         <h3 className="font-display text-2xl font-bold mb-2 text-white">{pkg.name}</h3>
                         <div className="text-3xl font-light text-gray-300 mb-8">{pkg.price}</div>
                         
                         <div className="space-y-4 mb-10 min-h-[200px]">
                             {pkg.features.map((feat, idx) => (
                                 <div key={idx} className="flex items-start gap-3 text-sm text-gray-400">
                                     <Star className={`w-4 h-4 mt-0.5 shrink-0 ${pkg.isPopular ? 'text-rose-500' : 'text-gray-600'}`} />
                                     <span>{feat}</span>
                                 </div>
                             ))}
                         </div>

                         <button 
                            onClick={() => onNavigate('contact')}
                            className={`w-full py-4 text-xs font-bold uppercase tracking-widest rounded-lg transition-all
                                ${pkg.isPopular 
                                    ? 'bg-rose-500 text-white hover:bg-rose-600' 
                                    : 'bg-white/5 text-white hover:bg-white hover:text-black'}
                            `}
                         >
                             {pkg.cta}
                         </button>
                     </div>
                 ))}
             </div>
         </div>
      </div>

    </div>
  );
};

export default Weddings;
