import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";

const navItems = [
  { label: "About", href: "#about", icon: "fas fa-user" },
  { label: "Experience", href: "#experience", icon: "fas fa-briefcase" },
  { label: "Projects", href: "#projects", icon: "fas fa-laptop-code" },
  { label: "Capabilities", href: "#solutions", icon: "fas fa-cogs" },
  { label: "Publications", href: "#publications", icon: "fas fa-book" },
  { label: "Collaborators", href: "#collaborators", icon: "fas fa-users" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      const sectionIds = ["home", ...navItems.map((item) => item.href.substring(1)), "contact"];
      for (const section of [...sectionIds].reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md py-2.5"
          : "bg-white/80 backdrop-blur-xs py-3.5"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center gap-4">
        <a href="#home" className="flex items-center gap-2.5 shrink-0">
          <div className="relative shrink-0">
            <div className="w-9 h-9 bg-gradient-to-r from-[#007ACC] to-[#0094FF] rounded-full flex items-center justify-center text-white text-base font-bold shadow-md">
              TA
            </div>
            {!isScrolled && (
              <motion.div
                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </div>
          <div className="leading-tight whitespace-nowrap">
            <span className="block text-base font-bold text-[#2D2D2D]">
              Pham Tuan Anh
            </span>
            <span className="block text-[11px] text-gray-500">
              MSc, BEng · AI Engineer
            </span>
          </div>
        </a>

        {/* Desktop navigation — single clean row, zero wrapping */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-2.5 xl:px-3 py-1.5 rounded-md font-medium text-[13px] xl:text-sm whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? "text-[#007ACC]"
                    : "text-gray-600 hover:text-[#007ACC] hover:bg-gray-100"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-[#007ACC]"
                    layoutId="activeNavIndicator"
                    transition={{ duration: 0.25 }}
                  />
                )}
              </a>
            );
          })}

          <Link
            href="/blog"
            className="ml-1.5 px-3 py-1.5 rounded-md font-medium text-[13px] xl:text-sm whitespace-nowrap shrink-0 border border-[#007ACC]/35 text-[#007ACC] hover:bg-[#007ACC]/10 transition-colors inline-flex items-center gap-1.5"
          >
            <i className="fas fa-newspaper text-xs"></i>
            <span>Tech Blog</span>
          </Link>

          <a
            href="#contact"
            className="ml-1.5 px-3.5 py-1.5 bg-[#007ACC] text-white rounded-md font-medium text-[13px] xl:text-sm whitespace-nowrap shrink-0 shadow-sm hover:bg-[#0069B4] transition-colors inline-flex items-center gap-1.5"
          >
            <i className="fas fa-envelope text-xs"></i>
            <span>Contact</span>
          </a>
        </nav>

        {/* Mobile / tablet menu button */}
        <button
          type="button"
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-[#2D2D2D] shrink-0"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </button>
      </div>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden bg-white w-full absolute shadow-md border-t border-gray-100"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container mx-auto px-4 py-3 flex flex-col space-y-1.5">
              <a
                href="#home"
                className={`font-medium px-3 py-2 rounded-md transition-colors flex items-center ${
                  activeSection === "home"
                    ? "bg-[#007ACC]/10 text-[#007ACC]"
                    : "hover:text-[#007ACC] hover:bg-gray-100"
                }`}
                onClick={closeMenu}
              >
                <i className="fas fa-home w-6"></i>
                Home
              </a>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`font-medium px-3 py-2 rounded-md transition-colors flex items-center ${
                    activeSection === item.href.substring(1)
                      ? "bg-[#007ACC]/10 text-[#007ACC]"
                      : "hover:text-[#007ACC] hover:bg-gray-100"
                  }`}
                  onClick={closeMenu}
                >
                  <i className={`${item.icon} w-6`}></i>
                  {item.label}
                </a>
              ))}

              <div className="border-t border-gray-100 pt-2 mt-2 space-y-2">
                <Link
                  href="/blog"
                  className="border border-[#007ACC]/30 text-[#007ACC] px-3 py-2 rounded-md font-medium flex items-center justify-center hover:bg-[#007ACC]/10"
                  onClick={closeMenu}
                >
                  <i className="fas fa-newspaper mr-2"></i>
                  Tech Blog (EN / VI)
                </Link>
                <a
                  href="#contact"
                  className="bg-[#007ACC] text-white px-3 py-2 rounded-md font-medium flex items-center justify-center"
                  onClick={closeMenu}
                >
                  <i className="fas fa-envelope mr-2"></i>
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
