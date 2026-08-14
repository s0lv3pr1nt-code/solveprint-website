
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Photocopier Sales', href: '/sales' },
    { name: 'Rentals & Leasing', href: '/rentals' },
    { name: 'Service & Repairs', href: '/service' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/sales" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Photocopier Sales
                </Link>
              </li>
              <li>
                <Link to="/rentals" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Photocopier Rental
                </Link>
              </li>
              <li>
                <Link to="/photocopier-leasing" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Photocopier Leasing
                </Link>
              </li>
              <li>
                <Link to="/service" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Repair & Maintenance
                </Link>
              </li>
              <li>
                <Link to="/services/managed-print-services" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Managed Print Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Major Cities */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Major Cities</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/areas/london" className="text-gray-600 hover:text-blue-600 transition-colors">
                  London
                </Link>
              </li>
              <li>
                <Link to="/areas/birmingham" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Birmingham
                </Link>
              </li>
              <li>
                <Link to="/areas/manchester" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Manchester
                </Link>
              </li>
              <li>
                <Link to="/areas/bristol" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Bristol
                </Link>
              </li>
              <li>
                <Link to="/areas/edinburgh" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Edinburgh
                </Link>
              </li>
              <li>
                <Link to="/areas/liverpool" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Liverpool
                </Link>
              </li>
              <li>
                <Link to="/areas/sheffield" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Sheffield
                </Link>
              </li>
              <li>
                <Link to="/areas/glasgow" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Glasgow
                </Link>
              </li>
              <li>
                <Link to="/areas/leeds" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Leeds
                </Link>
              </li>
            </ul>
          </div>

          {/* London Areas */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">London Areas</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/areas/city-of-london" className="text-gray-600 hover:text-blue-600 transition-colors">
                  City of London
                </Link>
              </li>
              <li>
                <Link to="/areas/canary-wharf" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Canary Wharf
                </Link>
              </li>
              <li>
                <Link to="/areas/westminster" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Westminster
                </Link>
              </li>
              <li>
                <Link to="/areas/holborn" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Holborn
                </Link>
              </li>
              <li>
                <Link to="/areas/shoreditch" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Shoreditch
                </Link>
              </li>
              <li>
                <Link to="/areas/croydon" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Croydon
                </Link>
              </li>
              <li>
                <Link to="/areas/kingston" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Kingston
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
                  About SolvePrint
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/services/education" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Education Services
                </Link>
              </li>
              <li>
                <Link to="/solutions" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Business Solutions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2026 SolvePrint. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="/about" className="text-gray-400 hover:text-blue-400 text-sm transition-colors cursor-pointer">
                Privacy Policy
              </Link>
              <Link to="/about" className="text-gray-400 hover:text-blue-400 text-sm transition-colors cursor-pointer">
                Terms of Service
              </Link>
              <a href="https://readdy.ai/?origin=logo" className="text-gray-400 hover:text-blue-400 text-sm transition-colors cursor-pointer">
                .
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
