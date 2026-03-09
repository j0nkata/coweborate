"use client";

import { motion } from 'framer-motion';

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ
// =====================================================================
const SETTINGS = {
  // --- ТЕКСТ ---
  titleText: "Get in Touch",
  bottomText: "LET'S CHAT", 
  
  // --- БУТОН: ЦВЕТОВЕ В НОРМАЛНО СЪСТОЯНИЕ ---
  buttonText: "Говори с нас",
  buttonTextIdleColor: "#000000",                 // Черен текст в началото
  buttonBorderIdleColor: "rgba(0, 0, 0, 0.3)",    // Блед черен бордър
  
  // --- БУТОН: ЦВЕТОВЕ ПРИ HOVER (ПОСОЧВАНЕ) ---
  buttonHoverFillColor: "#1E3A8A",                // Син фон
  buttonHoverTextColor: "#ffffff",                // Бял текст
  
  // --- БУТОН: РАЗМЕРИ И ФОРМА (В ТОЧНИ ПИКСЕЛИ) ---
  buttonWidthDesktop: '490px', 
  buttonWidthMobile: '320px', 
  buttonHeightDesktop: '120px',
  buttonHeightMobile: '70px',
  buttonBorderRadius: '20px', 
  buttonBorderWidth: '2px',
  
  // --- Размер на текста в бутона ---
  buttonFontSizeDesktop: '40px',
  buttonFontSizeMobile: '18px',

  // ✨ НОВО: РАЗСТОЯНИЕ МЕЖДУ ТЕКСТА И БУТОНА (СПЕЙСЪР)
  spacerHeightDesktop: '200px',
  spacerHeightMobile: '40px',
};

const GetInTouch = () => {
  return (
    <section className="relative w-full py-32 flex flex-col items-center justify-center overflow-hidden bg-transparent">
      
      {/* ✨ ТУК задаваме точните размери без да ползваме Tailwind */}
      <style dangerouslySetInnerHTML={{ __html: `
        .dynamic-btn {
          width: ${SETTINGS.buttonWidthMobile};
          height: ${SETTINGS.buttonHeightMobile};
          font-size: ${SETTINGS.buttonFontSizeMobile};
        }
        .dynamic-spacer {
          height: ${SETTINGS.spacerHeightMobile};
          width: 100%;
        }
        @media (min-width: 768px) {
          .dynamic-btn {
            width: ${SETTINGS.buttonWidthDesktop};
            height: ${SETTINGS.buttonHeightDesktop};
            font-size: ${SETTINGS.buttonFontSizeDesktop};
          }
          .dynamic-spacer {
            height: ${SETTINGS.spacerHeightDesktop};
          }
        }
      `}} />

      {/* =========================================================
          1. ЗАГЛАВИЕ (Get in Touch)
      ========================================================= */}
      <div className="relative z-10 w-full text-center">
        <h1 className="text-black font-bold uppercase tracking-tighter leading-none text-[15vw] md:text-[12vw]">
          {SETTINGS.titleText}
        </h1>
      </div>

      {/* =========================================================
          2. ТЕКСТОВ РЕД (Статичен, разпределен)
      ========================================================= */}
      <div className="relative z-10 w-full px-6 mt-4 mb-0">
        <div className="w-full flex justify-between items-center text-[10px] md:text-xs font-bold tracking-widest text-black uppercase opacity-60">
            <span>{SETTINGS.bottomText}</span>
            <span className="hidden md:block">{SETTINGS.bottomText}</span>
            <span className="hidden md:block">{SETTINGS.bottomText}</span>
            <span className="hidden md:block">{SETTINGS.bottomText}</span>
            <span>{SETTINGS.bottomText}</span>
        </div>
      </div>

      {/* =========================================================
          3. СПЕЙСЪР (Контролираш височината му от SETTINGS)
      ========================================================= */}
      <div className="relative z-10 dynamic-spacer"></div>

      {/* =========================================================
          4. БУТОН С ПОЛУПРОЗРАЧНО ОБГРАЖДАНЕ ОТЗАД
      ========================================================= */}
      <div className="relative z-10 w-full flex justify-center">
        
        {/* ✨ ОБВИВКА: Тя хваща Hover ефекта и анимира и двата слоя едновременно */}
        <motion.div
          className="relative flex items-center justify-center"
          initial="rest"
          animate="rest"
          whileHover="hover"
          whileTap="tap"
          variants={{
            tap: { scale: 0.98 } // Свива всичко (и бутона, и сянката) при клик
          }}
        >
          {/* ✨ ЗАДЕН СЛОЙ (Полупрозрачното обграждане) */}
          <motion.div 
            className="absolute z-0 pointer-events-none"
            style={{
              // Разширява се на 12px от всички страни на бутона
              top: "-12px", bottom: "-12px", left: "-12px", right: "-12px",
              // Динамично изчисляваме радиуса, за да следва извивките на бутона перфектно
              borderRadius: `calc(${SETTINGS.buttonBorderRadius} + 12px)`,
            }}
            variants={{
              rest: { 
                scale: 1,
                backgroundColor: "rgba(0, 0, 0, 0.03)",    // Бледо сиво в началото
                border: "1px solid rgba(0, 0, 0, 0.06)" 
              },
              hover: { 
                scale: 1.08,                               // Уголемява се при hover
                backgroundColor: "rgba(30, 58, 138, 0.1)", // Става бледо синьо
                border: "1px solid rgba(30, 58, 138, 0.2)" 
              }
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />

          {/* ✨ ПРЕДЕН СЛОЙ (Същинският бутон) */}
          <motion.button 
              className="dynamic-btn relative z-10 flex items-center justify-center overflow-hidden uppercase font-bold"
              style={{ 
                  borderRadius: SETTINGS.buttonBorderRadius,
                  borderWidth: SETTINGS.buttonBorderWidth,
                  borderStyle: 'solid',
              }}
              variants={{
                rest: { 
                  backgroundColor: "rgba(0, 0, 0, 0)", 
                  borderColor: SETTINGS.buttonBorderIdleColor 
                },
                hover: { 
                  backgroundColor: SETTINGS.buttonHoverFillColor, 
                  borderColor: SETTINGS.buttonHoverFillColor 
                }
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
          >
              {/* Контейнер за текста (отскачащите букви) */}
              <motion.div 
                className="relative z-10 flex flex-row items-center justify-center whitespace-nowrap"
                variants={{
                  rest: {},
                  hover: {
                    transition: { staggerChildren: 0.03 } 
                  }
                }}
              >
                {SETTINGS.buttonText.split("").map((char, index) => (
                  <motion.span
                    key={index}
                    className="inline-block"
                    variants={{
                      rest: { 
                        y: 0, 
                        color: SETTINGS.buttonTextIdleColor 
                      },
                      hover: { 
                        y: -6, 
                        color: SETTINGS.buttonHoverTextColor 
                      }
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                ))}
              </motion.div>
          </motion.button>

        </motion.div>
      </div>

    </section>
  );
};

export default GetInTouch;