
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isAreasOpen, setIsAreasOpen] = useState(false);
  const location = useLocation();

  // Close all menus when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsAreasOpen(false);
  }, [location.pathname]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        setIsServicesOpen(false);
        setIsAreasOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsServicesOpen(false);
    setIsAreasOpen(false);
  };

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen);
  };

  const toggleAreas = () => {
    setIsAreasOpen(!isAreasOpen);
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
    setIsAreasOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2" onClick={closeAllMenus}>
            <img
              src="https://static.readdy.ai/image/f15526e75951620ae140ea44a14d8a91/d89d940ac43f41ac1ad9cb91b82fc41f.png"
              alt="SolvePrint"
              className="h-20 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-green-500 transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-green-500 transition-colors">
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-gray-700 hover:text-green-500 transition-colors flex items-center space-x-1">
                <span>Services</span>
                <i className="ri-arrow-down-s-line text-sm"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="p-6">
                  <div className="grid grid-cols-1 gap-4">
                    <Link to="/services" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-settings-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">All Services</div>
                        <div className="text-sm text-gray-600">Complete service overview</div>
                      </div>
                    </Link>

                    <Link to="/services/repair" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-tools-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Repair Services</div>
                        <div className="text-sm text-gray-600">Expert repair solutions</div>
                      </div>
                    </Link>

                    <Link to="/services/maintenance" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-settings-2-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Maintenance</div>
                        <div className="text-sm text-gray-600">Preventive maintenance plans</div>
                      </div>
                    </Link>

                    <Link to="/services/installation" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-hammer-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Installation</div>
                        <div className="text-sm text-gray-600">Professional setup services</div>
                      </div>
                    </Link>

                    <Link to="/services/support" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-customer-service-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Support</div>
                        <div className="text-sm text-gray-600">Technical support &amp; training</div>
                      </div>
                    </Link>

                    <Link to="/services/education" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-graduation-cap-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Education Solutions</div>
                        <div className="text-sm text-gray-600">Schools &amp; education printing</div>
                      </div>
                    </Link>

                    <Link to="/services/document-management" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-file-text-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Document Management</div>
                        <div className="text-sm text-gray-600">Digital workflow solutions</div>
                      </div>
                    </Link>

                    <Link to="/services/papercut" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-printer-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">PaperCut Solutions</div>
                        <div className="text-sm text-gray-600">Print tracking &amp; management</div>
                      </div>
                    </Link>

                    <Link
                      to="/services/managed-print-services"
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <i className="ri-bar-chart-line text-green-500"></i>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Managed Print Services</div>
                        <div className="text-sm text-gray-600">Complete print management</div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Areas Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-green-500 transition-colors cursor-pointer whitespace-nowrap">
                <span>Areas</span>
                <i className="ri-arrow-down-s-line text-sm"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 max-h-96 overflow-y-auto">
                <div className="p-4">
                  <div className="grid grid-cols-2 gap-2">
                    <h3 className="col-span-2 font-semibold text-gray-900 mb-3 text-sm">Major UK Cities</h3>
                    <Link
                      to="/areas/london"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      London
                    </Link>
                    <Link
                      to="/areas/birmingham"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Birmingham
                    </Link>
                    <Link
                      to="/areas/manchester"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Manchester
                    </Link>
                    <Link
                      to="/areas/bristol"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Bristol
                    </Link>
                    <Link
                      to="/areas/edinburgh"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Edinburgh
                    </Link>
                    <Link
                      to="/areas/liverpool"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Liverpool
                    </Link>
                    <Link
                      to="/areas/sheffield"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Sheffield
                    </Link>
                    <Link
                      to="/areas/glasgow"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Glasgow
                    </Link>
                    <Link
                      to="/areas/leeds"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Leeds
                    </Link>

                    <h3 className="col-span-2 font-semibold text-gray-900 mb-3 mt-4 text-sm border-t pt-3">
                      London Areas
                    </h3>
                    <Link
                      to="/areas/barnet"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Barnet
                    </Link>
                    <Link
                      to="/areas/canary-wharf"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Canary Wharf
                    </Link>
                    <Link
                      to="/areas/city-of-london"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      City of London
                    </Link>
                    <Link
                      to="/areas/croydon"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Croydon
                    </Link>
                    <Link
                      to="/areas/harrow"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Harrow
                    </Link>
                    <Link
                      to="/areas/holborn"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Holborn
                    </Link>
                    <Link
                      to="/areas/kingston"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Kingston
                    </Link>
                    <Link
                      to="/areas/lambeth"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Lambeth
                    </Link>
                    <Link
                      to="/areas/london-bridge"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      London Bridge
                    </Link>
                    <Link
                      to="/areas/newham"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Newham
                    </Link>
                    <Link
                      to="/areas/redbridge"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Redbridge
                    </Link>
                    <Link
                      to="/areas/shoreditch"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Shoreditch
                    </Link>
                    <Link
                      to="/areas/wandsworth"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Wandsworth
                    </Link>
                    <Link
                      to="/areas/westminster"
                      className="block px-3 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 rounded-lg transition-colors"
                    >
                      Westminster
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/sales" className="text-gray-700 hover:text-green-500 transition-colors">
              Sales
            </Link>
            <Link to="/rentals" className="text-gray-700 hover:text-green-500 transition-colors">
              Rentals
            </Link>
            <Link to="/photocopier-leasing" className="text-gray-700 hover:text-green-500 transition-colors">
              Leasing
            </Link>
            <Link to="/solutions" className="text-gray-700 hover:text-green-500 transition-colors">
              Solutions
            </Link>
          </nav>

          {/* Mobile menu button - Enhanced visibility with 3-line hamburger */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition-colors cursor-pointer border border-gray-300 bg-white shadow-sm"
            aria-label="Toggle mobile menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <i className="ri-close-line text-2xl"></i>
            ) : (
              <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
                <div className="w-5 h-0.5 bg-gray-700 rounded"></div>
                <div className="w-5 h-0.5 bg-gray-700 rounded"></div>
                <div className="w-5 h-0.5 bg-gray-700 rounded"></div>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Enhanced with better styling */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-6 space-y-4 max-h-screen overflow-y-auto">
            <Link
              to="/"
              className="block py-3 text-gray-700 hover:text-green-600 font-medium transition-colors border-b border-gray-100"
              onClick={closeAllMenus}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block py-3 text-gray-700 hover:text-green-600 font-medium transition-colors border-b border-gray-100"
              onClick={closeAllMenus}
            >
              About
            </Link>

            {/* Mobile Services Menu */}
            <div className="border-b border-gray-100">
              <button
                onClick={toggleServices}
                className="flex items-center justify-between w-full py-3 text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                <span>Services</span>
                <i
                  className={`ri-arrow-down-s-line transition-transform duration-200 ${
                    isServicesOpen ? 'rotate-180' : ''
                  }`}
                ></i>
              </button>
              {isServicesOpen && (
                <div className="ml-4 mt-2 space-y-2 pb-4">
                  <Link
                    to="/services"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    All Services
                  </Link>
                  <Link
                    to="/services/repair"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Repair Services
                  </Link>
                  <Link
                    to="/services/maintenance"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Maintenance
                  </Link>
                  <Link
                    to="/services/installation"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Installation
                  </Link>
                  <Link
                    to="/services/support"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Support
                  </Link>
                  <Link
                    to="/services/education"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Education Solutions
                  </Link>
                  <Link
                    to="/services/document-management"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Document Management
                  </Link>
                  <Link
                    to="/services/papercut"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    PaperCut MF
                  </Link>
                  <Link
                    to="/services/managed-print-services"
                    className="block py-2 text-gray-600 hover:text-green-600 transition-colors"
                    onClick={closeAllMenus}
                  >
                    Managed Print Services
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Areas Menu */}
            <div className="border-b border-gray-100">
              <button
                onClick={toggleAreas}
                className="flex items-center justify-between w-full py-3 text-gray-700 hover:text-green-600 font-medium transition-colors"
              >
                <span>Areas</span>
                <i
                  className={`ri-arrow-down-s-line transition-transform duration-200 ${
                    isAreasOpen ? 'rotate-180' : ''
                  }`}
                ></i>
              </button>
              {isAreasOpen && (
                <div className="ml-4 mt-2 space-y-2 max-h-64 overflow-y-auto pb-4">
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Major UK Cities</h4>
                    <Link
                      to="/areas/london"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      London
                    </Link>
                    <Link
                      to="/areas/birmingham"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Birmingham
                    </Link>
                    <Link
                      to="/areas/manchester"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Manchester
                    </Link>
                    <Link
                      to="/areas/bristol"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Bristol
                    </Link>
                    <Link
                      to="/areas/edinburgh"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Edinburgh
                    </Link>
                    <Link
                      to="/areas/liverpool"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Liverpool
                    </Link>
                    <Link
                      to="/areas/sheffield"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Sheffield
                    </Link>
                    <Link
                      to="/areas/glasgow"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Glasgow
                    </Link>
                    <Link
                      to="/areas/leeds"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Leeds
                    </Link>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">London Areas</h4>
                    <Link
                      to="/areas/city-of-london"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      City of London
                    </Link>
                    <Link
                      to="/areas/canary-wharf"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Canary Wharf
                    </Link>
                    <Link
                      to="/areas/westminster"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Westminster
                    </Link>
                    <Link
                      to="/areas/holborn"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Holborn
                    </Link>
                    <Link
                      to="/areas/shoreditch"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Shoreditch
                    </Link>
                    <Link
                      to="/areas/london-bridge"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      London Bridge
                    </Link>
                    <Link
                      to="/areas/barnet"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Barnet
                    </Link>
                    <Link
                      to="/areas/croydon"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Croydon
                    </Link>
                    <Link
                      to="/areas/redbridge"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Redbridge
                    </Link>
                    <Link
                      to="/areas/wandsworth"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Wandsworth
                    </Link>
                    <Link
                      to="/areas/harrow"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Harrow
                    </Link>
                    <Link
                      to="/areas/kingston"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Kingston
                    </Link>
                    <Link
                      to="/areas/lambeth"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Lambeth
                    </Link>
                    <Link
                      to="/areas/newham"
                      className="block py-1 text-gray-600 hover:text-green-600 transition-colors"
                      onClick={closeAllMenus}
                    >
                      Newham
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/sales"
              className="block py-3 text-gray-700 hover:text-green-600 font-medium transition-colors border-b border-gray-100"
              onClick={closeAllMenus}
            >
              Sales
            </Link>
            <Link
              to="/rentals"
              className="block py-3 text-gray-700 hover:text-green-600 font-medium transition-colors border-b border-gray-100"
              onClick={closeAllMenus}
            >
              Rentals
            </Link>
            <Link
              to="/photocopier-leasing"
              className="block py-3 text-gray-700 hover:text-green-600 font-medium transition-colors border-b border-gray-100"
              onClick={closeAllMenus}
            >
              Leasing
            </Link>
            <Link
              to="/solutions"
              className="block py-3 text-gray-700 hover:text-green-600 font-medium transition-colors"
              onClick={closeAllMenus}
            >
              Solutions
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
