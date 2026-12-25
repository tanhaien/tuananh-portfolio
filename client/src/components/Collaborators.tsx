
import { motion } from "framer-motion";
import { collaboratorsData } from "@/lib/data";

export default function Collaborators() {
  return (
    <section id="collaborators" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Cộng Tác Cùng Các Giáo Sư Và Chuyên Gia</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Tôi có vinh dự được làm việc và học hỏi từ những nhà nghiên cứu, giáo sư và chuyên gia xuất sắc trong lĩnh vực AI và Khoa học Dữ liệu.
          </p>
        </motion.div>
        
        <div className={`grid gap-8 ${collaboratorsData.length === 1 ? "grid-cols-1 max-w-2xl mx-auto" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}>
          {collaboratorsData.map((collaborator, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-[#007ACC]/10 rounded-full flex items-center justify-center text-[#007ACC] mr-4 overflow-hidden">
                    {collaborator.imageUrl ? (
                      <img 
                        src={collaborator.imageUrl} 
                        alt={collaborator.name} 
                        className="w-full h-full object-cover rounded-full border-2 border-[#007ACC]/20"
                        onError={(e) => {
                          console.error(`Failed to load image: ${collaborator.imageUrl}`);
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "https://via.placeholder.com/150";
                        }}
                      />
                    ) : (
                      <i className="fas fa-user-tie text-2xl"></i>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#007ACC]">{collaborator.name}</h3>
                    <p className="text-sm text-gray-600">{collaborator.title}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm font-medium mb-1 text-gray-700">
                    <i className="fas fa-university text-[#007ACC] mr-2"></i>
                    {collaborator.organization}
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    {collaborator.description}
                  </p>
                </div>
                
                <div className="border-t border-gray-100 pt-3 flex flex-wrap justify-between text-sm">
                  {collaborator.email && (
                    <a 
                      href={`mailto:${collaborator.email}`} 
                      className="flex items-center text-gray-600 hover:text-[#007ACC] mb-2 mr-4"
                    >
                      <i className="fas fa-envelope mr-2 text-[#007ACC]"></i>
                      Email
                    </a>
                  )}
                  
                  {collaborator.googleScholar && (
                    <a 
                      href={collaborator.googleScholar} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-600 hover:text-[#007ACC] mb-2 mr-4"
                    >
                      <i className="fas fa-graduation-cap mr-2 text-[#007ACC]"></i>
                      Google Scholar
                    </a>
                  )}
                  
                  <div className="flex items-center text-gray-600 mb-2">
                    <i className="fas fa-book mr-2 text-[#007ACC]"></i>
                    {collaborator.publications} ấn phẩm chung
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
