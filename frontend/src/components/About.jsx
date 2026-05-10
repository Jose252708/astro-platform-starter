import React from 'react';
import { Scissors, Award, Sparkles, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Scissors className="w-8 h-8" />,
      title: "Sistema Martí",
      description: "Método exclusivo de corte y confección que perfecciona cada técnica de patronaje"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Especialidades",
      description: "Lencería, Corsetería, Modistería y Sastrería con acabados excepcionales"
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Alta Costura",
      description: "Vestidos de novia y prendas exclusivas diseñadas para ocasiones especiales"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Aprendizaje Continuo",
      description: "Formación constante para ofrecer la máxima calidad y técnicas innovadoras"
    }
  ];

  return (
    <section id="about" className="py-24 bg-[#F5F0E5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left: Images */}
          <div className="grid grid-cols-1 gap-4">
            <div className="overflow-hidden">
              <img 
                src="https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/blrjlgh0_5dde1d7c-acbc-4451-b436-542134ad1af6.JPG"
                alt="Pedro Pascual"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="overflow-hidden">
              <img 
                src="https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/qou82nuh_8d8cee5f-30ff-4af1-8111-d8c82082da6d.JPG"
                alt="Pedro Pascual Presentación"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right: Sistema Martí Image & Content */}
          <div className="space-y-6">
            <div className="overflow-hidden mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/9pifhav0_IMG_5077.jpg"
                alt="Sistema Martí"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-6">
              El Atelier
            </h2>
            <div className="w-24 h-1 bg-[#C9A961] mb-6"></div>
            <p className="text-lg text-[#1a1a1a]/80 mb-6 leading-relaxed">
              En <strong>Pedro Pascual</strong>, nunca se deja de aprender. Nos formamos continuamente 
              con el <strong>Sistema Martí</strong> para perfeccionar técnicas en patronaje y ofrecer 
              prendas de la más alta calidad.
            </p>
            <p className="text-lg text-[#1a1a1a]/80 mb-6 leading-relaxed">
              Cada creación es única, diseñada y confeccionada a mano con atención meticulosa 
              al detalle. Desde vestidos de novia hasta piezas exclusivas de alta costura, 
              transformamos sueños en realidad.
            </p>
            <p className="text-lg text-[#1a1a1a]/80 mb-8 leading-relaxed">
              Nuestro compromiso es crear prendas que no solo vistan, sino que cuenten historias 
              y marquen momentos especiales en tu vida.
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#1a1a1a] text-[#F5F0E5] px-10 py-4 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase shadow-lg hover:shadow-xl hover:scale-105"
            >
              Agenda tu Consulta
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-8 bg-white hover:shadow-xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center mb-4 text-[#C9A961]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif text-[#1a1a1a] mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-[#1a1a1a]/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
