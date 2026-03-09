"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'SERVICES', href: '#services' },
    { name: 'ABOUT', href: '#about' },
    { name: 'TESTIMONIALS', href: '#testimonials' },
    { name: 'CONNECT', href: '#connect' },
  ];

  // Логика за скролване
  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      const currentScrollY = window.scrollY;

      if (isOpen) {
        setIsVisible(true);
        return;
      }

      if (currentScrollY > lastScrollY && currentScrollY > 10) { 
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY, isOpen]);

  const closeMenu = () => setIsOpen(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* =======================================================
          💻 DESKTOP NAVBAR
         ======================================================= */}
      <nav 
        className={`
          hidden md:flex fixed top-0 w-full z-50 bg-transparent 
          text-white mix-blend-difference
          items-center justify-between px-6 py-3
          transition-transform duration-300 ease-in-out
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        `}
      >
        <div className="relative group">
            {/* CWB Logo */}
            <div className="text-sm font-bold tracking-widest opacity-0 pointer-events-none uppercase">cwb</div>
            <Link href="/" className="absolute top-0 left-0 flex items-center text-sm font-bold tracking-widest transition-colors uppercase whitespace-nowrap">
                <span>c</span>
                <span className="max-w-0 opacity-0 group-hover:max-w-[1em] group-hover:opacity-100 overflow-hidden transition-all duration-500 ease-in-out">o</span>
                <span>w</span>
                <span className="max-w-0 opacity-0 group-hover:max-w-[1em] group-hover:opacity-100 overflow-hidden transition-all duration-500 ease-in-out">e</span>
                <span>b</span>
                <span className="max-w-0 opacity-0 group-hover:max-w-[4em] group-hover:opacity-100 overflow-hidden transition-all duration-500 ease-in-out">orate</span>
            </Link>
        </div>

        {/* Links */}
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className="relative group text-xs font-bold tracking-widest transition-colors uppercase"
          >
            {link.name}
            <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </Link>
        ))}
      </nav>

      {/* =======================================================
          📱 MOBILE HEADER (Лого + Бутон)
         ======================================================= */}
      <nav 
        className={`
          md:hidden fixed top-0 w-full z-50 
          bg-white/50 backdrop-blur-xl 
          text-black pointer-events-none
          flex items-center justify-between px-6 
          py-3
          transition-transform duration-300 ease-in-out
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        `}
      >
        <Link 
          href="/" 
          onClick={closeMenu}
          className="text-lg font-bold tracking-widest uppercase pointer-events-auto relative z-50"
        >
          cwb
        </Link>
        
        <button
          onClick={toggleMenu}
          className="focus:outline-none pointer-events-auto relative w-8 h-8 z-50 flex items-center justify-center"
        >
          {isOpen ? (
            // ИКОНА ЗА ХИКС (CLOSE)
            <svg className="h-6 w-6 transform transition-transform duration-300 rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // ИКОНА ЗА БУРГЕР (MENU)
            <svg className="h-6 w-6 transform transition-transform duration-300 rotate-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* =======================================================
          📱 MOBILE MENU OVERLAY
         ======================================================= */}
      <div 
        className={`
            md:hidden fixed top-0 left-0 w-full h-screen 
            bg-white/70 backdrop-blur-xl text-black 
            flex flex-col z-40
            transition-opacity duration-500 ease-in-out
            ${isOpen 
                ? 'opacity-100 pointer-events-auto' 
                : 'opacity-0 pointer-events-none'
            }
        `}
      >
        <div 
            className="flex flex-col items-start justify-start w-full h-full space-y-6"
            style={{ 
                paddingTop: '120px', 
                paddingLeft: '24px' 
            }}
        >
            {navLinks.map((link, index) => (
            <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                style={{ transitionDelay: isOpen ? `${index * 100}ms` : '0ms' }}
                className={`
                    text-lg font-bold tracking-widest hover:text-gray-500 uppercase 
                    transition-all duration-500 ease-out transform
                    ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}
                `}
            >
                {link.name}
            </Link>
            ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;