
import React, { useState } from 'react';
import { PortfolioItem } from '../types';
import { Play, ArrowUpRight } from 'lucide-react';
import { assets } from '../assets';

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'weddings', label: 'Bodas' },
  { id: 'corporate', label: 'Corporativo' },
  { id: 'portraits', label: 'Retratos' },
];

const portfolioItems: PortfolioItem[] = [
  { id: 1, title: 'Boda Cony & Bede', category: 'weddings', image: assets.portfolio.project1, description: 'Patagonia, Chile' },
  { id: 2, title: 'Campaña Moda Invierno', category: 'corporate', image: assets.portfolio.project2 },
  { id: 3, title: 'Sesión Pre-Boda E&J', category: 'weddings', image: assets.portfolio.project3 },
  { id: 4, title: 'Lanzamiento Tech', category: 'corporate', image: assets.portfolio.project4 },
  { id: 5, title: 'Retrato Ejecutivo CEO', category: 'portraits', image: assets.portfolio.project5 },
  { id: 6, title: 'Civil Story A&M', category: 'weddings', image: assets.portfolio.project6 },
  { id: 7, title: 'Tour Gastronómico', category: 'corporate', image: assets.portfolio.project7 },
  { id: 8, title: 'Editorial Revista Sur', category: 'portraits', image: assets.portfolio.project8 },
  { id: 9, title: 'Highlights Fiesta', category: 'weddings', image: assets.portfolio.project9 },
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <div className="bg-dark-950 min-h-screen">
       <div className="container mx-auto px-4 md:px-6 py-24">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-4xl">
                <span className="text-brand-500 uppercase tracking-widest text-xs font-bold mb-4 block animate-slide-up">Nuestro Trabajo</span>
                <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500 leading-[0.9] animate-slide-up" style={{animationDelay: '100ms'}}>
                    EXCELENCIA<br/>
                    <span className="text-gray-600">VISUAL.</span>
                </h1>
            </div>
            
            {/* Filter Pills */}
            <div className="flex flex-wrap gap-3 animate-slide-up" style={{animationDelay: '200ms'}}>
                {categories.map((cat) => (
                <button
                    key={cat.id}
                    onClick={() => setFilter(cat.id)}
                    className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
                    filter === cat.id 
                        ? 'bg-white text-dark-950 shadow-lg shadow-white/10' 
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                    }`}
                >
                    {cat.label}
                </button>
                ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up" style={{animationDelay: '300ms'}}>
            {filteredItems.map((item) => (
              <div key={item.id} className="group relative cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-dark-900 mb-4 border border-white/5">
                    <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transform scale-50 group-hover:scale-100 transition-transform duration-300">
                             <ArrowUpRight className="text-white w-6 h-6" />
                        </div>
                    </div>
                </div>
                
                <div className="flex justify-between items-start px-2">
                    <div>
                        <h3 className="text-white font-display text-xl font-bold group-hover:text-brand-400 transition-colors">{item.title}</h3>
                        <span className="text-gray-500 text-xs uppercase tracking-wider font-medium mt-1 block">
                            {categories.find(c => c.id === item.category)?.label}
                        </span>
                    </div>
                </div>
              </div>
            ))}
          </div>
       </div>
    </div>
  );
};

export default Portfolio;
