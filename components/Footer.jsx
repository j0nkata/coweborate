"use client";

import Image from 'next/image';
import { motion } from 'framer-motion';

// =====================================================================
// 🎛️ КОНТРОЛЕН ПАНЕЛ (Настройки на Footer-а)
// =====================================================================
const SETTINGS = {
  // --- ТЕКСТОВЕ И ЛИНКОВЕ ---
  email: "HELLO@COWEBORATE.COM",
  copyright: "© CWB 2025", 
  navLinks: ["WORK", "SERVICES", "ABOUT", "TESTIMONIALS", "CONTACTS", "PRIVACY"],
  socialLinks: ["LINKEDIN", "X", "INSTAGRAM", "YOUTUBE"],
  
  // --- ЛОГО (Размери в пиксели) ---
  logoWidthDesktop: "450px",
  logoWidthMobile: "400px", // ✨ От тук контролираш логото на телефон

  // --- СПЕЙСЪРИ: ДЕСКТОП (Разстояния между колоните) ---
  spacer1WidthDesktop: "80px", 
  spacer2WidthDesktop: "189px", 

  // --- СПЕЙСЪРИ: МОБИЛНИ (Разстояния по височина) ---
  spacerLogoToLinksMobile: "60px",  // Отстояние от Логото до Линковете
  spacerLinksToEmailMobile: "60px", // Отстояние от Линковете до Имейла
  
  // ДОЛНА ЧАСТ (Copyright и Социални мрежи)
  copyrightMarginBottomMobile: "40px", // Разстояние между Copyright и Мрежите на телефон
  socialsGapMobile: "16px",            // Разстояние между самите мрежи на телефон

  // --- РАЗМЕРИ НА ШРИФТОВЕТЕ (В ТОЧНИ ПИКСЕЛИ) ---
  navFontSizeDesktop: "12px",
  navFontSizeMobile: "10px",

  emailFontSizeDesktop: "12px",
  emailFontSizeMobile: "10px",

  copyrightFontSizeDesktop: "10px",
  copyrightFontSizeMobile: "10px",

  socialFontSizeDesktop: "10px",
  socialFontSizeMobile: "10px",

  // --- ДИЗАЙН (СТЪКЛЕН ЕФЕКТ И РАЗДЕЛИТЕЛНА ЛИНИЯ) ---
  footerBackdropBlur: "1px", 
  footerBackgroundColor: "rgba(255, 255, 255, 0)", 
  footerBorderTop: "1px solid rgba(0, 0, 0, 0.1)",
};

const Footer = () => {
  return (
    <footer 
      className="relative w-full text-black px-8 md:px-16 py-20 flex flex-col justify-between min-h-[60vh] overflow-hidden"
      style={{
        backgroundColor: SETTINGS.footerBackgroundColor,
        backdropFilter: `blur(${SETTINGS.footerBackdropBlur})`,
        WebkitBackdropFilter: `blur(${SETTINGS.footerBackdropBlur})`, 
        borderTop: SETTINGS.footerBorderTop
      }}
    >
      
      {/* Преливащо бяло най-отдолу */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-white to-transparent pointer-events-none z-0"></div>

      {/* CSS за размерите, центрирането и шрифтовете */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* --- МОБИЛНИ СТИЛОВЕ (Всичко е центрирано) --- */
        .footer-logo-container { 
          width: 100%;
          display: flex;
          justify-content: center; 
        }
        .footer-logo { width: ${SETTINGS.logoWidthMobile}; }
        
        /* Спейсъри по височина (Горна част) */
        .spacer-logo-to-links { width: 100%; height: ${SETTINGS.spacerLogoToLinksMobile}; }
        .spacer-links-to-email { width: 100%; height: ${SETTINGS.spacerLinksToEmailMobile}; }
        
        /* Центриране на елементите */
        .links-container { align-items: center; text-align: center; width: 100%; }
        .email-container { text-align: center; width: 100%; }
        
        /* Долна част (Copyright и Социални мрежи) */
        .bottom-wrapper { align-items: center; }
        .copyright-container { 
          margin-bottom: ${SETTINGS.copyrightMarginBottomMobile}; 
          text-align: center;
          width: 100%;
        }
        .socials-container { 
          justify-content: center;
          gap: ${SETTINGS.socialsGapMobile}; 
          width: 100%;
        }
        
        /* Шрифтове */
        .nav-text { font-size: ${SETTINGS.navFontSizeMobile}; }
        .email-text { font-size: ${SETTINGS.emailFontSizeMobile}; }
        .copyright-text { font-size: ${SETTINGS.copyrightFontSizeMobile}; }
        .social-text { font-size: ${SETTINGS.socialFontSizeMobile}; }

        /* --- ДЕСКТОП СТИЛОВЕ (Над 768px - Непокътнати) --- */
        @media (min-width: 768px) {
          .footer-logo-container { 
            width: auto;
            display: block; 
          }
          .footer-logo { width: ${SETTINGS.logoWidthDesktop}; }
          
          /* На десктоп тези спейсъри стават на широчина */
          .spacer-logo-to-links { width: ${SETTINGS.spacer1WidthDesktop}; height: auto; }
          .spacer-links-to-email { width: ${SETTINGS.spacer2WidthDesktop}; height: auto; }
          
          /* Връщаме нормалното подравняване вляво */
          .links-container { align-items: flex-start; text-align: left; width: auto; }
          .email-container { text-align: left; width: auto; }

          /* Долна част: Вляво (Copyright) и Център (Мрежи) */
          .bottom-wrapper { align-items: center; }
          .copyright-container { margin-bottom: 0; text-align: left; width: 33.333333%; }
          .socials-container { justify-content: center; gap: 32px; width: 33.333333%; }
          
          /* Шрифтове */
          .nav-text { font-size: ${SETTINGS.navFontSizeDesktop}; }
          .email-text { font-size: ${SETTINGS.emailFontSizeDesktop}; }
          .copyright-text { font-size: ${SETTINGS.copyrightFontSizeDesktop}; }
          .social-text { font-size: ${SETTINGS.socialFontSizeDesktop}; }
        }
      `}} />

      {/* =========================================================
          ГОРНА ЧАСТ: Лого -> Спейсър 1 -> Линкове -> Спейсър 2 -> Имейл
      ========================================================= */}
      {/* ✨ Добавен items-center за мобилни, items-start за десктоп */}
      <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-start w-full">
        
        {/* 1. ЛОГОТО */}
        <div className="footer-logo-container shrink-0">
          <div className="footer-logo relative">
            <Image 
              src="/images/hero-logo.svg" 
              alt="Coweborate Logo" 
              width={600} 
              height={200} 
              className="w-full h-auto object-contain"
              priority
            />
          </div>
        </div>

        {/* ПРАЗНО ПРОСТРАНСТВО 1 */}
        <div className="spacer-logo-to-links shrink-0"></div>

        {/* 2. ЛИНКОВЕ */}
        <div className="links-container flex flex-col space-y-3 font-bold uppercase tracking-widest shrink-0">
          {SETTINGS.navLinks.map((link, idx) => (
            <motion.a 
              key={idx} 
              href={`#${link.toLowerCase()}`}
              className="nav-text cursor-pointer text-black/70 hover:text-black transition-colors"
              whileHover={{ x: 8 }} 
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* ПРАЗНО ПРОСТРАНСТВО 2 */}
        <div className="spacer-links-to-email shrink-0"></div>

        {/* 3. ИМЕЙЛ */}
        <div className="email-container font-bold uppercase tracking-widest shrink-0">
          <motion.a 
            href={`mailto:${SETTINGS.email.toLowerCase()}`}
            className="email-text cursor-pointer text-black/70 hover:text-black transition-colors"
            whileHover={{ x: 8 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            {SETTINGS.email}
          </motion.a>
        </div>

      </div>

      {/* =========================================================
          ДОЛНА ЧАСТ: Copyright и Социални мрежи
      ========================================================= */}
      <div className="bottom-wrapper relative z-10 flex flex-col md:flex-row justify-between w-full mt-32 font-bold uppercase tracking-widest text-black/60">
        
        {/* Copyright */}
        <div className="copyright-container copyright-text">
          {SETTINGS.copyright}
        </div>
        
        {/* Социални мрежи */}
        <div className="socials-container flex flex-wrap">
          {SETTINGS.socialLinks.map((social, idx) => (
            <motion.a 
              key={idx} 
              href="#"
              className="social-text cursor-pointer hover:text-black transition-colors"
              whileHover={{ y: -4, color: "#000000" }} 
            >
              {social}
            </motion.a>
          ))}
        </div>

        {/* Празен блок вдясно (за центриране на десктоп) */}
        <div className="hidden md:block md:w-1/3"></div>

      </div>

    </footer>
  );
};

export default Footer;