import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Navigation items
  const navItems = [
    { label: "Trang chủ", href: "#home", icon: "fas fa-home" },
    { label: "Giới thiệu", href: "#about", icon: "fas fa-user" },
    { label: "Kinh nghiệm", href: "#experience", icon: "fas fa-briefcase" },
    { label: "Dự án", href: "#projects", icon: "fas fa-laptop-code" },
    { label: "Giải pháp", href: "#solutions", icon: "fas fa-lightbulb" },
    { label: "Ấn phẩm", href: "#publications", icon: "fas fa-book" },
    { label: "Đồng nghiệp", href: "#collaborators", icon: "fas fa-users" },
    { label: "Liên hệ", href: "#contact", icon: "fas fa-envelope" }
  ];

  // Handle scroll event to change header background and detect active section
  useEffect(() => {
    const handleScroll = () => {
      // Update header background
      setIsScrolled(window.scrollY > 10);
      
      // Determine active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [navItems]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white bg-opacity-95 backdrop-blur-sm shadow-md py-3' 
        : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center space-x-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-r from-[#007ACC] to-[#0094FF] rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
              TA
            </div>
            {!isScrolled && (
              <motion.div 
                className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#2D2D2D]">Phạm Tuấn Anh</h1>
            <p className="text-xs text-gray-500 -mt-1">Thạc sĩ khoa học dữ liệu và trí tuệ nhân tạo</p>
          </div>
        </motion.div>
        
        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navItems.map((item, index) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <motion.a 
                key={index}
                href={item.href}
                className={`relative px-3 py-2 rounded-md font-medium text-sm transition-colors ${
                  isActive 
                    ? 'text-[#007ACC]' 
                    : 'text-gray-600 hover:text-[#007ACC] hover:bg-gray-100'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <span className="flex items-center">
                  <i className={`${item.icon} mr-1`}></i>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#007ACC] mx-3"
                    layoutId="activeNavIndicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </motion.a>
            );
          })}
          
          <Link
            href="/blog"
            className="ml-2 px-3 py-2 rounded-md font-medium text-sm border border-[#007ACC]/30 text-[#007ACC] hover:bg-[#007ACC]/10 transition-colors flex items-center"
          >
            <i className="fas fa-newspaper mr-1"></i>
            Tech Blog
          </Link>

          <motion.a 
            href="#contact"
            className="ml-2 px-4 py-2 bg-[#007ACC] text-white rounded-md font-medium text-sm shadow-sm hover:bg-[#0069B4] transition-colors flex items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: navItems.length * 0.1 }}
          >
            <i className="fas fa-headset mr-1"></i>
            Liên hệ ngay
          </motion.a>
        </nav>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-[#2D2D2D]" 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </button>
      </div>
      
      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="md:hidden bg-white w-full absolute shadow-md"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container mx-auto px-4 py-3 flex flex-col space-y-3">
              {navItems.map((item, index) => (
                <motion.a 
                  key={index}
                  href={item.href}
                  className={`font-medium px-3 py-2 rounded-md ${
                    activeSection === item.href.substring(1) 
                      ? 'bg-[#007ACC]/10 text-[#007ACC]' 
                      : 'hover:text-[#007ACC] hover:bg-gray-100'
                  } transition-colors flex items-center`}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <i className={`${item.icon} w-6`}></i>
                  {item.label}
                </motion.a>
              ))}
              
              <motion.div 
                className="border-t border-gray-100 pt-2 mt-2 space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Link
                  href="/blog"
                  className="border border-[#007ACC]/30 text-[#007ACC] px-3 py-2 rounded-md font-medium flex items-center justify-center hover:bg-[#007ACC]/10"
                  onClick={closeMenu}
                >
                  <i className="fas fa-newspaper mr-2"></i>
                  Tech Blog
                </Link>
                <a 
                  href="#contact"
                  className="bg-[#007ACC] text-white px-3 py-2 rounded-md font-medium flex items-center justify-center"
                  onClick={closeMenu}
                >
                  <i className="fas fa-headset mr-2"></i>
                  Liên hệ ngay
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
