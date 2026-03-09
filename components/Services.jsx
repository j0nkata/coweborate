"use client";
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ
// =====================================================================
const SETTINGS = {
  // 1. РАЗМЕР И ПРОПОРЦИИ НА ЗАГЛАВИЕТО
  titleMobile: '56px',    
  titleDesktop: '290px', 
  titleSquashDesktop: '0.9',

  // 2. ОТСТОЯНИЕ ОТЛЯВО (САМО ЗА ДЕСКТОП)
  desktopLeftIndent: '271px', 

  // 3. РАЗСТОЯНИЕ ДО ОПИСАНИЕТО (ДЕСКТОП)
  desktopTitleWidth: '508px',

  // 4. НАСТРОЙКИ ЗА КАРТИЧКАТА ПРИ HOVER
  imageWidth: '272px',       
  imageHeight: '180px',      
  imageRightIndent: '24px',  

  // ✨ 5. МОБИЛНИ НАСТРОЙКИ
  mobileNumberSize: '14px',       // Размер на шрифта на номерата (01, 02...)
  mobileTitleIndent: '18px',      // Отстояние на заглавието от номера
  
  mobileDescriptionIndent: '51px', // Мести параграфа наляво/надясно
  mobileDescriptionWidth: '220px', // Контролира ширината на параграфа
  
  // ✨ НОВО: ВЕРТИКАЛНО РАЗСТОЯНИЕ МЕЖДУ ЗАГЛАВИЕТО И ОПИСАНИЕТО
  // Увеличи това число (пр. '20px', '30px'), за да свалиш описанието по-надолу.
  mobileTitleBottomGap: '10px',   
};

const SERVICES_DATA = [
  {
    id: "01",
    title: "Strategy",
    description: "Clear, actionable plans to align business vision with long-term goals and measurable success.",
    image: "/images/service-strategy.jpg" 
  },
  {
    id: "02",
    title: "Brand Identity",
    description: "Memorable designs that capture the essence of your brand and connect with your audience.",
    image: "/images/service-branding.jpg"
  },
  {
    id: "03",
    title: "Web Design",
    description: "Beautiful, user-friendly websites that create seamless experiences and elevate your business.",
    image: "/images/service-webdesign.jpg"
  },
  {
    id: "04",
    title: "Web Development",
    description: "Webflow/Framer sites designed to grow with your business and perform at the highest level.",
    image: "/images/service-dev.jpg"
  },
  {
    id: "05",
    title: "Web Apps",
    description: "Custom applications tailored to streamline operations and enhance user engagement.",
    image: "/images/service-apps.jpg"
  },
  {
    id: "06",
    title: "UX/UI",
    description: "User-centered designs that enhance usability, streamline interactions, and elevate experience.",
    image: "/images/service-uxui.jpg"
  },
  {
    id: "07",
    title: "Pitch Decks",
    description: "Compelling presentations that tell your story, showcase value, and captivate investors.",
    image: "/images/service-pitch.jpg"
  },
  {
    id: "08",
    title: "Illustrations",
    description: "Unique and engaging visuals that enhance storytelling, captivate audiences, and bring ideas to life.",
    image: "/images/service-illu.jpg"
  }
];

const Services = () => {
  const [activeService, setActiveService] = useState(null);
  const [imageTargetY, setImageTargetY] = useState(0);
  const rowRefs = useRef([]);

  const handleMouseEnter = (index, service) => {
    setActiveService(service);
    
    const element = rowRefs.current[index];
    if (element) {
      const rect = element.getBoundingClientRect();
      const verticalCenter = rect.top + (rect.height / 2);
      setImageTargetY(verticalCenter);
    }
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section 
        id="services"
        className="w-full relative z-10 text-black py-20 bg-transparent px-6"
    >
      {/* ========================================
        1. ЗАГЛАВНА СЕКЦИЯ
        ========================================
      */}
      <div className="w-full border-t border-black/10 pt-4 mb-16 md:mb-24 flex flex-col items-center justify-center">
        <motion.h2 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={fadeUpVariant}
            className="w-full flex justify-center text-center font-bold uppercase tracking-tighter text-black leading-[0.8] origin-bottom"
        >
          
          <span className="md:hidden block whitespace-nowrap" style={{ fontSize: SETTINGS.titleMobile }}>
            SERVICES
          </span>
          
          <span 
            className="hidden md:block whitespace-nowrap origin-bottom" 
            style={{ 
                fontSize: SETTINGS.titleDesktop,
                transform: `scaleY(${SETTINGS.titleSquashDesktop})`
            }}
          >
            SERVICES
          </span>
        </motion.h2>
        
        <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }} 
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
            }}
            className="hidden md:flex justify-between w-full mt-2 text-[10px] font-bold uppercase tracking-widest text-black"
        >
            <span>002/006</span>
            <span>Expertise</span>
            <span>©2024</span>
        </motion.div>
      </div>


      {/* ========================================
        2. СПИСЪК С УСЛУГИ
        ========================================
      */}
      <div 
        className="flex flex-col space-y-12 md:space-y-8"
        onMouseLeave={() => setActiveService(null)}
      >
        {SERVICES_DATA.map((service, index) => (
          <motion.div 
            key={service.id}
            ref={el => rowRefs.current[index] = el}
            className="group relative flex flex-col md:flex-row md:items-center w-full"
            onMouseEnter={() => handleMouseEnter(index, service)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.1, ease: "easeOut" } }
            }}
          >
            {/* ОТСТОЯНИЕ ОТЛЯВО (ДЕСКТОП) */}
            <div 
              className="hidden md:block flex-shrink-0 h-full" 
              style={{ width: SETTINGS.desktopLeftIndent }}
            ></div>

            {/* ДЕСКТОП: ЧИСЛО + ЗАГЛАВИЕ */}
            <div 
              className="hidden md:flex py-2 items-center gap-2 flex-shrink-0" 
              style={{ width: SETTINGS.desktopTitleWidth }}
            >
               <span className="text-black/40 group-hover:text-black/70 transition-colors duration-300 text-sm font-bold font-mono mt-1">({service.id})</span>
               <h3 className="text-4xl font-bold text-black/75 group-hover:text-black transition-colors duration-300 leading-none">{service.title}</h3>
            </div>

            {/* ========================================
               📱 МОБИЛНА ВЕРСИЯ
               ======================================== */}
            <div className="md:hidden w-full py-2">
               {/* Ред 1: Номер + Заглавие */}
               <div className="flex flex-row items-baseline">
                   {/* Номерът */}
                   <span 
                      className="text-black/40 font-bold font-mono flex-shrink-0"
                      style={{ fontSize: SETTINGS.mobileNumberSize }}
                   >
                      ({service.id})
                   </span>
                   
                   {/* Заглавието */}
                   <h3 
                      className="text-3xl font-bold text-black/75 transition-colors duration-300 leading-none"
                      style={{ marginLeft: SETTINGS.mobileTitleIndent }}
                   >
                      {service.title}
                   </h3>
               </div>

               {/* ✨ НОВО: ПРАЗЕН DIV ЗА ВЕРТИКАЛНО ОТСТОЯНИЕ */}
               <div style={{ height: SETTINGS.mobileTitleBottomGap }}></div>

               {/* Ред 2: Описание */}
               <p 
                  className="text-black/75 font-medium text-sm leading-relaxed"
                  // Махнахме mt-3, защото вече имаме spacer div, който контролира разстоянието
                  style={{ 
                      marginLeft: SETTINGS.mobileDescriptionIndent,
                      maxWidth: SETTINGS.mobileDescriptionWidth 
                  }}
               >
                  {service.description}
               </p>
            </div>

            {/* ========================================
               💻 ДЕСКТОП ОПИСАНИЕ 
               ======================================== */}
            <div className="hidden md:flex py-2 items-center relative z-20 md:flex-1">
               <p className="text-black/75 group-hover:text-black font-medium transition-colors duration-300 text-sm leading-relaxed max-w-sm">
                 {service.description}
               </p>
            </div>

          </motion.div>
        ))}
      </div>

      {/* ========================================
        3. FLOATING IMAGE PREVIEW
        ========================================
      */}
      <AnimatePresence>
        {activeService && imageTargetY > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
                opacity: 1, 
                scale: 1,
                y: imageTargetY - 90 
            }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            style={{ 
                position: 'fixed', 
                top: 0, 
                right: SETTINGS.imageRightIndent, 
                width: SETTINGS.imageWidth,
                height: SETTINGS.imageHeight,
                zIndex: 50, 
                pointerEvents: 'none' 
            }}
            className="hidden md:block rounded-sm overflow-hidden shadow-2xl border border-black/10 bg-white"
          >
             <div className="relative w-full h-full bg-gray-100 flex items-center justify-center">
                {activeService.image ? (
                     <Image 
                        src={activeService.image} 
                        alt={activeService.title}
                        fill
                        className="object-cover"
                     />
                ) : (
                    <span className="text-gray-400 uppercase font-bold text-xs tracking-widest">
                        Preview: {activeService.title}
                    </span>
                )}
             </div>
             
             <div className="absolute bottom-0 w-full bg-white/90 backdrop-blur text-black p-2 text-xs font-bold flex items-center gap-2 border-t border-black/5">
                <div className="w-4 h-4 rounded-full bg-orange-500 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gray-200"></div> 
                </div>
                <span>"An expert eye for design"</span>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Services;