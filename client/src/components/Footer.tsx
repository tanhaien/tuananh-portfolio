export default function Footer() {
  return (
    <footer className="bg-[#2D2D2D] text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#2D2D2D] text-sm font-bold">
                TA
              </div>
              <p className="font-medium">Pham Tuan Anh</p>
            </div>
            <p className="text-sm text-gray-400 mt-1">AI Engineer & IoT Researcher</p>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-8">
            <a href="#home" className="text-sm hover:text-[#007ACC] transition-colors">Home</a>
            <a href="#about" className="text-sm hover:text-[#007ACC] transition-colors">About</a>
            <a href="#experience" className="text-sm hover:text-[#007ACC] transition-colors">Experience</a>
            <a href="#projects" className="text-sm hover:text-[#007ACC] transition-colors">Projects</a>
            <a href="#publications" className="text-sm hover:text-[#007ACC] transition-colors">Publications</a>
            <a href="#contact" className="text-sm hover:text-[#007ACC] transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="mt-8 pt-4 border-t border-gray-700 text-center">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Pham Tuan Anh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
