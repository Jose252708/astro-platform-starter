import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToCollection = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-[#F5F0E5] overflow-hidden">
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#C9A961]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#1a1a1a]/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        <div className="flex justify-center mb-12 animate-fade-in">
          <img 
            src="https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/ih93a580_p.png" 
            alt="Pedro Pascual" 
            className="h-48 w-48 object-contain drop-shadow-2xl"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-serif text-[#1a1a1a] mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Alta Costura
        </h1>
        
        <h2 className="text-2xl md:text-4xl font-serif text-[#C9A961] mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Diseño Exclusivo & Elegancia Atemporal
        </h2>

        <p className="text-lg md:text-xl text-[#1a1a1a]/80 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          Creaciones únicas que combinan técnicas tradicionales con diseño vanguardista. 
          Cada prenda es una obra de arte confeccionada con el Sistema Martí.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#1a1a1a] text-[#F5F0E5] px-10 py-4 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase shadow-xl hover:shadow-2xl hover:scale-105"
          >
            Reservar Consulta
          </button>
          <button 
            onClick={scrollToCollection}
            className="border-2 border-[#1a1a1a] text-[#1a1a1a] px-10 py-4 hover:bg-[#1a1a1a] hover:text-[#F5F0E5] transition-all duration-300 font-serif text-sm tracking-wider uppercase hover:scale-105"
          >
            Ver Colección
          </button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-[#C9A961]" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
