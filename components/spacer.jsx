const Spacer = ({ mobile = 50, desktop = 100 }) => {
  return (
    // bg-transparent: Гарантира, че няма фон и решетката се вижда
    // w-full: Заема цялата ширина
    <div className="w-full bg-transparent">
      
      {/* 📱 MOBILE HEIGHT */}
      <div 
        className="md:hidden" 
        style={{ height: `${mobile}px` }}
      ></div>

      {/* 💻 DESKTOP HEIGHT */}
      <div 
        className="hidden md:block" 
        style={{ height: `${desktop}px` }}
      ></div>
      
    </div>
  );
};

export default Spacer;