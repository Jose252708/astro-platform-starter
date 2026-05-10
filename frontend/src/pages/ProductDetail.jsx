import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Heart } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    requestType: 'consulta'
  });

  const products = [
    {
      id: '1',
      title: "Túnica de Semana Santa",
      description: "Túnica ceremonial en satén negro con bordados artesanales en blanco",
      longDescription: "Túnica ceremonial confeccionada en satén de la más alta calidad con bordados artesanales hechos a mano. Ideal para procesiones y eventos religiosos. Cada pieza es única y personalizable según tus necesidades.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/u1a8ev14_IMG_5075.jpg",
      category: "Túnicas Procesionales",
      features: ["Satén de alta calidad", "Bordados artesanales", "Confección personalizada", "Pieza única"],
      materials: "Satén negro, hilo de bordado blanco",
      care: "Limpieza en seco profesional"
    },
    {
      id: '2',
      title: "Creación Dorada",
      description: "Prenda experimental en tonos dorados con técnicas innovadoras",
      longDescription: "Diseño experimental que combina técnicas tradicionales con métodos vanguardistas. Confeccionada en telas doradas con acabados meticulosos.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/rz3c7ohk_IMG_5073.jpg",
      category: "Colección Exclusiva",
      features: ["Diseño experimental", "Técnicas innovadoras", "Acabados meticulosos", "Edición limitada"],
      materials: "Telas doradas, detalles artesanales",
      care: "Limpieza especializada"
    },
    {
      id: '3',
      title: "Bordado Exclusivo",
      description: "Detalle de bordado artesanal con firma Pedro Pascual",
      longDescription: "Trabajo de bordado artesanal que representa la firma y calidad de Pedro Pascual. Cada pieza lleva horas de trabajo manual.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/5e08xmw2_IMG_5072.jpg",
      category: "Detalles Artesanales",
      features: ["Bordado a mano", "Firma exclusiva", "Técnica tradicional", "Tiempo de elaboración: 20+ horas"],
      materials: "Tela base de alta calidad, hilos de bordado premium",
      care: "Manipulación delicada"
    },
    {
      id: '4',
      title: "Vestido de Fiesta Burgundy",
      description: "Elegante vestido color vino con escote asimétrico y volantes dramáticos",
      longDescription: "Vestido de alta costura en color burgundy con diseño asimétrico y volantes dramáticos. Perfecto para eventos especiales y galas.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/7ye5ifwg_30465e7c-bb26-42b9-9afb-be62800c3aef.JPG",
      category: "Alta Costura",
      features: ["Diseño asimétrico", "Volantes dramáticos", "Confección a medida", "Evento especial"],
      materials: "Tela burgundy premium",
      care: "Limpieza en seco"
    },
    {
      id: '5',
      title: "Vestido de Novia",
      description: "Elegante vestido de novia con velo largo y acabados en encaje delicado",
      longDescription: "Vestido de novia de ensueño con velo largo y detalles en encaje delicado. Diseñado y confeccionado completamente a medida para tu día especial.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/eozv7kx3_traje%20boda.JPG",
      category: "Vestidos de Novia",
      features: ["Velo largo incluido", "Encaje delicado", "Diseño personalizado", "Múltiples pruebas"],
      materials: "Encaje, tul, satén",
      care: "Limpieza especializada post-boda"
    },
    {
      id: '6',
      title: "Top Artístico Multicolor",
      description: "Diseño único con aplicaciones geométricas en colores vibrantes sobre base negra",
      longDescription: "Top experimental con aplicaciones geométricas de colores vibrantes. Cada pieza es una obra de arte portátil.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/zhjlksmk_a917d15a-3bf0-4cca-9f10-4be144045535.JPG",
      category: "Colección Exclusiva",
      features: ["Diseño artístico", "Aplicaciones geométricas", "Colores vibrantes", "Pieza única"],
      materials: "Base negra, aplicaciones multicolor",
      care: "Lavado a mano"
    },
    {
      id: '7',
      title: "Camiseta Básica",
      description: "Colección de camisetas básicas Pedro Pascual en diferentes colores esenciales",
      longDescription: "Línea de camisetas básicas con el sello Pedro Pascual. Disponibles en colores burgundy, azul, blanco y gris. Diseño minimalista con bordado discreto de la marca.",
      image: "https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/ohqaahok_8a9d2ec8-fe38-4b89-bb3b-82e817d528b0.JPG",
      category: "Línea Básica",
      features: ["4 colores disponibles", "Bordado de marca", "Corte moderno", "Algodón premium"],
      materials: "100% Algodón de alta calidad",
      care: "Lavado en máquina a 30°C"
    }
  ];

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
    setLoading(false);
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Por favor completa todos los campos obligatorios');
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/api/inquiries`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          productId: product.id,
          productTitle: product.title
        })
      });

      if (response.ok) {
        toast.success('¡Consulta enviada! Nos contactaremos contigo pronto.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
          requestType: 'consulta'
        });
      } else {
        toast.error('Error al enviar la consulta. Intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al enviar la consulta');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0E5]">
        <div className="text-[#1a1a1a] font-serif text-xl">Cargando...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F0E5]">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-[#1a1a1a] mb-4">Producto no encontrado</h2>
          <button 
            onClick={() => navigate('/')}
            className="bg-[#1a1a1a] text-[#F5F0E5] px-6 py-3 hover:bg-[#C9A961] transition-all duration-300"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E5] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#1a1a1a] hover:text-[#C9A961] transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span className="font-serif">Volver a la colección</span>
        </button>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-[3/4] overflow-hidden bg-white">
              <img 
                src={product.image} 
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-xs text-[#C9A961] font-serif tracking-widest uppercase mb-2">
                {product.category}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] mb-4">
                {product.title}
              </h1>
              <p className="text-lg text-[#1a1a1a]/80 mb-4">
                {product.longDescription}
              </p>
              <div className="bg-[#C9A961]/10 border-l-4 border-[#C9A961] p-4">
                <p className="text-lg font-serif text-[#1a1a1a]">
                  Pieza única bajo pedido
                </p>
                <p className="text-sm text-[#1a1a1a]/70">
                  Consultar disponibilidad y precio
                </p>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xl font-serif text-[#1a1a1a] mb-3">Características</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-[#1a1a1a]/80">
                    <span className="w-1.5 h-1.5 bg-[#C9A961] rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Materials */}
            <div>
              <h3 className="text-xl font-serif text-[#1a1a1a] mb-2">Materiales</h3>
              <p className="text-[#1a1a1a]/80">{product.materials}</p>
            </div>

            {/* Care */}
            <div>
              <h3 className="text-xl font-serif text-[#1a1a1a] mb-2">Cuidados</h3>
              <p className="text-[#1a1a1a]/80">{product.care}</p>
            </div>

            {/* Inquiry Form */}
            <div className="bg-white p-6 mt-8">
              <h3 className="text-2xl font-serif text-[#1a1a1a] mb-4">Consultar o Reservar</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-serif text-[#1a1a1a] mb-2">
                    Tipo de Solicitud
                  </label>
                  <select
                    name="requestType"
                    value={formData.requestType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none"
                  >
                    <option value="consulta">Consulta de disponibilidad</option>
                    <option value="reserva">Reserva con depósito</option>
                    <option value="medidas">Solicitar toma de medidas</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-serif text-[#1a1a1a] mb-2">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-serif text-[#1a1a1a] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-serif text-[#1a1a1a] mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-serif text-[#1a1a1a] mb-2">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-[#1a1a1a]/20 focus:border-[#C9A961] focus:outline-none resize-none"
                    placeholder="Cuéntanos más sobre lo que necesitas..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#1a1a1a] text-[#F5F0E5] px-8 py-4 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase"
                >
                  Enviar Consulta
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-[#1a1a1a]/10">
                <p className="text-sm text-[#1a1a1a]/70 mb-3">O contáctanos directamente:</p>
                <div className="flex flex-col gap-2">
                  <a href="tel:+34XXXXXXXXX" className="flex items-center gap-2 text-[#1a1a1a] hover:text-[#C9A961] transition-colors">
                    <Phone size={16} />
                    <span className="text-sm">+34 XXX XXX XXX</span>
                  </a>
                  <a href="mailto:contacto@pedropascual.com" className="flex items-center gap-2 text-[#1a1a1a] hover:text-[#C9A961] transition-colors">
                    <Mail size={16} />
                    <span className="text-sm">contacto@pedropascual.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
