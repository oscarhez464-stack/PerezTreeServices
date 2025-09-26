import { motion } from 'framer-motion';
import { Phone, TreePine, Scissors, Settings, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      icon: TreePine,
      title: "Tree Removal",
      description: "Safe, professional tree removal services for hazardous, diseased, or unwanted trees. We use industry-leading techniques and equipment to ensure complete safety for your property and family.",
      features: [
        "Hazardous tree assessment",
        "Complete debris cleanup",
        "Stump grinding available",
        "Insurance claim assistance"
      ],
      image: "https://images.pexels.com/photos/4484138/pexels-photo-4484138.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: Scissors,
      title: "Tree Trimming & Pruning",
      description: "Expert pruning services to maintain tree health, enhance appearance, and prevent potential hazards. Our certified arborists know exactly how to shape your trees for optimal growth.",
      features: [
        "Crown thinning and shaping",
        "Deadwood removal",
        "Structural pruning",
        "Vista clearing"
      ],
      image: "https://images.pexels.com/photos/4112236/pexels-photo-4112236.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: Settings,
      title: "Stump Grinding",
      description: "Complete stump removal to reclaim your yard space and prevent pest infestations. Our powerful grinding equipment removes stumps below ground level for a clean, finished look.",
      features: [
        "Below-grade grinding",
        "Complete root removal",
        "Site cleanup included",
        "Mulch or fill dirt options"
      ],
      image: "https://images.pexels.com/photos/6271020/pexels-photo-6271020.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: Zap,
      title: "Emergency Storm Cleanup",
      description: "24/7 emergency response for storm-damaged trees and debris. When severe weather strikes, we're ready to restore safety and accessibility to your property immediately.",
      features: [
        "24/7 emergency response",
        "Insurance documentation",
        "Priority safety clearing",
        "Complete debris removal"
      ],
      image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      icon: TreePine,
      title: "Tree Planting & Consultation",
      description: "Expert tree selection and planting services to enhance your landscape. We help you choose the right trees for your soil, climate, and aesthetic goals.",
      features: [
        "Species selection guidance",
        "Proper planting techniques",
        "Site preparation",
        "Care instructions included"
      ],
      image: "https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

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
              Professional Tree Services in Louisville, KY
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              From routine maintenance to emergency storm cleanup, we provide comprehensive tree care services with the expertise and equipment you can trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:5022202217"
                className="flex items-center justify-center space-x-2 bg-white text-green-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>(502) 220-2217</span>
              </a>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-800 transition-colors"
              >
                Get Free Estimate
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Tree Care Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our certified arborists provide expert tree care services tailored to the unique needs of Louisville's climate and tree species.
            </p>
          </motion.div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center mb-6">
                    <div className="bg-green-100 p-3 rounded-full mr-4">
                      <service.icon className="h-8 w-8 text-green-700" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/contact"
                      className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800 transition-colors font-semibold text-center"
                    >
                      Request Estimate
                    </Link>
                    <a
                      href="tel:5022202217"
                      className="border-2 border-green-700 text-green-700 px-6 py-3 rounded-lg hover:bg-green-700 hover:text-white transition-colors font-semibold text-center"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div 
                    className="h-80 bg-cover bg-center rounded-lg shadow-lg"
                    style={{ backgroundImage: `url(${service.image})` }}
                  ></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Serving All of Louisville Metro
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We proudly serve Louisville and surrounding communities with professional tree care services. No job is too big or too small for our experienced team.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-700">
              <div>Louisville</div>
              <div>St. Matthews</div>
              <div>Middletown</div>
              <div>Highlands</div>
              <div>Jeffersontown</div>
              <div>Lyndon</div>
              <div>Prospect</div>
              <div>Anchorage</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Contact us today for your free, no-obligation estimate. Our friendly team is ready to help with all your tree care needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:5022202217"
                className="flex items-center justify-center space-x-2 bg-white text-green-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>(502) 220-2217</span>
              </a>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-800 transition-colors"
              >
                Get Free Estimate
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}