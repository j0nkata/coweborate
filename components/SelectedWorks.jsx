"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ
// =====================================================================
const SETTINGS = {
  // 1. РАЗМЕРИ НА ЗАГЛАВИЕТО
  titleMobile: '56px',
  titleDesktop: '150px',

  // 2. РАЗСТОЯНИЕ МЕЖДУ ПРОЕКТИТЕ (SPACERS) in pixels
  projectSpacerMobile: '50px',   // 📱 За ТЕЛЕФОН
  projectSpacerDesktop: '150px',  // 💻 За КОМПЮТЪР
  
  // 3. РАЗСТОЯНИЕ НАД РАЗДЕЛИТЕЛНАТА ЛИНИЯ (САМО ЗА ТЕЛЕФОН)
  lineSpacing: 'mt-12'   
};

const PROJECTS = [
  {
    id: "01",
    name: "GAM",
    description: "GAM is a consortium of physicians creating novel metrics of healthcare quality.",
    image: "/images/DiscountCard_Back.png",
    logo: "/images/gam-logo.svg",
    liveLink: "https://gameasures.com",
    detailsLink: "/projects/gam",
    meta: {
      industry: "Healthcare",
      published: "©2024",
      deliverables: ["Web Design", "Brand Identity", "Product Design", "Brand Strategy"]
    }
  },
  {
    id: "02",
    name: "PHARSALUS",
    description: "Pharsalus Capital invests in companies and protocols that expand cryptocurrency access in emerging markets.",
    image: "/images/project-pharsalus.jpg", 
    logo: "/images/pharsalus-logo.svg",
    liveLink: "https://pharsalus.com",
    detailsLink: "/projects/pharsalus",
    meta: {
      industry: "WEB3",
      published: "©2024",
      deliverables: ["Web Design", "Investor Deck", "Brand Identity", "Framer Development"]
    }
  }
];

const ProjectItem = ({ project }) => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showCursor, setShowCursor] = useState(false);

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="flex flex-col md:mb-0 md:grid md:grid-cols-2 md:gap-16 items-stretch w-full">
      
      {/* --- СНИМКА --- */}
      <div className="w-full group relative flex flex-col h-[300px] md:h-auto mb-8 md:mb-0">
        {/* Контейнерът на снимката е rounded-sm */}
        <div 
            className="bg-[#F3F3F3] rounded-sm overflow-hidden relative flex-grow flex items-center justify-center cursor-none w-full h-full"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setShowCursor(true)}
            onMouseLeave={() => setShowCursor(false)}
        >
          <div className="relative aspect-[4/3] w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.02]">
            <Image
                src={project.image}
                alt={project.name}
                fill 
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={project.id === "01"} 
            />
          </div>

          {/* CUSTOM CURSOR (Плаващият бутон) */}
          <div 
            className="fixed z-50 pointer-events-none transition-opacity duration-200 ease-out flex items-center justify-center"
            style={{ 
                left: cursorPos.x, 
                top: cursorPos.y,
                transform: 'translate(-50%, -50%)',
                opacity: showCursor ? 1 : 0,
            }}
          >
             {/* ✨ ПРОМЯНА 1: Сменено от rounded-full на rounded-sm */}
             <div className="bg-white/30 backdrop-blur-md text-black px-6 py-3 rounded-sm font-bold text-[10px] md:text-xs tracking-widest uppercase shadow-xl border border-white/40 whitespace-nowrap">
                VIEW PROJECT
             </div>
          </div>
          
          <Link 
            href={project.detailsLink} 
            className="absolute inset-0 z-20 cursor-none" 
            aria-label="View Project" 
          />
        </div>
      </div>

      {/* --- ИНФОРМАЦИЯ --- */}
      <div className="w-full flex flex-col justify-between">
          
          {/* ГОРНА ЧАСТ */}
          <div>
              <div className="flex justify-between items-start mb-6 border-b border-black/10 pb-4">
                  <div className="flex items-center gap-3">
                      <div className="w-5 h-5 bg-black rounded-sm"></div> 
                      <h3 className="text-2xl md:text-3xl font-serif italic">{project.name}</h3>
                  </div>
                  <span className="text-xs font-bold font-mono">({project.id})</span>
              </div>

              <p className="text-sm md:text-base leading-relaxed text-gray-600 mb-8 max-w-sm">
                  {project.description}
              </p>
          </div>

          {/* ДОЛНА ЧАСТ */}
          <div>
              <div className="grid grid-cols-2 w-full border-t border-black/10 pt-4 mb-8 gap-y-2 md:gap-y-6">
                  
                  {/* РЕД 1 */}
                  <div className="flex flex-col justify-start">
                      <span className="block text-[10px] text-gray-400 mb-1 uppercase tracking-wide">Live Site</span>
                      <a href={project.liveLink} target="_blank" className="text-[11px] md:text-sm font-bold uppercase hover:text-blue-600 transition-colors text-black leading-none">
                          {project.name.toLowerCase()}.com
                      </a>
                  </div>

                  <div className="flex flex-col items-end text-right justify-start">
                      <span className="block text-[10px] text-gray-400 mb-1 uppercase tracking-wide">Industry</span>
                      <span className="text-[11px] md:text-sm font-bold uppercase text-black leading-none">{project.meta.industry}</span>
                  </div>

                  {/* РЕД 2 */}
                  <div className="flex flex-col justify-end">
                       <Link href={project.detailsLink} className="text-[11px] md:text-sm font-bold uppercase flex items-center gap-1 hover:translate-x-1 transition-transform text-black leading-none">
                          View Project
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mb-[1px]">
                              <path d="M7 17L17 7M17 7H7M17 7V17"/>
                          </svg>
                      </Link>
                  </div>

                  <div className="flex flex-col items-end text-right justify-end">
                      <span className="block text-[10px] text-gray-400 mb-1 uppercase tracking-wide">Published</span>
                      <span className="text-[11px] md:text-sm font-bold uppercase text-black leading-none">{project.meta.published}</span>
                  </div>

              </div>

              {/* Deliverables */}
              <div className="w-full">
                  <span className="block text-[10px] text-gray-400 mb-3 uppercase tracking-wide text-left">Deliverables</span>
                  <div className="flex flex-wrap gap-x-3 gap-y-2">
                      {project.meta.deliverables.map(item => (
                          // ✨ ПРОМЯНА 2: Сменено от rounded-full на rounded-sm
                          <span key={item} className="text-[10px] md:text-xs font-bold uppercase text-black border border-black/10 px-3 py-1 rounded-sm transition-colors duration-300 hover:bg-blue-600 hover:text-white hover:border-transparent cursor-default">
                              {item}
                          </span>
                      ))}
                  </div>
              </div>
          </div>

      </div>

      {/* РАЗДЕЛИТЕЛНА ЛИНИЯ (ТЕЛЕФОН) */}
      <div className={`w-full h-[1px] bg-black/10 ${SETTINGS.lineSpacing} md:hidden`}></div>

      {/* SPACER ЗА ТЕЛЕФОН */}
      <div 
        className="w-full md:hidden" 
        style={{ height: SETTINGS.projectSpacerMobile }}
      ></div>

      {/* SPACER ЗА ДЕСКТОП */}
      <div 
        className="hidden md:block w-full col-span-2" 
        style={{ height: SETTINGS.projectSpacerDesktop }}
      ></div>

    </div>
  );
};

const SelectedWorks = () => {
  return (
    <section className="w-full bg-white text-black px-6 pb-20 overflow-hidden">
      
      {/* ЗАГЛАВИЕ */}
      <div className="w-full border-t border-black/10 pt-4 mb-16 md:mb-24 flex flex-col items-center justify-center">
        <h2 className="w-full flex justify-center text-center font-bold uppercase tracking-tighter text-black leading-[0.8]">
          <span 
            className="md:hidden block whitespace-nowrap" 
            style={{ fontSize: SETTINGS.titleMobile }}
          >
            SELECTED WORKS
          </span>
          <span 
            className="hidden md:block whitespace-nowrap" 
            style={{ fontSize: SETTINGS.titleDesktop }}
          >
            SELECTED WORKS
          </span>
        </h2>
        
        <div className="hidden md:flex justify-between w-full mt-2 text-[10px] font-bold uppercase tracking-widest text-black">
            <span>GAM</span>
            <span>THESYSTEMSBOSS</span>
            <span>PHARSALUS</span>
            <span>EXPERT INSIGHTS</span>
        </div>
      </div>

      {/* СПИСЪК С ПРОЕКТИ */}
      <div className="flex flex-col space-y-0">
        {PROJECTS.map((project) => (
          <ProjectItem key={project.id} project={project} />
        ))}
      </div>

    </section>
  );
};

export default SelectedWorks;