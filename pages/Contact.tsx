
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Gracias por tu mensaje. El equipo de Wayco Digital te contactará pronto.');
    setFormData({ name: '', email: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-dark-950 text-white min-h-screen pt-32 pb-20 relative overflow-hidden">
       {/* Background Decor */}
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-900/10 rounded-full blur-[100px] pointer-events-none"></div>

       <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              
              {/* Left Column: Info */}
              <div>
                  <span className="text-brand-500 font-bold uppercase tracking-widest text-xs mb-4 block animate-slide-up">Hablemos</span>
                  <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-400 mb-8 leading-[0.9] animate-slide-up" style={{animationDelay: '100ms'}}>
                      INICIA TU PRÓXIMO <br/>
                      <span className="text-gray-600">GRAN PROYECTO.</span>
                  </h1>
                  <p className="text-gray-400 text-lg mb-12 leading-relaxed animate-slide-up" style={{animationDelay: '200ms'}}>
                      Ya sea que necesites una campaña completa, cobertura de bodas o renovar tu imagen digital, estamos listos para escuchar.
                  </p>

                  <div className="space-y-8 animate-slide-up" style={{animationDelay: '300ms'}}>
                      <div className="flex items-start gap-6 group">
                          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white border border-white/10 group-hover:bg-brand-500 group-hover:border-brand-500 transition-all duration-300">
                              <Mail className="w-5 h-5" />
                          </div>
                          <div>
                              <span className="block text-xs uppercase text-gray-500 tracking-wider font-bold mb-1">Email</span>
                              <p className="text-xl font-display font-medium text-white">hola@waycodigital.cl</p>
                          </div>
                      </div>

                      <div className="flex items-start gap-6 group">
                          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white border border-white/10 group-hover:bg-brand-500 group-hover:border-brand-500 transition-all duration-300">
                              <Phone className="w-5 h-5" />
                          </div>
                          <div>
                              <span className="block text-xs uppercase text-gray-500 tracking-wider font-bold mb-1">Teléfono</span>
                              <p className="text-xl font-display font-medium text-white">+56 9 1234 5678</p>
                          </div>
                      </div>

                      <div className="flex items-start gap-6 group">
                          <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white border border-white/10 group-hover:bg-brand-500 group-hover:border-brand-500 transition-all duration-300">
                              <MapPin className="w-5 h-5" />
                          </div>
                          <div>
                              <span className="block text-xs uppercase text-gray-500 tracking-wider font-bold mb-1">Estudio</span>
                              <p className="text-xl font-display font-medium text-white">Punta Arenas, Magallanes</p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Right Column: Form */}
              <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/10 animate-slide-up" style={{animationDelay: '400ms'}}>
                  <h3 className="font-display text-2xl font-bold mb-8">Envíanos un mensaje</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                              <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Nombre</label>
                              <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none transition-all placeholder-gray-700"
                                placeholder="Tu nombre"
                              />
                          </div>
                          <div>
                              <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Email</label>
                              <input 
                                type="email" 
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none transition-all placeholder-gray-700"
                                placeholder="tu@email.com"
                              />
                          </div>
                      </div>
                      
                      <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Interés</label>
                          <select 
                             name="service"
                             value={formData.service}
                             onChange={handleChange}
                             className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none transition-all appearance-none cursor-pointer"
                          >
                              <option value="" className="bg-dark-900">Selecciona una opción</option>
                              <option value="corporate" className="bg-dark-900">Producción Corporativa</option>
                              <option value="boda" className="bg-dark-900">Cobertura de Boda</option>
                              <option value="social" className="bg-dark-900">Gestión de Redes</option>
                              <option value="otro" className="bg-dark-900">Otro Proyecto</option>
                          </select>
                      </div>

                      <div>
                          <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Cuéntanos más</label>
                          <textarea 
                             name="message"
                             value={formData.message}
                             onChange={handleChange}
                             rows={4}
                             className="w-full bg-dark-900/50 border border-white/10 rounded-xl p-4 text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 focus:outline-none transition-all placeholder-gray-700"
                             placeholder="Detalles sobre tu proyecto, fechas, ideas..."
                          ></textarea>
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-white text-dark-950 font-bold uppercase tracking-widest py-4 rounded-xl hover:bg-brand-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group"
                      >
                          <span>Enviar Solicitud</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                  </form>
              </div>
          </div>
       </div>
    </div>
  );
};

export default Contact;
