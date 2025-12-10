
import React from 'react';
import { PageView } from '../types';
import { TrendingUp, Globe, Shield, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface CorporateProps {
  onNavigate: (page: PageView) => void;
}

const Corporate: React.FC<CorporateProps> = ({ onNavigate }) => {
  return (
    <div className="bg-dark-950 text-white min-h-screen pb-20">
      
      {/* High Tech Header */}
      <div className="pt-32 md:pt-40 pb-16 md:pb-20 border-b border-white/5 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black">
          <div className="container mx-auto px-4 md:px-6 text-center">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[9px] md:text-[10px] font-bold uppercase tracking-widest mb-6 md:mb-8 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                  Soluciones B2B
              </span>
              <h1 className="font-display font-black text-5xl sm:text-7xl md:text-9xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-400 mb-6 md:mb-8 animate-slide-up leading-[0.9]" style={{animationDelay: '100ms'}}>
                  ESCALA TU <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">AUTORIDAD</span>
              </h1>
              <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed mb-8 md:mb-12 px-4 animate-slide-up" style={{animationDelay: '200ms'}}>
                  En la economía digital, la percepción es realidad. Diseñamos activos visuales de alto valor que posicionan tu marca como líder indiscutible.
              </p>
              <button 
                  onClick={() => onNavigate('contact')}
                  className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest text-xs rounded hover:bg-blue-400 hover:text-white transition-all shadow-[0_0_30px_rgba(59,130,246,0.3)] animate-slide-up" style={{animationDelay: '300ms'}}
              >
                  Desplegar Estrategia
              </button>
          </div>
      </div>

      {/* ROI Dashboard Grid */}
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {/* Stat Card 1 */}
              <div className="bg-dark-900 border border-white/5 p-6 md:p-8 rounded-xl hover:border-blue-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-400 border border-blue-500/20">
                          <TrendingUp className="w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <span className="text-green-400 font-mono text-xs">+140%</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Conversión</h3>
                  <p className="text-sm text-gray-500">El contenido en video en landing pages incrementa significativamente las tasas de conversión.</p>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-dark-900 border border-white/5 p-6 md:p-8 rounded-xl hover:border-blue-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-cyan-900/20 rounded-lg flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                          <Globe className="w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <span className="text-white font-mono text-xs">Global</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Alcance</h3>
                  <p className="text-sm text-gray-500">Formatos optimizados para LinkedIn, Instagram y Web que maximizan la visibilidad.</p>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-dark-900 border border-white/5 p-6 md:p-8 rounded-xl hover:border-blue-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-6 md:mb-8">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-purple-900/20 rounded-lg flex items-center justify-center text-purple-400 border border-purple-500/20">
                          <Shield className="w-5 h-5 md:w-6 md:h-6" />
                      </div>
                      <span className="text-white font-mono text-xs">Premium</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Confianza</h3>
                  <p className="text-sm text-gray-500">El valor de producción de alta fidelidad construye confianza instantánea con clientes enterprise.</p>
              </div>
          </div>
      </div>

      {/* Services List (Industrial Style) */}
      <div className="border-t border-b border-white/5 bg-dark-900/30">
          <div className="container mx-auto px-4 md:px-6">
              {[
                  { id: '01', title: 'Documentales de Marca', desc: 'Cuenta tu historia de origen con profundidad cinematográfica.' },
                  { id: '02', title: 'Comerciales Producto', desc: 'Cinematografía con brazos robóticos para productos high-end.' },
                  { id: '03', title: 'Videos Reclutamiento', desc: 'Atrae el mejor talento mostrando tu cultura empresarial.' },
                  { id: '04', title: 'Cobertura de Eventos', desc: 'Convierte conferencias en activos de contenido evergreen.' }
              ].map((item, index) => (
                  <div key={index} className="group flex flex-col md:flex-row items-start md:items-center justify-between py-8 md:py-12 border-b border-white/5 last:border-0 hover:bg-white/5 px-4 transition-colors cursor-pointer">
                      <div className="flex items-center gap-6 md:gap-16">
                          <span className="font-mono text-blue-500 text-sm opacity-50">/{item.id}</span>
                          <h3 className="font-display text-xl md:text-4xl font-bold text-gray-300 group-hover:text-white transition-colors">{item.title}</h3>
                      </div>
                      <div className="flex items-center gap-4 md:gap-8 mt-4 md:mt-0 md:opacity-0 group-hover:opacity-100 transition-opacity pl-10 md:pl-0">
                          <span className="text-gray-500 text-sm hidden md:block">{item.desc}</span>
                          <span className="text-gray-500 text-sm md:hidden block">{item.desc}</span>
                          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 flex items-center justify-center shrink-0">
                              <ArrowUpRight className="w-4 h-4" />
                          </div>
                      </div>
                  </div>
              ))}
          </div>
      </div>

      {/* Monthly Plans (SaaS Style) */}
      <div className="py-20 md:py-24 container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold">Planes Mensuales</h2>
              <p className="text-gray-500 mt-2">Crecimiento consistente para canales digitales.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center max-w-5xl mx-auto">
              
              {/* Starter */}
              <div className="p-8 border border-white/10 rounded-2xl bg-dark-900/50">
                  <div className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-4">Startup</div>
                  <div className="text-3xl font-bold font-display text-white mb-2">$250.000<span className="text-sm font-sans font-normal text-gray-500">/mes</span></div>
                  <ul className="space-y-4 my-8 text-sm text-gray-400">
                      <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0"/> 4 Posts Gráficos</li>
                      <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0"/> 2 Reels Editados</li>
                      <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0"/> Reporte Básico</li>
                  </ul>
                  <button onClick={() => onNavigate('contact')} className="w-full py-3 border border-white/10 rounded bg-transparent hover:bg-white hover:text-black transition-colors font-bold text-xs uppercase">Seleccionar</button>
              </div>

              {/* Growth - Highlighted */}
              <div className="p-1 rounded-2xl bg-gradient-to-b from-blue-500 to-cyan-500 shadow-2xl shadow-blue-900/30 transform md:scale-105 z-10">
                  <div className="bg-black p-8 rounded-xl h-full flex flex-col">
                      <div className="text-blue-400 font-bold uppercase text-xs tracking-widest mb-4">Escalamiento</div>
                      <div className="text-4xl font-bold font-display text-white mb-2">$450.000<span className="text-sm font-sans font-normal text-gray-500">/mes</span></div>
                      <ul className="space-y-4 my-8 text-sm text-gray-200">
                          <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0"/> 8 Posts Gráficos</li>
                          <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0"/> 4 Reels + 1 Video Largo</li>
                          <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0"/> Estrategia Mensual</li>
                      </ul>
                      <button onClick={() => onNavigate('contact')} className="w-full py-4 bg-blue-600 rounded text-white font-bold text-xs uppercase hover:bg-blue-500 transition-colors">Iniciar Crecimiento</button>
                  </div>
              </div>

              {/* Enterprise */}
              <div className="p-8 border border-white/10 rounded-2xl bg-dark-900/50">
                  <div className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-4">Dominio</div>
                  <div className="text-3xl font-bold font-display text-white mb-2">$750.000<span className="text-sm font-sans font-normal text-gray-500">/mes</span></div>
                  <ul className="space-y-4 my-8 text-sm text-gray-400">
                      <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0"/> Contenido Ilimitado</li>
                      <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0"/> Soporte Prioritario</li>
                      <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0"/> Gestión Total RRSS</li>
                  </ul>
                  <button onClick={() => onNavigate('contact')} className="w-full py-3 border border-white/10 rounded bg-transparent hover:bg-white hover:text-black transition-colors font-bold text-xs uppercase">Seleccionar</button>
              </div>

          </div>
      </div>
    </div>
  );
};

export default Corporate;
