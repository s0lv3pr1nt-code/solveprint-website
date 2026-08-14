
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const ServicesPage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'Office Print Services London - Complete Solutions | SolvePrint';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Complete office print services in London. Managed print, document management, installation, maintenance. Professional solutions for all business sizes.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'office print services london, managed print services, document management, print solutions');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Complete Office Print Services",
      "description": "Comprehensive office print services and solutions for London businesses",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/services`,
      "provider": {
        "@type": "LocalBusiness",
        "name": "SolvePrint",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "London",
          "addressCountry": "GB"
        }
      },
      "serviceType": "Business Services",
      "areaServed": {
        "@type": "City",
        "name": "London"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Print Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Managed Print Services",
              "description": "Complete print management solutions"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Document Management",
              "description": "Digital document workflow solutions"
            }
          }
        ]
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const services = [
    {
      title: 'Repair Services',
      description: 'Expert repair services by certified Konica Minolta technicians with 4-hour response guarantee.',
      icon: 'ri-tools-line',
      link: '/services/repair',
      features: ['4-Hour Response', 'Certified Engineers', 'Genuine Parts', 'Service Guarantee']
    },
    {
      title: 'Maintenance Services',
      description: 'Preventive maintenance to keep your equipment running smoothly and avoid costly breakdowns.',
      icon: 'ri-settings-3-line',
      link: '/services/maintenance',
      features: ['Regular Inspections', 'Preventive Care', 'Performance Optimization', 'Extended Lifespan']
    },
    {
      title: 'Installation Services',
      description: 'Professional installation and setup of new copiers and printers with full configuration.',
      icon: 'ri-hammer-line',
      link: '/services/installation',
      features: ['Professional Setup', 'Network Configuration', 'User Training', 'Testing & Validation']
    },
    {
      title: 'Support Services',
      description: 'Ongoing technical support and assistance to maximize your equipment productivity.',
      icon: 'ri-customer-service-2-line',
      link: '/services/support',
      features: ['Remote Support', 'Phone Assistance', 'Email Support', 'User Training']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Comprehensive copier and printer services across London - from emergency repairs to preventive maintenance
          </p>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="bg-orange-500 py-4 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-2 sm:mb-0">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-alarm-warning-line text-2xl"></i>
              </div>
              <span className="font-semibold">EMERGENCY SERVICE AVAILABLE</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <span className="text-sm">4-Hour Response Guaranteed</span>
              <a href="tel:07743730963" className="font-bold hover:underline cursor-pointer">
                07743730963
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Service Solutions
            </h2>
            <p className="text-lg text-gray-600">
              Professional services to keep your business running smoothly
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className={`${service.icon} text-2xl text-blue-600`}></i>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-4 h-4 flex items-center justify-center">
                            <i className="ri-check-line text-green-600 text-sm"></i>
                          </div>
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      to={service.link}
                      className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Learn More</span>
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-arrow-right-line"></i>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Solve<span className="text-orange-500">Print</span> London?
            </h2>
            <p className="text-xl text-gray-600">
              Your trusted partner for all printing and document management needs
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-time-line text-2xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Response</h3>
              <p className="text-gray-600 text-sm">4-hour guaranteed response across London</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-user-star-line text-2xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600 text-sm">Certified Konica Minolta technicians</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-shield-check-line text-2xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Guaranteed Work</h3>
              <p className="text-gray-600 text-sm">All services backed by warranty</p>
            </div>

            <div className="bg-white rounded-2xl p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-phone-line text-2xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Emergency support when you need it</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Need Service Today?
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-8">
            Contact us now for immediate assistance or to schedule your service
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="tel:07743730963"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Call Now: 07743730963
            </a>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
