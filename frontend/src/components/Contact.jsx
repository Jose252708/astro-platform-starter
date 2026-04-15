import React, { useState } from 'react';
import { Calendar, Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    console.log('Formulario enviado:', formData);
    
    toast.success('¡Solicitud Enviada! Nos pondremos en contacto contigo pronto para confirmar tu cita.');

    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4">
            Reserva tu Cita
          </h2>
          <div className="w-24 h-1 bg-[#C9A961] mx-auto mb-6"></div>
          <p className="text-lg text-[#1a1a1a]/70 max-w-2xl mx-auto">
            Agenda una consulta personalizada para discutir tu proyecto de alta costura
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-[#F5F0E5] p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-serif text-[#1a1a1a] mb-2 tracking-wider uppercase">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-serif text-[#1a1a1a] mb-2 tracking-wider uppercase">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-serif text-[#1a1a1a] mb-2 tracking-wider uppercase">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-serif text-[#1a1a1a] mb-2 tracking-wider uppercase">
                  Servicio de Interés
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none transition-colors"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="vestido-novia">Vestido de Novia</option>
                  <option value="alta-costura">Alta Costura</option>
                  <option value="sasteria">Sastrería</option>
                  <option value="modisteria">Modistería</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div>
                <label htmlFor="date" className="block text-sm font-serif text-[#1a1a1a] mb-2 tracking-wider uppercase">
                  Fecha Preferida
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-serif text-[#1a1a1a] mb-2 tracking-wider uppercase">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-white border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none transition-colors resize-none"
                  placeholder="Cuéntanos sobre tu proyecto..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1a1a1a] text-[#F5F0E5] px-8 py-4 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Send size={18} />
                Enviar Solicitud
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif text-[#1a1a1a] mb-6">
                Información de Contacto
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-[#C9A961] mt-1">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-[#1a1a1a] mb-1">Teléfono</h4>
                    <p className="text-[#1a1a1a]/70">+34 XXX XXX XXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-[#C9A961] mt-1">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-[#1a1a1a] mb-1">Email</h4>
                    <p className="text-[#1a1a1a]/70">contacto@pedropascual.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-[#C9A961] mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-[#1a1a1a] mb-1">Ubicación</h4>
                    <p className="text-[#1a1a1a]/70">España</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-[#C9A961] mt-1">
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h4 className="font-serif text-[#1a1a1a] mb-1">Horario</h4>
                    <p className="text-[#1a1a1a]/70">Lunes - Viernes: 10:00 - 19:00</p>
                    <p className="text-[#1a1a1a]/70">Sábado: Con cita previa</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#F5F0E5] p-8 border-l-4 border-[#C9A961]">
              <p className="text-lg font-serif text-[#1a1a1a] italic mb-4">
                "En Pedro Pascual, nunca se deja de aprender. Nuevas prendas están por venir."
              </p>
              <p className="text-sm text-[#1a1a1a]/70">
                — Sistema Martí
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
