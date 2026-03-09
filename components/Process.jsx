"use client";

import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ
// =====================================================================
const SETTINGS = {
  // --- ДЕСКТОП НАСТРОЙКИ ---
  desktopLeftIndent: '273px', 
  desktopTextWidth: '250px', 
  desktopMiddleIndent: '47px', 
  desktopOutcomesIndent: '48px', 
  outcomesVerticalGap: '100px', 

  // --- 📱 МОБИЛНИ НАСТРОЙКИ ---
  mobileProcessGap: '94px', 
  mobileOutcomeGap: '15px', 
  mobileOutcomeTextWidth: '110px',

  // ✨ НОВО: ОТСТОЯНИЕ ОТЛЯВО ЗА ЗАГЛАВИЯТА (САМО ЗА ТЕЛЕФОН)
  // Променяй тези пиксели, за да бутнеш самите думи "Process" и "Client Outcomes" по-надясно.
  mobileProcessTitleIndent: '127px', 
  mobileOutcomeTitleIndent: '127px', 
};

// =====================================================================
// 📝 ДАННИ ЗА СЕКЦИЯТА
// =====================================================================
const PROCESS_STEPS = [
  {
    id: "01",
    title: "Strategy",
    description: "comes first. We start with a brand discovery survey and workshop to define your mission, brand keywords, and market positioning. We analyse competitors, target audiences, and business goals, mapping out the site structure and product user flow to create a solid foundation."
  },
  {
    id: "02",
    title: "Design",
    description: "your visual identity, including your logo, typography, color palette and graphics. Then I roll out that identity across your website, product and marketing materials to ensure a seamless, cohesive brand presence."
  },
  {
    id: "03",
    title: "Launch.",
    description: "I build your website in Framer or Webflow, or work with a developer for a seamless rollout. Every detail is refined to ensure your brand, website and product are ready to make an impact."
  }
];

const OUTCOMES = [
  {
    label: "Total seed funding raised",
    prefix: "$",
    value: 73,
    suffix: "M+"
  },
  {
    label: "Increased revenue by",
    prefix: "",
    value: 10,
    suffix: "x"
  },
  {
    label: "Increased website traffic by",
    prefix: "",
    value: 784,
    suffix: "%"
  }
];

// =====================================================================
// 🔢 КОМПОНЕНТ ЗА ОТБРОЯВАНЕ (COUNT UP)
// =====================================================================
const CountUpNumber = ({ prefix, to, suffix }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      animate(count, to, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, to, count]);

  return (
    <span ref={ref} className="flex">
      {prefix}<motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
};


const Process = () => {
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section 
      id="process" 
      className="w-full relative z-10 text-black py-20 bg-transparent px-6"
    >
      {/* ========================================
          💻 DESKTOP LAYOUT (НЕПОКЪТНАТ)
          ======================================== */}
      <div className="hidden md:flex w-full h-full">
        
        {/* 1. ПРАЗЕН DIV ЗА ЛЯВО ОТСТОЯНИЕ */}
        <div 
          className="flex-shrink-0 h-full"
          style={{ width: SETTINGS.desktopLeftIndent }}
        ></div>

        {/* 2. ПЪРВА КОЛОНА С ПРОЦЕСИ */}
        <div 
            className="flex-shrink-0 flex flex-col"
            style={{ width: SETTINGS.desktopTextWidth }}
        >
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="text-xs font-bold tracking-widest uppercase mb-12"
          >
            Process
          </motion.h2>
          
          <div className="flex flex-col space-y-16">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}>
              <span className="text-black/50 text-sm font-mono font-bold mb-4 block">({PROCESS_STEPS[0].id})</span>
              <p className="text-sm leading-relaxed text-black font-medium">
                <strong className="font-bold">{PROCESS_STEPS[0].title}</strong> {PROCESS_STEPS[0].description}
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariant}>
              <span className="text-black/50 text-sm font-mono font-bold mb-4 block">({PROCESS_STEPS[2].id})</span>
              <p className="text-sm leading-relaxed text-black font-medium">
                <strong className="font-bold">{PROCESS_STEPS[2].title}</strong> {PROCESS_STEPS[2].description}
              </p>
            </motion.div>
          </div>
        </div>

        {/* 3. ПРАЗЕН DIV ПО СРЕДАТА */}
        <div 
          className="flex-shrink-0 h-full"
          style={{ width: SETTINGS.desktopMiddleIndent }}
        ></div>

        {/* 4. ВТОРА КОЛОНА С ПРОЦЕСИ */}
        <div 
            className="flex-shrink-0 flex flex-col"
            style={{ width: SETTINGS.desktopTextWidth }}
        >
          <div className="h-[60px]"></div> 

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}>
            <span className="text-black/50 text-sm font-mono font-bold mb-4 block">({PROCESS_STEPS[1].id})</span>
            <p className="text-sm leading-relaxed text-black font-medium">
              <strong className="font-bold">{PROCESS_STEPS[1].title}</strong> {PROCESS_STEPS[1].description}
            </p>
          </motion.div>
        </div>

        {/* 5. ПРАЗЕН DIV ПРЕДИ OUTCOMES */}
        <div 
          className="flex-shrink-0 h-full"
          style={{ width: SETTINGS.desktopOutcomesIndent }}
        ></div>

        {/* 6. OUTCOMES */}
        <div className="flex-1 flex flex-col">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant}
            className="text-xs font-bold tracking-widest uppercase mb-12"
          >
            Client Outcomes
          </motion.h2>
          
          <div 
            className="flex flex-col"
            style={{ gap: SETTINGS.outcomesVerticalGap }}
          >
            {OUTCOMES.map((outcome, index) => (
              <motion.div 
                key={index} 
                className="flex flex-col"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: index * 0.15 } }
                }}
              >
                <span className="text-sm font-medium text-black mb-1">{outcome.label}</span>
                <span className="text-6xl font-bold tracking-tighter text-black leading-none flex items-baseline">
                  <CountUpNumber 
                    prefix={outcome.prefix} 
                    to={outcome.value} 
                    suffix={outcome.suffix} 
                  />
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* ========================================
          📱 MOBILE LAYOUT 
          ======================================== */}
      <div className="md:hidden flex flex-col space-y-16">
          
        {/* PROCESS SECTION */}
        <div>
          {/* ✨ ПРОМЯНА: Добавихме marginLeft, контролиран от SETTINGS */}
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} 
            className="text-xs font-bold tracking-widest uppercase mb-8"
            style={{ marginLeft: SETTINGS.mobileProcessTitleIndent }}
          >
            Process
          </motion.h2>

          <div className="flex flex-col space-y-10">
            {PROCESS_STEPS.map((step) => (
              <motion.div 
                  key={step.id} 
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true }} 
                  variants={fadeUpVariant}
                  className="flex flex-row items-start"
              >
                <span className="text-black/50 text-sm font-mono font-bold mt-1">({step.id})</span>
                
                <div 
                    className="flex-shrink-0"
                    style={{ width: SETTINGS.mobileProcessGap }}
                ></div>

                <p className="text-sm leading-relaxed text-black font-medium pr-4">
                  <strong className="font-bold">{step.title}</strong> {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* OUTCOMES SECTION */}
        <div>
          {/* ✨ ПРОМЯНА: Добавихме marginLeft, контролиран от SETTINGS */}
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} 
            className="text-xs font-bold tracking-widest uppercase mb-8"
            style={{ marginLeft: SETTINGS.mobileOutcomeTitleIndent }}
          >
            Client Outcomes
          </motion.h2>

          <div className="flex flex-col space-y-8">
            {OUTCOMES.map((outcome, index) => (
              <motion.div 
                  key={index} 
                  initial="hidden" 
                  whileInView="visible" 
                  viewport={{ once: true }} 
                  variants={fadeUpVariant}
                  className="flex flex-row items-center"
              >
                <span 
                    className="text-sm font-medium text-black leading-snug flex-shrink-0"
                    style={{ width: SETTINGS.mobileOutcomeTextWidth }}
                >
                    {outcome.label}
                </span>
                
                <div 
                    className="flex-shrink-0"
                    style={{ width: SETTINGS.mobileOutcomeGap }}
                ></div>

                <span className="text-5xl font-bold tracking-tighter text-black leading-none flex items-baseline flex-shrink-0">
                  <CountUpNumber prefix={outcome.prefix} to={outcome.value} suffix={outcome.suffix} />
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Process;