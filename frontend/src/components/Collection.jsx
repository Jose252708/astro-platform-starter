import React, { useState } from 'react';
import { X } from 'lucide-react';

const Collection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const collections = [
    {
      id: 1,
      title: "Túnica de Semana Santa",
      description: "Túnica ceremonial en satén negro con bordados artesanales en blanco",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/u1a8ev14_IMG_5075.jpg",
      category: "Túnicas Procesionales"
    },
    {
      id: 2,
      title: "Creación Dorada",
      description: "Prenda experimental en tonos dorados con técnicas innovadoras",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/rz3c7ohk_IMG_5073.jpg",
      category: "Colección Exclusiva"
    },
    {
      id: 3,
      title: "Bordado Exclusivo",
      description: "Detalle de bordado artesanal con firma Pedro Pascual",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/5e08xmw2_IMG_5072.jpg",
      category: "Detalles Artesanales"
    },
    {
      id: 4,
      title: "Vestido de Fiesta Burgundy",
      description: "Elegante vestido color vino con escote asimétrico y volantes dramáticos",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/7ye5ifwg_30465e7c-bb26-42b9-9afb-be62800c3aef.JPG",
      category: "Alta Costura"
    },
    {
      id: 5,
      title: "Vestido de Novia",
      description: "Elegante vestido de novia con velo largo y acabados en encaje delicado",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/eozv7kx3_traje%20boda.JPG",
      category: "Vestidos de Novia"
    },
    {
      id: 6,
      title: "Top Artístico Multicolor",
      description: "Diseño único con aplicaciones geométricas en colores vibrantes sobre base negra",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/zhjlksmk_a917d15a-3bf0-4cca-9f10-4be144045535.JPG",
      category: "Colección Exclusiva"
    },
    {
      id: 7,
      title: "Camiseta Básica",
      description: "Colección de camisetas básicas Pedro Pascual en diferentes colores esenciales",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/ohqaahok_8a9d2ec8-fe38-4b89-bb3b-82e817d528b0.JPG",
      category: "Línea Básica"
    }
  ];

  return (
    <section id="collection" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4">
            Nuestra Colección
          </h2>
          <div className="w-24 h-1 bg-[#C9A961] mx-auto mb-6"></div>
          <p className="text-lg text-[#1a1a1a]/70 max-w-2xl mx-auto">
            Cada pieza es única, creada con dedicación y precisión usando el Sistema Martí
          </p>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((item, index) => (
            <div 
              key={item.id}
              className="group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => window.location.href = `/producto/${item.id}`}
            >
              <div className="relative overflow-hidden bg-[#F5F0E5] aspect-[3/4] mb-4">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#1a1a1a]/0 group-hover:bg-[#1a1a1a]/40 transition-all duration-500 flex items-center justify-center">
                  <span className="text-[#F5F0E5] font-serif text-sm tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Ver Detalle
                  </span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-xs text-[#C9A961] font-serif tracking-widest uppercase mb-2">
                  {item.category}
                </p>
                <h3 className="text-xl font-serif text-[#1a1a1a] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#1a1a1a]/70">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Full Image */}
        {selectedImage && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1a1a]/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full bg-[#F5F0E5] p-8">
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-[#1a1a1a] hover:text-[#C9A961] transition-colors"
              >
                <X size={24} />
              </button>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedImage.image} 
                    alt={selectedImage.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-xs text-[#C9A961] font-serif tracking-widest uppercase mb-4">
                    {selectedImage.category}
                  </p>
                  <h3 className="text-3xl font-serif text-[#1a1a1a] mb-4">
                    {selectedImage.title}
                  </h3>
                  <p className="text-[#1a1a1a]/70 mb-6">
                    {selectedImage.description}
                  </p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="bg-[#1a1a1a] text-[#F5F0E5] px-8 py-3 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase w-fit"
                  >
                    Consultar Disponibilidad
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Collection;
