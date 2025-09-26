import { motion } from 'framer-motion';
import { Phone, Shield, Users, Award, Clock, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Every job begins with a comprehensive safety assessment. We never compromise on safety protocols."
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "As Louisville natives, we're committed to enhancing our community one property at a time."
    },
    {
      icon: Award,
      title: "Professional Excellence",
      description: "Our team consists of certified arborists with years of specialized tree care experience."
    },
    {
      icon: Clock,
      title: "Reliable Service",
      description: "We show up on time, complete work as promised, and stand behind our craftsmanship."
    }
  ];

  const teamStats = [
    { number: "15+", label: "Years Experience" },
    { number: "500+", label: "Properties Served" },
    { number: "24/7", label: "Emergency Response" },
    { number: "100%", label: "Satisfaction Rate" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About Benigno Perez Tree Services
            </h1>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Your trusted local tree care professionals, committed to enhancing Louisville's urban forest one property at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Founded with a passion for arboriculture and a commitment to community service, 
                  Benigno Perez Tree Services has been proudly serving Louisville and surrounding areas 
                  for over 15 years. What started as a small, family-owned operation has grown into 
                  one of the region's most trusted tree care companies.
                </p>
                <p>
                  Our founder, Benigno Perez, began his career in tree care with a simple philosophy: 
                  treat every property as if it were your own. This approach has earned us the trust 
                  of hundreds of homeowners and businesses throughout the Louisville metro area.
                </p>
                <p>
                  Today, we continue to uphold these same values while incorporating the latest 
                  techniques, equipment, and safety protocols in the industry. Our team of certified 
                  arborists brings decades of combined experience to every project, no matter the size.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.pexels.com/photos/4484138/pexels-photo-4484138.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional tree service team"
                className="rounded-lg shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-green-700 text-white p-6 rounded-lg shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm">Years Serving Louisville</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our core values guide every decision we make and every service we provide.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center"
              >
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Proven Track Record
            </h2>
            <p className="text-xl text-green-100">
              Numbers that speak to our commitment and expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {teamStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-green-100 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-8">
              <Heart className="h-8 w-8 text-green-700" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              To provide exceptional tree care services that enhance the beauty, safety, and value 
              of our community's properties while preserving and protecting Louisville's urban forest 
              for future generations. We are committed to delivering professional, reliable service 
              with integrity, safety, and environmental stewardship at the forefront of everything we do.
            </p>
            <div className="bg-green-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Why Choose Local?
              </h3>
              <p className="text-lg text-gray-700">
                As Louisville natives, we understand the unique challenges our local climate and 
                soil conditions present to trees. We're not just your tree service provider – 
                we're your neighbors, invested in the long-term health and beauty of our shared community.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications & Insurance */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Licensed, Insured & Certified
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your peace of mind is our priority. We maintain all necessary certifications, 
              licenses, and insurance to protect you and our team.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <Shield className="h-12 w-12 text-green-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fully Licensed</h3>
              <p className="text-gray-600">
                Licensed tree care professionals operating in compliance with all local and state regulations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <Award className="h-12 w-12 text-green-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">ISA Certified</h3>
              <p className="text-gray-600">
                Our arborists maintain certification from the International Society of Arboriculture.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <Shield className="h-12 w-12 text-green-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fully Insured</h3>
              <p className="text-gray-600">
                Comprehensive liability and workers' compensation coverage for your complete protection.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Experience the Difference
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Join hundreds of satisfied customers who trust Benigno Perez Tree Services 
              for all their tree care needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:5022202217"
                className="flex items-center justify-center space-x-2 bg-white text-green-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-50 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>(502) 220-2217</span>
              </a>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-green-700 transition-colors"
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