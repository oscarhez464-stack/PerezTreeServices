import { motion } from 'framer-motion';
import { Phone, Shield, Clock, Award, CheckCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Home() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const services = [
    {
      title: "Tree Removal",
      description: "Safe, professional removal of dangerous or unwanted trees with complete cleanup.",
      image: "https://images.pexels.com/photos/4484138/pexels-photo-4484138.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Tree Trimming & Pruning",
      description: "Expert pruning to enhance tree health, safety, and aesthetic appeal.",
      image: "https://images.pexels.com/photos/4112236/pexels-photo-4112236.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Stump Grinding",
      description: "Complete stump removal to reclaim your yard space and prevent regrowth.",
      image: "https://images.pexels.com/photos/6271020/pexels-photo-6271020.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Emergency Storm Cleanup",
      description: "24/7 emergency response for storm-damaged trees and debris removal.",
      image: "https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  const trustIndicators = [
    { icon: Shield, title: "Licensed & Insured", description: "Full liability and workers' compensation coverage" },
    { icon: Clock, title: "24/7 Emergency Service", description: "Available when you need us most" },
    { icon: Award, title: "Certified Arborists", description: "ISA certified professionals on every job" },
    { icon: CheckCircle, title: "100% Satisfaction", description: "Guaranteed quality workmanship" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Middletown, KY",
      rating: 5,
      text: "Benigno and his team did an incredible job removing a massive oak tree from our backyard. Professional, efficient, and cleaned up perfectly. Highly recommend!"
    },
    {
      name: "Mike Chen",
      location: "St. Matthews, KY", 
      rating: 5,
      text: "Called them for emergency storm cleanup after a tree fell on our driveway. They were there within 2 hours and had everything cleared quickly. Outstanding service!"
    },
    {
      name: "Lisa Rodriguez",
      location: "Highlands, KY",
      rating: 5,
      text: "The trimming work they did on our mature trees was exceptional. Very knowledgeable about tree health and took great care with our landscaping."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white py-20 lg:py-32">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/1367105/pexels-photo-1367105.jpeg?auto=compress&cs=tinysrgb&w=1600)' }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Trusted Tree Experts in Louisville, KY
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Professional tree care services you can count on. Licensed, insured, and locally owned.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-green-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors"
              >
                Request a Free Estimate
              </Link>
              <a
                href="tel:5022202217"
                className="flex items-center justify-center space-x-2 border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-800 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>(502) 220-2217</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Tree Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From routine maintenance to emergency storm cleanup, we provide comprehensive tree care services throughout Louisville and surrounding areas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow"
              >
                <div className="h-48 bg-cover bg-center group-hover:scale-105 transition-transform duration-300" 
                     style={{ backgroundImage: `url(${service.image})` }}>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link
                    to="/services"
                    className="text-green-700 font-semibold hover:text-green-800 transition-colors"
                  >
                    Learn More →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Benigno Perez Tree Services?
            </h2>
            <p className="text-xl text-gray-600">
              Peace of mind comes standard with every job
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustIndicators.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it
            </p>
          </motion.div>

          <div className="relative">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
            >
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-lg text-gray-600 mb-6 italic">
                "{testimonials[currentTestimonial].text}"
              </p>
              <h4 className="font-semibold text-gray-900">
                {testimonials[currentTestimonial].name}
              </h4>
              <p className="text-gray-500">
                {testimonials[currentTestimonial].location}
              </p>
            </motion.div>

            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentTestimonial === index ? 'bg-green-700' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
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
              Contact Louisville's premier tree service professionals today for your free estimate.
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
                Get Free Estimate Online
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}