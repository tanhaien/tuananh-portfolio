import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll event to change header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-[#007ACC] rounded-full flex items-center justify-center text-white text-xl font-bold">
            TA
          </div>
          <h1 className="text-xl font-bold text-[#2D2D2D]">Pham Tuan Anh</h1>
        </div>
        
        <nav className="hidden md:flex space-x-6 text-sm">
          <a href="#home" className="font-medium hover:text-[#007ACC] transition-colors">Home</a>
          <a href="#about" className="font-medium hover:text-[#007ACC] transition-colors">About</a>
          <a href="#experience" className="font-medium hover:text-[#007ACC] transition-colors">Experience</a>
          <a href="#projects" className="font-medium hover:text-[#007ACC] transition-colors">Projects</a>
          <a href="#publications" className="font-medium hover:text-[#007ACC] transition-colors">Publications</a>
          <a href="#contact" className="font-medium hover:text-[#007ACC] transition-colors">Contact</a>
        </nav>
        
        <button 
          className="md:hidden text-[#2D2D2D] text-2xl" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile menu */}
      <div className={`md:hidden bg-white w-full absolute shadow-md transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
          <a href="#home" className="font-medium hover:text-[#007ACC] transition-colors" onClick={closeMenu}>Home</a>
          <a href="#about" className="font-medium hover:text-[#007ACC] transition-colors" onClick={closeMenu}>About</a>
          <a href="#experience" className="font-medium hover:text-[#007ACC] transition-colors" onClick={closeMenu}>Experience</a>
          <a href="#projects" className="font-medium hover:text-[#007ACC] transition-colors" onClick={closeMenu}>Projects</a>
          <a href="#publications" className="font-medium hover:text-[#007ACC] transition-colors" onClick={closeMenu}>Publications</a>
          <a href="#contact" className="font-medium hover:text-[#007ACC] transition-colors" onClick={closeMenu}>Contact</a>
        </div>
      </div>
    </header>
  );
}
