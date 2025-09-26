import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, TreePine } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <TreePine className="h-8 w-8 text-green-700" />
              <span className="text-xl font-bold text-green-800">Benigno Perez Tree Services</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-gray-700 hover:text-green-700 transition-colors font-medium ${
                    location.pathname === item.path ? 'text-green-700 border-b-2 border-green-700' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Contact Info & CTA */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="tel:5022202217"
                className="flex items-center space-x-2 text-green-700 hover:text-green-800 font-semibold"
              >
                <Phone className="h-4 w-4" />
                <span>(502) 220-2217</span>
              </a>
              <Link
                to="/contact"
                className="bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800 transition-colors font-semibold"
              >
                Get Free Estimate
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-200"
            >
              <div className="px-4 py-4 space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block text-gray-700 hover:text-green-700 transition-colors font-medium ${
                      location.pathname === item.path ? 'text-green-700' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="border-t border-gray-200 pt-4">
                  <a
                    href="tel:5022202217"
                    className="flex items-center space-x-2 text-green-700 hover:text-green-800 font-semibold mb-3"
                  >
                    <Phone className="h-4 w-4" />
                    <span>(502) 220-2217</span>
                  </a>
                  <Link
                    to="/contact"
                    className="block w-full bg-green-700 text-white text-center px-6 py-2 rounded-lg hover:bg-green-800 transition-colors font-semibold"
                  >
                    Get Free Estimate
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-green-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TreePine className="h-6 w-6" />
                <span className="text-lg font-bold">Benigno Perez Tree Services</span>
              </div>
              <p className="text-green-100 mb-4">
                Professional tree care services in Louisville, KY. Licensed, insured, and committed to excellence.
              </p>
              <p className="text-green-100">
                6007 Summer Creek Dr<br />
                Louisville, KY 40272
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-green-100">
                <li>Tree Removal</li>
                <li>Tree Trimming & Pruning</li>
                <li>Stump Grinding</li>
                <li>Emergency Storm Cleanup</li>
                <li>Tree Planting & Consultation</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-2 text-green-100">
                <p className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <a href="tel:5022202217" className="hover:text-white">(502) 220-2217</a>
                </p>
                <p>24/7 Emergency Service</p>
                <p>Licensed & Insured</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-100">
            <p>&copy; 2025 Benigno Perez Tree Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}