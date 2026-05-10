import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  // Ocultar header en páginas de producto
  const isProductPage = location.pathname.startsWith('/producto/');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  // No renderizar header en páginas de producto
  if (isProductPage) {
    return null;
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-[#F5F0E5] shadow-lg' : 'bg-[#F5F0E5]'
    }`}>
      {/* Logo Banner - Full Width */}
      <div className="w-full border-b border-[#1a1a1a]/10">
        <div className="max-w-7xl mx-auto px-6 py-6 md:py-8 flex justify-center">
          <div className="cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img 
              src="https://customer-assets.emergentagent.com/job_fashion-identity-lab-1/artifacts/vb37hpkq_LOGOTIPO.JPG" 
              alt="Pedro Pascual Logo" 
              className="h-32 md:h-40 w-auto object-contain transition-transform duration-300 hover:scale-105 drop-shadow-lg"
            />
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 mx-auto">
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('collection')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase"
            >
              Colección
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase"
            >
              Atelier
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase"
            >
              Contacto
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#1a1a1a] text-[#F5F0E5] px-6 py-2 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase"
            >
              Reservar Cita
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#1a1a1a] hover:text-[#C9A961] transition-colors mx-auto"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-6 pb-4 flex flex-col space-y-4 border-t border-[#1a1a1a]/10 pt-4">
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase text-center"
            >
              Inicio
            </button>
            <button 
              onClick={() => scrollToSection('collection')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase text-center"
            >
              Colección
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase text-center"
            >
              Atelier
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-[#1a1a1a] hover:text-[#C9A961] transition-colors duration-300 font-serif text-sm tracking-wider uppercase text-center"
            >
              Contacto
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#1a1a1a] text-[#F5F0E5] px-6 py-2 hover:bg-[#C9A961] transition-all duration-300 font-serif text-sm tracking-wider uppercase text-center"
            >
              Reservar Cita
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
