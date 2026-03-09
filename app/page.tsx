import GridBackground from "@/components/grid-background";
import Hero from "@/components/hero";
import Spacer from "@/components/spacer";
import SelectedWorks from "@/components/SelectedWorks";
import Services from "@/components/Services";
import Process from "@/components/Process";
import AboutParallax from "@/components/AboutParallax"; 
import Testimonials from "@/components/Testimonials";
import GetInTouch from "@/components/GetInTouch";
import Footer from "@/components/Footer"; // 👈 1. ИМПОРТИРАМЕ НОВИЯ ФУТЪР

export default function Home() {
  return (
    <>
      <GridBackground />

      {/* --- ГОРНА ЧАСТ НА САЙТА --- */}
      <main className="relative w-full min-h-screen bg-transparent overflow-x-hidden">
        <Hero />
        <Spacer mobile={60} desktop={120} />
        <SelectedWorks />
        <Spacer mobile={100} desktop={200} />
        <Services />
        <Spacer mobile={100} desktop={200} />
        <Process />
        <Spacer mobile={100} desktop={200} />
      </main>

      {/* --- СРЕДНА ЧАСТ (Sticky About) --- */}
      {/* Този компонент седи извън main, за да работи sticky ефектът */}
      <AboutParallax />

      {/* --- ДОЛНА ЧАСТ (Testimonials + Get In Touch + Footer) --- */}
      <div className="relative w-full bg-transparent overflow-x-hidden z-10">
          
          {/* Разстояние след About секцията */}
          <Spacer mobile={100} desktop={200} />
          
          <Testimonials />

          {/* Разстояние преди Get In Touch */}
          <Spacer mobile={100} desktop={200} />
          
          <GetInTouch />

          {/* ✨ 2. Разстояние преди Футъра (активирано) */}
          <Spacer mobile={100} desktop={200} />
          
          {/* ✨ 3. ТУК СЛАГАМЕ ФУТЪРА */}
          <Footer />
          
      </div>
    </>
  );
}