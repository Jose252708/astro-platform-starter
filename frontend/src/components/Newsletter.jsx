import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { toast } from 'sonner';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Por favor ingresa tu email');
      return;
    }

    console.log('Newsletter subscription:', email);
    
    toast.success('¡Suscripción Exitosa! Gracias por unirte a nuestra comunidad.');

    setEmail('');
  };

  return (
    <section className="py-20 bg-[#1a1a1a]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <Mail className="w-12 h-12 text-[#C9A961] mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif text-[#F5F0E5] mb-4">
            Mantente al Día
          </h2>
          <p className="text-[#F5F0E5]/70 text-lg">
            Suscríbete para recibir novedades exclusivas, nuevas colecciones y eventos especiales
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu email"
            className="flex-1 px-6 py-4 bg-white text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#C9A961]"
          />
          <button
            type="submit"
            className="bg-[#C9A961] text-[#1a1a1a] px-8 py-4 hover:bg-[#F5F0E5] transition-all duration-300 font-serif text-sm tracking-wider uppercase shadow-lg hover:shadow-xl hover:scale-105"
          >
            Suscribirse
          </button>
        </form>

        <p className="text-[#F5F0E5]/50 text-sm mt-6">
          Respetamos tu privacidad. Puedes darte de baja en cualquier momento.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
