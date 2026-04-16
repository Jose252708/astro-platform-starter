import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F5F0E5] border-t border-[#1a1a1a]/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/vb37hpkq_LOGOTIPO.JPG" 
              alt="Pedro Pascual" 
              className="h-20 w-20 object-contain mb-4"
            />
            <p className="text-[#1a1a1a]/70 mb-4 max-w-md">
              Alta costura y diseño exclusivo. Creando prendas únicas con el Sistema Martí 
              para momentos especiales que merecen ser inolvidables.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="mailto:contacto@pedropascual.com" 
                className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-[#1a1a1a] text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#1a1a1a]/70 hover:text-[#C9A961] transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#1a1a1a]/70 hover:text-[#C9A961] transition-colors"
                >
                  Colección
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#1a1a1a]/70 hover:text-[#C9A961] transition-colors"
                >
                  Atelier
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#1a1a1a]/70 hover:text-[#C9A961] transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-[#1a1a1a] text-lg mb-4">Servicios</h3>
            <ul className="space-y-2 text-[#1a1a1a]/70">
              <li>Vestidos de Novia</li>
              <li>Alta Costura</li>
              <li>Sastrería</li>
              <li>Modistería</li>
              <li>Corsetería</li>
              <li>Lencería</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1a1a1a]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#1a1a1a]/70 text-sm">
            © {currentYear} Pedro Pascual. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-sm text-[#1a1a1a]/70">
            <a href="#" className="hover:text-[#C9A961] transition-colors">
              Política de Privacidad
            </a>
            <a href="#" className="hover:text-[#C9A961] transition-colors">
              Términos y Condiciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
