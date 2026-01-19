import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Instagram, Facebook, Menu, X, ChevronRight, Star, Heart } from 'lucide-react';

// --- Components ---

// Button Component
const Button = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseStyle = "px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-orange-700 text-white hover:bg-orange-800 shadow-orange-900/20",
    secondary: "bg-stone-800 text-amber-50 hover:bg-stone-900 shadow-stone-900/20",
    outline: "border-2 border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-amber-50"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// Section Title Component
const SectionTitle = ({ title, subtitle, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : 'text-center md:text-left'} animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000`}>
    <span className="text-orange-700 font-bold uppercase tracking-widest text-xs mb-2 block">
      {subtitle}
    </span>
    <h2 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4">
      {title}
    </h2>
    <div className={`h-1 w-20 bg-orange-700 rounded-full ${centered ? 'mx-auto' : 'mx-auto md:mx-0'}`}></div>
  </div>
);

// Bread Modal Component
const BreadModal = ({ bread, onClose }) => {
  if (!bread) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-amber-50 rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[600px] relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 p-2 rounded-full hover:bg-white transition-colors text-stone-900"
        >
          <X size={24} />
        </button>
        
        <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
          <img 
            src={bread.image} 
            alt={bread.name} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto bg-paper-texture">
          <span className="text-orange-700 text-sm font-bold tracking-wider uppercase mb-2 block">{bread.category}</span>
          <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">{bread.name}</h3>
          <p className="text-stone-600 text-lg leading-relaxed mb-6 italic border-l-4 border-orange-700 pl-4">
            "{bread.poeticDescription}"
          </p>
          
          <div className="space-y-4 mb-8">
            <h4 className="font-bold text-stone-800 uppercase text-sm tracking-wide">Ingredientes Clave</h4>
            <ul className="grid grid-cols-2 gap-2">
              {bread.ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-center gap-2 text-stone-600">
                  <span className="w-1.5 h-1.5 bg-orange-700 rounded-full"></span>
                  {ing}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-stone-100 p-4 rounded-lg border border-stone-200">
            <h4 className="font-bold text-stone-800 text-sm mb-1 flex items-center gap-2">
              <Star size={16} className="text-orange-700" />
              Tip del Panadero
            </h4>
            <p className="text-stone-600 text-sm">{bread.pairing}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function DonChuBakery() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedBread, setSelectedBread] = useState(null);

  // Helper to open specific map links
  const openMapLink = (url) => {
    window.open(url, '_blank');
  };

  // Mock Data - Updated with reliable images
  const breads = [
    {
      id: 1,
      name: "Bolillo de Piedra",
      category: "Clásicos",
      // Updated: Crisp baguettes/rolls
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800",
      poeticDescription: "Crujiente como la corteza de la tierra, suave como una nube al amanecer. El compañero fiel de cada mesa.",
      ingredients: ["Harina de Trigo", "Agua Pura", "Sal de Mar", "Levadura Madre"],
      pairing: "Ideal para chopear con chocolate caliente o rellenar de mole."
    },
    {
      id: 2,
      name: "Concha de Vainilla",
      category: "Dulces",
      // Reliable sweet bun image
      image: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&q=80&w=800",
      poeticDescription: "Un abrazo dulce cubierto de azúcar quebrada que se deshace en el paladar, recordando las tardes de infancia.",
      ingredients: ["Vainilla Natural", "Mantequilla", "Huevo de Campo", "Azúcar Glass"],
      pairing: "Perfecta con un café de olla bien caliente por la mañana."
    },
    {
      id: 3,
      name: "Pan de Yema",
      category: "Tradición Oaxaqueña",
      // Updated: Golden Brioche style bun (closest to Pan de Yema)
      image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=80&w=800", 
      poeticDescription: "El rey de la fiesta. Dorado, aireado y aromático, cargado con el sabor de la tradición zapoteca.",
      ingredients: ["Yemas de Huevo", "Anís", "Mantequilla", "Ajonjolí"],
      pairing: "Indispensable en Día de Muertos o para celebrar la vida con un chocolate de agua."
    },
    {
      id: 4,
      name: "Oreja Caramelizada",
      category: "Hojaldre",
      // Reliable Palmier/Puff pastry image
      image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=800",
      poeticDescription: "Capas infinitas de mantequilla y azúcar que crujen sinfonías en cada mordida.",
      ingredients: ["Hojaldre Artesanal", "Azúcar Morena", "Mantequilla", "Canela"],
      pairing: "El postre ligero perfecto después de una comida copiosa."
    },
    {
      id: 5,
      name: "Hogaza Campesina",
      category: "Masa Madre",
      // Updated: New Robust Sourdough Image (Slices on wood)
      image: "https://images.unsplash.com/photo-1599819055803-717bba43890f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      poeticDescription: "Fermentación lenta de 48 horas. Un sabor ácido y profundo que cuenta la historia del tiempo.",
      ingredients: ["Centeno", "Trigo Integral", "Masa Madre Activa", "Agua"],
      pairing: "Tuestalo y acompáñalo con aceite de oliva y quesillo."
    },
    {
      id: 6,
      name: "Cocol de Anís",
      category: "Rústicos",
      // Reliable Dark bread/Rye image
      image: "https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&q=80&w=800",
      poeticDescription: "El sabor del campo. Oscuro, denso y aromático, con notas de piloncillo que calientan el alma.",
      ingredients: ["Piloncillo", "Anís Estrella", "Harina Integral", "Canela"],
      pairing: "Disfrútalo solo o con un poco de nata fresca."
    }
  ];

  // Scroll Effect Hook
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Reveal animations on scroll
      const reveals = document.querySelectorAll('.animate-on-scroll');
      reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 100; // Trigger a bit earlier on mobile
        
        if (elementTop < windowHeight - elementVisible) {
          reveal.classList.remove('opacity-0', 'translate-y-8', '-translate-x-8', 'translate-x-8');
          // Reset to default transform (none) to ensure clean positioning
          reveal.classList.add('opacity-100', '!transform-none');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="font-sans bg-amber-50 text-stone-800 overflow-x-hidden selection:bg-orange-700 selection:text-white">
      
      {/* --- Styles for Custom Effects --- */}
      <style>{`
        .bg-paper-texture {
          background-color: #fffbf0;
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23d6cbb6' fill-opacity='0.15' fill-rule='evenodd'/%3E%3C/svg%3E");
        }
        .hero-parallax {
          background-attachment: fixed;
          background-position: center;
          background-repeat: no-repeat;
          background-size: cover;
        }
        @media (max-width: 768px) {
          .hero-parallax {
            background-attachment: scroll; /* Disable parallax on mobile for performance */
          }
        }
        @keyframes float {
          0% { transform: translateY(0px); opacity: 0; }
          50% { opacity: 0.6; }
          100% { transform: translateY(-20px); opacity: 0; }
        }
        .steam-effect {
          animation: float 3s infinite ease-in-out;
        }
        /* Utility for forcefully resetting transform */
        .!transform-none {
          transform: none !important;
        }
      `}</style>

      {/* --- Navigation --- */}
      <nav className={`fixed w-full z-40 transition-all duration-500 ${isScrolled ? 'bg-amber-50/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            {/* Logo Placeholder */}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${isScrolled ? 'border-orange-700 bg-orange-700 text-white' : 'border-white text-white'}`}>
              <span className="font-serif font-bold text-xl">DC</span>
            </div>
            <span className={`font-serif font-bold text-xl tracking-wide transition-colors duration-500 ${isScrolled ? 'text-stone-900' : 'text-white'}`}>
              Don Chú
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Inicio', 'Tradición', 'Nuestros Panes', 'Ubicaciones'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className={`text-sm font-medium uppercase tracking-widest hover:text-orange-600 transition-colors ${isScrolled ? 'text-stone-700' : 'text-white/90'}`}
              >
                {item}
              </button>
            ))}
            <Button 
              variant="primary" 
              className="px-6 py-2 text-sm !bg-orange-700 hover:!bg-orange-600"
              onClick={() => window.open('https://wa.me/529531526029', '_blank')}
            >
              Contáctanos
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-stone-800" onClick={() => setMobileMenuOpen(true)}>
            <Menu className={isScrolled ? 'text-stone-900' : 'text-white'} size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-50 bg-stone-900 text-amber-50 transform transition-transform duration-500 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-end">
          <button onClick={() => setMobileMenuOpen(false)}>
            <X size={32} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-3/4 gap-8">
          <div className="w-20 h-20 rounded-full border-2 border-orange-700 flex items-center justify-center mb-4">
            <span className="font-serif font-bold text-3xl">DC</span>
          </div>
          {['Inicio', 'Tradición', 'Nuestros Panes', 'Ubicaciones'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
              className="text-2xl font-serif hover:text-orange-500 transition-colors"
            >
              {item}
            </button>
          ))}
          <Button 
            variant="primary" 
            className="mt-4"
            onClick={() => window.open('https://wa.me/529531526029', '_blank')}
          >
            Contáctanos por WhatsApp
          </Button>
        </div>
      </div>

      {/* --- Hero Section --- */}
      <header id="inicio" className="relative h-screen w-full overflow-hidden hero-parallax flex items-center justify-center" 
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1920')` }}>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <p className="text-lg md:text-xl font-medium tracking-[0.2em] mb-4 text-orange-200 animate-on-scroll opacity-0 translate-y-4">
            DESDE 1985
          </p>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 leading-tight drop-shadow-xl animate-on-scroll opacity-0 translate-y-8" style={{ transitionDelay: '0.2s' }}>
            Don Chú <br />
            <span className="text-5xl md:text-7xl italic font-light">Pan Tradicional</span>
          </h1>
          <div className="relative inline-block">
            <h2 className="text-xl md:text-2xl font-light tracking-wide mb-10 text-amber-50/90 animate-on-scroll opacity-0 translate-y-8" style={{ transitionDelay: '0.4s' }}>
              El placer de saborear la tradición
            </h2>
            {/* Subtle steam effect simulated via div */}
            <div className="absolute -top-10 left-1/2 w-20 h-20 bg-white/10 blur-2xl rounded-full steam-effect"></div>
          </div>
          
          <div className="animate-on-scroll opacity-0 translate-y-8 flex justify-center" style={{ transitionDelay: '0.6s' }}>
            <Button onClick={() => scrollToSection('nuestros-panes')}>
              Descubre Nuestro Pan
            </Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-1">
            <div className="w-1 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </header>

      {/* --- About / Tradition Section --- */}
      <section id="tradición" className="py-24 bg-paper-texture overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            {/* MODIFIED: 
                - 'text-center md:text-left': Centers text on mobile, left aligns on desktop 
                - 'items-center md:items-start': Centers flex items on mobile
                - 'translate-y-8 md:-translate-x-8': Slides UP on mobile (safe), LEFT on desktop
            */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left animate-on-scroll opacity-0 translate-y-8 md:-translate-x-8 transition-all duration-1000 md:pl-12 lg:pl-20">
              <SectionTitle 
                subtitle="Nuestra Historia" 
                title="Más que harina, amasamos recuerdos" 
                centered={false} // Now triggers the responsive logic (Center Mobile / Left Desktop)
              />
              <p className="text-lg text-stone-600 mb-6 leading-relaxed max-w-lg md:max-w-none mx-auto md:mx-0">
                En Don Chú, creemos que el pan es el lenguaje del amor. Comenzamos hace tres décadas con un pequeño horno de piedra en el corazón de Huajuapan, y aunque hemos crecido, nuestra esencia sigue intacta.
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-lg md:max-w-none mx-auto md:mx-0">
                Cada madrugada, cuando el pueblo aún duerme, nuestras manos comienzan la danza de la harina y el agua. Respetamos los tiempos de fermentación, honramos los ingredientes locales y horneamos con la paciencia que requiere la verdadera artesanía.
              </p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&q=80&w=150" alt="Firma" className="opacity-60 h-12 grayscale" />
                <div className="text-sm font-bold text-stone-900 uppercase tracking-wider text-left">
                  Familia Pastrana <br/>
                  <span className="text-orange-700 font-normal normal-case">Maestros Panaderos</span>
                </div>
              </div>
            </div>
            
            {/* MODIFIED Animation direction for image block too: Slide UP on mobile */}
            <div className="w-full md:w-1/2 relative animate-on-scroll opacity-0 translate-y-8 md:translate-x-8 transition-all duration-1000">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=600" 
                  alt="Manos amasando" 
                  className="rounded-lg shadow-xl mt-12 transform hover:scale-105 transition-transform duration-500" 
                />
                <img 
                  src="https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&q=80&w=600" 
                  alt="Panadero Don Chu" 
                  className="rounded-lg shadow-xl mb-12 transform hover:scale-105 transition-transform duration-500" 
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-orange-100 rounded-full opacity-50 z-0 blur-3xl"></div>
              <div className="absolute bottom-10 left-10 w-40 h-40 bg-stone-200 rounded-full opacity-50 z-0 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Bread Showcase (Blog Style) --- */}
      <section id="nuestros-panes" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          <SectionTitle 
            subtitle="Galería Artesanal" 
            title="Obras de Arte Comestibles" 
            centered={true} 
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {breads.map((bread) => (
              <div 
                key={bread.id} 
                className="group relative cursor-pointer overflow-hidden rounded-xl shadow-lg animate-on-scroll opacity-0 translate-y-8 transition-all duration-700"
                onClick={() => setSelectedBread(bread)}
              >
                {/* Image */}
                <div className="h-96 w-full overflow-hidden">
                  <img 
                    src={bread.image} 
                    alt={bread.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Content Card (Slides up) */}
                <div className="absolute bottom-0 left-0 right-0 bg-white p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 border-t-4 border-orange-700">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif font-bold text-stone-900">{bread.name}</h3>
                    <span className="text-xs font-bold text-orange-700 bg-orange-100 px-2 py-1 rounded-full uppercase">{bread.category}</span>
                  </div>
                  <p className="text-stone-600 text-sm line-clamp-2 italic mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    "{bread.poeticDescription}"
                  </p>
                  <div className="flex items-center text-orange-700 text-sm font-bold uppercase tracking-wider gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    Ver Detalles <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Locations Section --- */}
      <section id="ubicaciones" className="py-24 bg-stone-900 text-amber-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-on-scroll opacity-0 translate-y-8">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">El Aroma de la Tradición Cerca de Ti</h2>
            <p className="text-stone-400">Encuentra tu refugio de sabor en nuestras dos sucursales.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative">
            {/* Map Decorative Line */}
            <div className="hidden lg:block absolute left-1/2 top-10 bottom-10 w-px bg-stone-700 transform -translate-x-1/2"></div>
            <div className="hidden lg:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-stone-800 border-2 border-orange-700 rounded-full items-center justify-center z-10">
              <MapPin className="text-orange-500" />
            </div>

            {/* Location 1 - Now San Marcos (Matriz) */}
            <div className="bg-stone-800 rounded-2xl overflow-hidden hover:bg-stone-800/80 transition-colors duration-300 animate-on-scroll opacity-0 -translate-x-8">
              <div className="h-64 overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1601205741712-b261aff33a7d?auto=format&fit=crop&q=80&w=800" 
                  alt="San Marcos Store" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-orange-700 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Matriz
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-white mb-4">San Marcos Arteaga</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 text-stone-300">
                    <MapPin className="shrink-0 text-orange-500 mt-1" size={20} />
                    <p>Carr. a Huajuapan, Centro, 69270 San Marcos Arteaga, Oax.</p>
                  </div>
                  <div className="flex items-start gap-4 text-stone-300">
                    <Clock className="shrink-0 text-orange-500 mt-1" size={20} />
                    <div>
                      <p>Mar - Dom: 8:00 AM - 8:00 PM</p>
                      <p className="text-stone-500">Lunes Cerrado</p>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full border-stone-600 text-stone-300 hover:bg-stone-700 hover:border-stone-700"
                  onClick={() => openMapLink("https://maps.app.goo.gl/jqTpaPSKgcUniiW97")}
                >
                  Cómo llegar
                </Button>
              </div>
            </div>

            {/* Location 2 - Now Huajuapan (Sucursal) */}
            <div className="bg-stone-800 rounded-2xl overflow-hidden hover:bg-stone-800/80 transition-colors duration-300 animate-on-scroll opacity-0 translate-x-8">
              <div className="h-64 overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1555529733-0e670560f7e1?auto=format&fit=crop&q=80&w=800" 
                  alt="Huajuapan Store" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                 <div className="absolute top-4 right-4 bg-stone-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Sucursal
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif text-white mb-4">Huajuapan de León</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 text-stone-300">
                    <MapPin className="shrink-0 text-orange-500 mt-1" size={20} />
                    <p>Antonio de León 17, Centro, 69007 Heroica Cdad. de Huajuapan de León, Oax.</p>
                  </div>
                  <div className="flex items-start gap-4 text-stone-300">
                    <Clock className="shrink-0 text-orange-500 mt-1" size={20} />
                    <div>
                      <p>Lun - Sáb: 7:00 AM - 9:00 PM</p>
                      <p>Dom: 8:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full border-stone-600 text-stone-300 hover:bg-stone-700 hover:border-stone-700"
                  onClick={() => openMapLink("https://maps.app.goo.gl/K6R7nEWbm3PifMgu5")}
                >
                  Cómo llegar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="flex items-center gap-3 mb-8 md:mb-0">
               <div className="w-16 h-16 rounded-full border-2 border-stone-700 flex items-center justify-center text-stone-200">
                <span className="font-serif font-bold text-2xl">DC</span>
              </div>
              <div>
                <h3 className="text-2xl font-serif text-white">Don Chú</h3>
                <p className="text-sm tracking-wider uppercase text-stone-600">Pan Tradicional</p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <a href="https://www.instagram.com/donchupantradicional/" target="_blank" rel="noopener noreferrer" className="p-4 bg-stone-900 rounded-full hover:bg-orange-700 hover:text-white transition-all duration-300 transform hover:-translate-y-2 group">
                <Instagram size={24} />
              </a>
              <a href="https://www.facebook.com/profile.php?id=100063483315418&ref=_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className="p-4 bg-stone-900 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 transform hover:-translate-y-2 group">
                <Facebook size={24} />
              </a>
            </div>
          </div>
          
          <div className="border-t border-stone-900 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
            <p className="font-serif italic text-lg text-orange-700/80 mb-4 md:mb-0">"Horneamos memorias todos los días"</p>
            <div className="text-sm text-stone-600">
              &copy; {new Date().getFullYear()} Don Chú Pan Tradicional. Todos los derechos reservados.
            </div>
          </div>
        </div>
      </footer>

      {/* --- Modals --- */}
      {selectedBread && (
        <BreadModal bread={selectedBread} onClose={() => setSelectedBread(null)} />
      )}
    </div>
  );
}