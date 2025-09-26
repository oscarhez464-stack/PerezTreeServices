import { motion } from 'framer-motion';
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      before: "https://images.pexels.com/photos/1367105/pexels-photo-1367105.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Large Oak Tree Removal",
      description: "Safely removed a 60-foot oak tree that was threatening the homeowner's roof."
    },
    {
      before: "https://images.pexels.com/photos/4484138/pexels-photo-4484138.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/4112236/pexels-photo-4112236.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Crown Thinning & Shaping",
      description: "Professional pruning to improve tree health and aesthetic appeal."
    },
    {
      before: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/6271020/pexels-photo-6271020.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Storm Cleanup & Recovery",
      description: "Emergency response after severe weather damaged multiple trees on the property."
    },
    {
      before: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Complete Stump Grinding",
      description: "Ground multiple stumps and restored the lawn to its original condition."
    },
    {
      before: "https://images.pexels.com/photos/4484138/pexels-photo-4484138.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/4112236/pexels-photo-4112236.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Hazardous Tree Assessment",
      description: "Identified and removed diseased maple tree before it could cause property damage."
    },
    {
      before: "https://images.pexels.com/photos/1367105/pexels-photo-1367105.jpeg?auto=compress&cs=tinysrgb&w=800",
      after: "https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Landscape Enhancement",
      description: "Selective tree removal and trimming to create better views and yard space."
    }
  ];

  const singleImages = [
    {
      url: "https://images.pexels.com/photos/4484138/pexels-photo-4484138.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Professional Tree Climbing",
      description: "Our certified arborists use safe climbing techniques for precision work."
    },
    {
      url: "https://images.pexels.com/photos/4112236/pexels-photo-4112236.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Precision Pruning",
      description: "Expert trimming to maintain tree health and structure."
    },
    {
      url: "https://images.pexels.com/photos/6271020/pexels-photo-6271020.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Stump Grinding Equipment",
      description: "State-of-the-art equipment for efficient stump removal."
    },
    {
      url: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Storm Damage Response",
      description: "Quick response to emergency tree situations."
    },
    {
      url: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Tree Health Assessment",
      description: "Thorough evaluation of tree condition and health."
    },
    {
      url: "https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Professional Results",
      description: "Clean, professional finish on every job we complete."
    }
  ];

  const allImages = [
    ...galleryImages.map((img, idx) => ({ ...img, type: 'before-after', index: idx })),
    ...singleImages.map((img, idx) => ({ ...img, type: 'single', index: idx + galleryImages.length }))
  ];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % allImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? allImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Work Gallery
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              See the quality and professionalism that sets Benigno Perez Tree Services apart. 
              From challenging removals to precision pruning, every project showcases our commitment to excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Before/After Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Before & After Transformations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our expert tree services transform properties throughout Louisville, creating safer, more beautiful landscapes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {galleryImages.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={project.before}
                      alt="Before"
                      className="w-full h-48 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => openLightbox(index)}
                    />
                    <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-semibold">
                      BEFORE
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={project.after}
                      alt="After"
                      className="w-full h-48 object-cover cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => openLightbox(index)}
                    />
                    <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                      AFTER
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Single Images Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Tree Care in Action
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team uses professional equipment and techniques to ensure every job is completed safely and efficiently.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {singleImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-64 object-cover cursor-pointer group-hover:scale-105 transition-transform duration-300"
                    onClick={() => openLightbox(index + galleryImages.length)}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{image.title}</h3>
                  <p className="text-gray-600">{image.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <X className="h-8 w-8" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            <div className="bg-white rounded-lg overflow-hidden">
              {allImages[selectedImage].type === 'before-after' ? (
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={(allImages[selectedImage] as any).before}
                      alt="Before"
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-semibold">
                      BEFORE
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={(allImages[selectedImage] as any).after}
                      alt="After"
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded text-sm font-semibold">
                      AFTER
                    </div>
                  </div>
                </div>
              ) : (
                <img
                  src={(allImages[selectedImage] as any).url}
                  alt={allImages[selectedImage].title}
                  className="w-full h-80 object-cover"
                />
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {allImages[selectedImage].title}
                </h3>
                <p className="text-gray-600">{allImages[selectedImage].description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Property?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Let us bring this level of professionalism and quality to your next tree service project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:5022202217"
                className="bg-white text-green-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors"
              >
                Call (502) 220-2217
              </a>
              <a
                href="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-800 transition-colors"
              >
                Get Free Estimate
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}