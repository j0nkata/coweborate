"use client";

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ
// =====================================================================
const SETTINGS = {
  // 1. ЗАГЛАВИЕТО (В ПИКСЕЛИ)
  titleText: "Testimonials",
  titleSizeDesktop: '180px', 
  titleSizeMobile: '44px',   // 👈 Намали го леко, ако излиза от екрана
  
  // 2. ✨ НОВО: РАЗМЕР НА ДУМИТЕ ПОД ЗАГЛАВИЕТО
  subtitleSizeDesktop: '12px',
  subtitleSizeMobile: '8px',   // 👈 Контролирай размера за телефон от тук

  // 3. РАЗМЕРИ НА КАРТИЧКИТЕ
  cardWidthDesktop: '350px', 
  cardWidthMobile: '300px',  
  
  // 4. ДЕСКТОП РАЗДЕЛИТЕЛИ
  horizontalSpacerDesktop: '260px', 
  verticalSpacerDesktop: '300px',  

  // 5. МОБИЛЕН РАЗДЕЛИТЕЛ
  mobileVerticalSpacer: '100px', 

  // 6. ВЪРТЕНЕ
  rotateLeft: '-3deg',
  rotateRight: '3deg',
};

// =====================================================================
// 📝 ДАННИ ЗА КЛИЕНТИТЕ
// =====================================================================
const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: "Will Bruhn",
    role: "Co-Founder of GAM",
    image: "/images/client1.jpg", 
    quote: "This partnership has effectively redefined GAM's identity and product. Aligning them with our core values of scientific innovation.",
    companyLogo: "GAM"
  },
  {
    id: 2,
    name: "Olivia Parkes",
    role: "CEO of TheSystemsBoss",
    image: "/images/client2.jpg",
    quote: "Charlie brought our brand to life with expert design and professionalism, helping us stand out and connect with clients.",
    companyLogo: "TheSystemsBoss"
  },
  {
    id: 3,
    name: "Craig MacAlpine",
    role: "Founder of Expert Insights",
    image: "/images/client3.jpg",
    quote: "Charlie's process was hugely beneficial in defining our brand and business goals. The subsequent designs helped us demonstrate our position.",
    companyLogo: "Expert Insights"
  },
  {
    id: 4,
    name: "Sarah Jenkins",
    role: "Marketing Director",
    image: "/images/client4.jpg",
    quote: "The visual identity created for us was nothing short of spectacular. It perfectly captured the essence of our new direction.",
    companyLogo: "TechFlow"
  },
  {
    id: 5,
    name: "James Carter",
    role: "Product Lead",
    image: "/images/client5.jpg",
    quote: "Incredible attention to detail. The new UI/UX has increased our user retention by over 40% in just two months.",
    companyLogo: "Nexus"
  },
  {
    id: 6,
    name: "Elena Rodriguez",
    role: "Startup Founder",
    image: "/images/client6.jpg",
    quote: "Working with Coweborate was a game changer. They didn't just design a website; they built a digital experience.",
    companyLogo: "Lumina"
  }
];

// Компонент за единична картичка
const TestimonialCard = ({ data, rotation }) => {
  return (
    <motion.div
      drag
      dragSnapToOrigin={true} 
      dragMomentum={false}
      dragElastic={0.1}    
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }} 
      
      whileDrag={{ scale: 1.1, cursor: "grabbing", zIndex: 100 }}
      whileHover={{ scale: 1.05, cursor: "grab", zIndex: 50 }}
      
      className="relative flex flex-col items-center cursor-grab w-[var(--card-width-mobile)] md:w-[var(--card-width-desktop)] rotate-0 md:rotate-[var(--desktop-rotate)]"
      style={{ 
        "--desktop-rotate": rotation, 
      }}
    >
      <div className="w-full bg-black p-4 pb-8 shadow-2xl relative select-none">
        
        {/* БЯЛАТА РАМКА */}
        <div className="bg-white p-4 mb-6 shadow-lg pointer-events-none transform-none md:transform md:rotate-1">
           <div 
             className="relative w-full bg-neutral-900 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500"
             style={{ aspectRatio: '4/5' }} 
           >
              {data.image ? (
                 <Image src={data.image} alt={data.name} fill className="object-cover" draggable={false} />
              ) : (
                 <div className="w-full h-full bg-neutral-800"></div> 
              )}
           </div>
           
           <div className="mt-3 text-left">
              <h4 className="text-black font-bold text-xs leading-none">{data.name}</h4>
              <p className="text-gray-500 text-[10px] leading-none mt-1">{data.role}</p>
           </div>
        </div>

        {/* ЦИТАТ */}
        <div className="text-center px-2 pointer-events-none">
            <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-3">
               ❖ {data.companyLogo}
            </div>
            <p className="text-white text-sm font-medium leading-relaxed font-serif italic">
               "{data.quote}"
            </p>
        </div>

      </div>
    </motion.div>
  );
};

const Testimonials = () => {
  return (
    <section 
      id="testimonials" 
      className="relative w-full py-24 px-6 bg-transparent text-black z-10 overflow-hidden"
      style={{
        "--card-width-mobile": SETTINGS.cardWidthMobile,
        "--card-width-desktop": SETTINGS.cardWidthDesktop,
        "--subtitle-size-mobile": SETTINGS.subtitleSizeMobile,
        "--subtitle-size-desktop": SETTINGS.subtitleSizeDesktop,
      }}
    >
      
      {/* 1. ЗАГЛАВИЕ И СУБТИТРИ */}
      <div className="w-full flex flex-col items-center mb-12 md:mb-24">
        
        {/* ✨ FIX: Центриране на заглавието.
           Added: w-full, text-center, mx-auto, break-words
        */}
        <h2 
            className="font-bold tracking-tighter uppercase leading-[0.8] w-full text-center mx-auto break-words"
            style={{ textAlign: 'center' }} 
        >
            <span 
                className="md:hidden block" 
                style={{ fontSize: SETTINGS.titleSizeMobile }}
            >
              Testimonials
            </span>
            <span 
                className="hidden md:block" 
                style={{ fontSize: SETTINGS.titleSizeDesktop }}
            >
              {SETTINGS.titleText}
            </span>
        </h2>
        
        {/* ✨ FIX: Управление на размера на субтитрите.
            Използваме променливи за точен контрол от SETTINGS.
        */}
        <div 
          className="w-full flex justify-between mt-4 font-bold tracking-widest uppercase opacity-60 text-[length:var(--subtitle-size-mobile)] md:text-[length:var(--subtitle-size-desktop)]"
        >
           <span>Don't just take my word for it</span>
           <span className="hidden md:block">Kind Words</span>
           <span>Happy Customers</span>
        </div>
      </div>

      {/* 2. ГРИД ОТ КАРТИЧКИ */}
      <div className="flex flex-col items-center w-full">
         
         {/* --- ГРУПА 1 --- */}
         <div className="flex flex-col md:flex-row items-center justify-center w-full">
            <TestimonialCard data={TESTIMONIALS_DATA[0]} rotation={SETTINGS.rotateLeft} />
            <div className="block md:hidden" style={{ height: SETTINGS.mobileVerticalSpacer }}></div>
            <div style={{ width: SETTINGS.horizontalSpacerDesktop, height: '50px' }} className="hidden md:block shrink-0"></div>
            <TestimonialCard data={TESTIMONIALS_DATA[1]} rotation={SETTINGS.rotateRight} />
         </div>

         <div className="block md:hidden" style={{ height: SETTINGS.mobileVerticalSpacer }}></div>
         <div style={{ height: SETTINGS.verticalSpacerDesktop }} className="hidden md:block w-full"></div>


         {/* --- ГРУПА 2 --- */}
         <div className="flex justify-center w-full">
            <TestimonialCard data={TESTIMONIALS_DATA[2]} rotation="0deg" />
         </div>

         <div className="block md:hidden" style={{ height: SETTINGS.mobileVerticalSpacer }}></div>
         <div style={{ height: SETTINGS.verticalSpacerDesktop }} className="hidden md:block w-full"></div>


         {/* --- ГРУПА 3 --- */}
         <div className="flex flex-col md:flex-row items-center justify-center w-full">
            <TestimonialCard data={TESTIMONIALS_DATA[3]} rotation={SETTINGS.rotateRight} />
            <div className="block md:hidden" style={{ height: SETTINGS.mobileVerticalSpacer }}></div>
            <div style={{ width: SETTINGS.horizontalSpacerDesktop, height: '50px' }} className="hidden md:block shrink-0"></div>
            <TestimonialCard data={TESTIMONIALS_DATA[4]} rotation={SETTINGS.rotateLeft} />
         </div>

         <div className="block md:hidden" style={{ height: SETTINGS.mobileVerticalSpacer }}></div>
         <div style={{ height: SETTINGS.verticalSpacerDesktop }} className="hidden md:block w-full"></div>


         {/* --- ГРУПА 4 --- */}
         <div className="flex justify-center w-full">
            <TestimonialCard data={TESTIMONIALS_DATA[5]} rotation="2deg" />
         </div>

      </div>

    </section>
  );
};

export default Testimonials;