
import React from 'react';
import { Camera, Heart, Eye, Target } from 'lucide-react';
import { assets } from '../assets';

const About: React.FC = () => {
  return (
    <div className="bg-dark-950 text-white pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Intro */}
        <div className="flex flex-col md:flex-row gap-16 items-center mb-24">
            <div className="md:w-1/2 relative">
                <div className="absolute inset-0 bg-brand-500/20 rounded-xl transform translate-x-4 translate-y-4"></div>
                <img src={assets.about.teamHero} alt="El Equipo" className="w-full rounded-xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl relative z-10" />
            </div>
            <div className="md:w-1/2">
                <span className="text-brand-500 font-bold uppercase tracking-widest text-sm mb-2 block animate-slide-up">Nosotros</span>
                <h1 className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-400 mb-6 leading-[0.9] animate-slide-up" style={{animationDelay: '100ms'}}>
                    WAYCO<br/>DIGITAL
                </h1>
                <h3 className="text-brand-300 text-xl font-medium mb-6 animate-slide-up" style={{animationDelay: '200ms'}}>Creativos, Técnicos y Estrategas.</h3>
                <p className="text-gray-300 leading-relaxed mb-6 animate-slide-up" style={{animationDelay: '300ms'}}>
                    Fundado en Punta Arenas, Wayco Digital (ex Élite Studio) evolucionó para convertirse en una agencia integral de producción audiovisual. Creemos que cada marca y cada persona tiene una historia que merece ser contada con calidad cinematográfica.
                </p>
                <p className="text-gray-300 leading-relaxed mb-8 animate-slide-up" style={{animationDelay: '300ms'}}>
                    Combinamos la narrativa visual con tecnología de vanguardia y edición avanzada para entregar resultados que no solo se ven bien, sino que generan impacto.
                </p>
                <div className="grid grid-cols-2 gap-8 animate-slide-up" style={{animationDelay: '400ms'}}>
                    <div className="bg-dark-900 p-4 rounded-lg border border-white/5">
                        <span className="block text-3xl font-display text-brand-500 font-bold">5+</span>
                        <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">Años Creando</span>
                    </div>
                    <div className="bg-dark-900 p-4 rounded-lg border border-white/5">
                        <span className="block text-3xl font-display text-brand-500 font-bold">150+</span>
                        <span className="text-xs uppercase tracking-wider text-gray-500 font-bold">Proyectos Épicos</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-24">
            {[
                { icon: Eye, title: "Visión", text: "Vemos lo que otros ignoran. La luz, el gesto, la oportunidad." },
                { icon: Heart, title: "Pasión", text: "Amamos el proceso creativo tanto como el resultado." },
                { icon: Camera, title: "Tecnología", text: "Equipos 4K y Drones para una calidad sin compromisos." },
                { icon: Target, title: "Resultados", text: "Diseñamos contenido que cumple objetivos reales." }
            ].map((v, i) => (
                <div key={i} className="text-center p-6 bg-dark-900 rounded-xl border border-white/5 hover:border-brand-500/30 transition-colors">
                    <div className="w-12 h-12 bg-dark-950 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-500 border border-brand-500/20 shadow-lg shadow-brand-500/10">
                        <v.icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-lg font-bold mb-2 text-white">{v.title}</h4>
                    <p className="text-gray-400 text-xs">{v.text}</p>
                </div>
            ))}
        </div>

        {/* Equipment Strip */}
        <div className="border-t border-b border-white/5 py-16 text-center bg-dark-900/50">
            <h4 className="text-brand-500 uppercase tracking-[0.3em] text-xs mb-8 font-bold">Powered By</h4>
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                <span className="font-display font-bold text-xl text-white">SONY CINEMA</span>
                <span className="font-display font-bold text-xl text-white">DJI PRO</span>
                <span className="font-display font-bold text-xl text-white">DAVINCI RESOLVE</span>
                <span className="font-display font-bold text-xl text-white">ADOBE CLOUD</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;
