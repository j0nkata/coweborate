import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex flex-col overflow-hidden md:justify-start">
      
      {/* ============================================================ */}
      {/* 🔴 ЧЕРВЕНА РЪЧКА (MOBILE TOP):                               */}
      {/* Мести логото надолу САМО на ТЕЛЕФОН.                         */}
      {/* Запазил съм твоята стойност: 50px                            */}
      {/* ============================================================ */}
      <div className="md:hidden" style={{ height: '65px' }}></div>

      {/* ============================================================ */}
      {/* 🔴 ТЪМНО ЧЕРВЕНА РЪЧКА (DESKTOP TOP):                        */}
      {/* Мести логото надолу САМО на КОМПЮТЪР.                        */}
      {/* Нагласи го тук (примерно 0px, 20px, 100px).                  */}
      {/* ============================================================ */}
      <div className="hidden md:block" style={{ height: '40px' }}></div>


      {/* 1. ГЛАВНО ЛОГО */}
      {/* Махнахме всички margin-и от тук. Позицията се контролира само от горните кутии. */}
      <div className="w-full z-10 flex justify-center px-[16px] md:px-[24px]">
        <Image 
          src="/images/hero-logo.svg" 
          alt="COWEBORATE Logo"
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto object-contain max-h-[140px] md:max-h-[45vh]"
          priority
        />
      </div>


      {/* ============================================================ */}
      {/* 🟢 ЗЕЛЕНА РЪЧКА (MOBILE GAP):                                */}
      {/* Разстояние между лого и текст САМО на ТЕЛЕФОН.               */}
      {/* Запазил съм твоята стойност: 340px                           */}
      {/* ============================================================ */}
      <div className="md:hidden" style={{ height: '340px' }}></div>

      {/* ============================================================ */}
      {/* 🟢 ТЪМНО ЗЕЛЕНА РЪЧКА (DESKTOP GAP):                         */}
      {/* Разстояние между лого и текст САМО на КОМПЮТЪР.              */}
      {/* Нагласи го тук (примерно 62px, 80px).                        */}
      {/* ============================================================ */}
      <div className="hidden md:block" style={{ height: '320px' }}></div>


      {/* 2. ТЕКСТ И METADATA */}
      <div className="w-full px-[24px] md:px-0 z-10 grid grid-cols-1 md:grid-cols-5 items-end md:items-start">
        
        {/* КОЛОНА 1 (Desktop Only) */}
        <div className="hidden md:block md:col-span-1"></div>

        {/* КОЛОНА 2-5 */}
        <div className="md:col-span-4 flex flex-col items-start w-fit">
          
          {/* A. ЗАГЛАВИЕ */}
          <h2 className="font-bold leading-[1.2] tracking-tight uppercase text-black text-[20px] mb-[10px] text-left whitespace-normal md:text-[30px] md:mb-[4px] md:text-left md:whitespace-nowrap">
            <span className="md:hidden">
              Crafting Digital Designs <br />
              that Elevate SaaS & <br />
              AI Innovators
            </span>
            <span className="hidden md:inline">
              Crafting Digital Designs that Elevate <br />
              SaaS & AI Innovators
            </span>
          </h2>

          {/* B. METADATA BOX */}
          <div className="w-full flex justify-between items-center border-0 pt-[2px] md:border-0 md:pt-0">
            <p className="font-bold tracking-widest uppercase text-black text-[9px] md:text-[10px]">©2025</p>
            <p className="font-bold tracking-widest uppercase text-black text-[9px] md:text-[10px]">Based in UK</p>
            <p className="font-bold tracking-widest uppercase text-black text-[9px] md:text-[10px]">Available <span className="hidden sm:inline">for work</span></p>
            <p className="font-bold tracking-widest uppercase text-black text-[9px] md:text-[10px]">Scroll <span className="hidden sm:inline">Down</span></p>
          </div>

        </div>

      </div>
      
    </section>
  );
};

export default Hero;