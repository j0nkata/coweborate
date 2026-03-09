"use client";

import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ
// =====================================================================
const SETTINGS = {
  titleText: "About Coweborate",
  titleSizeDesktop: '130px', 
  titleSizeMobile: '42px',   
  titleTopPaddingDesktop: '40px', 
  titleTopPaddingMobile: '20px', 
  titleSeparatorHeight: '0px', 

  scrollContainerHeightDesktop: '400vh', 
  mobileScrollHeight: 'auto', 

  // Блокове (Десктоп)
  block1_Left: '297px', block1_Top: '25%', block1_Width: '450px',
  block2_Left: '892px', block2_Top: '45%', block2_Width: '400px',
  block3_Left: '22px',  block3_Top: '65%', block3_Width: '450px',
  block4_Left: '594px', block4_Top: '85%', block4_Width: '400px',

  // ✨ МОБИЛНИ ОТСТОЯНИЯ
  mobileGap_TitleToContent: '450px', 
  mobileSpacer_1_2: '150px',    
  mobileSpacer_2_3: '150px',    
  mobileSpacer_3_4: '150px',
  mobileSpacer_Bottom: '100px',    
};

const AboutParallax = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 100 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section 
      ref={containerRef} 
      id="about" 
      className="relative w-full"
      style={{ 
        '--desktop-height': SETTINGS.scrollContainerHeightDesktop,
        '--mobile-padding': SETTINGS.titleTopPaddingMobile,
        '--mobile-content-gap': SETTINGS.mobileGap_TitleToContent
      }}
    >
      <style jsx>{`
        #about { height: auto; }
        .title-spacer { height: var(--mobile-padding); }
        .mobile-content-fix {
            margin-top: -100vh;
            padding-top: var(--mobile-content-gap);
        }
        @media (min-width: 768px) {
          #about { height: ${SETTINGS.scrollContainerHeightDesktop} !important; }
          .title-spacer { height: ${SETTINGS.titleTopPaddingDesktop} !important; }
          .mobile-content-fix {
             margin-top: 0 !important;
             padding-top: 0 !important;
          }
        }
      `}</style>

      {/* ========================================================= 
          0. BACKGROUND LAYER (БЯЛ ФОН) - НАЙ-ОТЗАД (z-0)
          Това е критично за mix-blend-difference. 
          Трябва да е плътно бяло, за да може белият текст да стане черен върху него.
          ========================================================= 
      */}
      <div className="absolute top-0 left-0 w-full h-full bg-white z-0 pointer-events-none"></div>

      {/* ========================================================= 
          1. STICKY ЗАГЛАВИЕ (ЧЕРНО) - СРЕДЕН СЛОЙ (z-10)
          ========================================================= 
      */}
      <div 
        className="sticky top-0 left-0 w-full h-screen flex flex-col items-center overflow-hidden px-6 pointer-events-none text-black z-10"
        style={{ transform: 'translate3d(0,0,0)' }}
      >
        <div className="title-spacer w-full shrink-0"></div>

        <h1 className="font-bold tracking-tighter leading-none text-center w-full uppercase">
            <span 
                className="md:hidden block" 
                style={{ fontSize: SETTINGS.titleSizeMobile }}
            >
              About <br /> Coweborate
            </span>
            <span 
                className="hidden md:block" 
                style={{ fontSize: SETTINGS.titleSizeDesktop }}
            >
              {SETTINGS.titleText}
            </span>
        </h1>

        <div style={{ height: SETTINGS.titleSeparatorHeight }} className="w-full"></div>

        <div className="w-full flex justify-between items-start text-[10px] md:text-xs font-bold tracking-widest uppercase opacity-50">
            <span>Strategy</span>
            <span className="hidden md:block">Design</span>
            <span className="hidden md:block">Development</span>
            <span>Growth</span>
            <span>Worldwide</span>
        </div>
      </div>


      {/* ========================================================= 
          2. CONTENT (ТЕКСТОВЕ) - НАЙ-ОТПРЕД (z-20)
          Тук ползваме mix-blend-difference.
          ========================================================= 
      */}
      <div 
        className="mobile-content-fix w-full relative z-20 flex flex-col pointer-events-auto md:block md:absolute md:top-0 md:left-0 md:h-full"
      >

        {/* --- BLOCK 1 --- */}
        <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUpVariant}
            style={{ 
                "--d-top": SETTINGS.block1_Top, 
                "--d-left": SETTINGS.block1_Left, 
                "--d-width": SETTINGS.block1_Width 
            }}
            // ✨ ЕФЕКТЪТ: text-white + mix-blend-difference
            // 1. Върху БЕЛИЯ фон (Layer 0) -> става ЧЕРЕН.
            // 2. Върху ЧЕРНОТО заглавие (Layer 1) -> става БЯЛ.
            className="w-full px-6 md:px-0 relative md:absolute text-white mix-blend-difference md:top-[var(--d-top)] md:left-[var(--d-left)] md:w-[var(--d-width)]"
        >
            <h3 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                Designing for <br /> Impact and <span className="italic font-serif font-light">Clarity</span>
            </h3>
            <p className="text-lg md:text-xl font-medium leading-relaxed">
                We believe great design is more than aesthetics. It’s about strategy, clarity, and growth. Every project we take on starts with a deep understanding of your brand’s goals, audience, and positioning.
            </p>
        </motion.div>


        {/* 📱 СПЕЙСЪР 1-2 */}
        <div className="md:hidden w-full shrink-0" style={{ height: SETTINGS.mobileSpacer_1_2 }}></div>


        {/* --- BLOCK 2 --- */}
        <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUpVariant}
            style={{ 
                "--d-top": SETTINGS.block2_Top, 
                "--d-left": SETTINGS.block2_Left, 
                "--d-width": SETTINGS.block2_Width 
            }}
            className="w-full px-6 md:px-0 relative md:absolute text-white mix-blend-difference md:top-[var(--d-top)] md:left-[var(--d-left)] md:w-[var(--d-width)]"
        >
            <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
                From Strategy <br /> to <span className="italic font-serif font-light">Execution</span>
            </h3>
            <p className="text-base md:text-lg font-medium leading-relaxed mb-6">
                We started in marketing but found our passion in design—solving problems creatively.
            </p>
            <p className="text-base md:text-lg font-medium leading-relaxed">
                Today, we help startups and tech companies create brands and websites that stand out and scale.
            </p>
        </motion.div>


        {/* 📱 СПЕЙСЪР 2-3 */}
        <div className="md:hidden w-full shrink-0" style={{ height: SETTINGS.mobileSpacer_2_3 }}></div>


        {/* --- BLOCK 3 --- */}
        <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUpVariant}
            style={{ 
                "--d-top": SETTINGS.block3_Top, 
                "--d-left": SETTINGS.block3_Left, 
                "--d-width": SETTINGS.block3_Width 
            }}
            className="w-full px-6 md:px-0 relative md:absolute text-white mix-blend-difference md:top-[var(--d-top)] md:left-[var(--d-left)] md:w-[var(--d-width)]"
        >
            <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
                How Innovation <br /> Shapes Our <span className="italic font-serif font-light">Perspective</span>
            </h3>
            <p className="text-lg font-medium leading-relaxed">
                When we're not designing, we're exploring new technologies, refining our craft, and looking for the intersection of nature, creativity, and code.
            </p>
        </motion.div>


        {/* 📱 СПЕЙСЪР 3-4 */}
        <div className="md:hidden w-full shrink-0" style={{ height: SETTINGS.mobileSpacer_3_4 }}></div>


        {/* --- BLOCK 4 --- */}
        <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUpVariant}
            style={{ 
                "--d-top": SETTINGS.block4_Top, 
                "--d-left": SETTINGS.block4_Left, 
                "--d-width": SETTINGS.block4_Width 
            }}
            className="w-full px-6 md:px-0 relative md:absolute text-white mix-blend-difference md:top-[var(--d-top)] md:left-[var(--d-left)] md:w-[var(--d-width)]"
        >
            <h4 className="text-xs font-bold tracking-widest uppercase mb-4 opacity-50">Featured In</h4>
            <p className="text-xl md:text-2xl font-bold leading-tight">
                Our work has been featured by Awwwards, Lapa Ninja, Land Book, Flux Academy & more.
            </p>
        </motion.div>

        {/* 📱 СПЕЙСЪР КРАЙ */}
        <div className="md:hidden w-full shrink-0" style={{ height: SETTINGS.mobileSpacer_Bottom }}></div>

      </div>

    </section>
  );
};

export default AboutParallax;