import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const AboutPage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'About SolvePrint - London Photocopier & Printer Specialists | Expert Team';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Learn about SolvePrint London - local photocopier specialists serving 500+ businesses. Expert team, certified engineers, 15+ years experience in office technology solutions.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'about solveprint, london photocopier company, office equipment specialists, konica minolta partner');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About SolvePrint",
      "description": "Learn about SolvePrint London - local photocopier specialists serving 500+ businesses",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/about`,
      "mainEntity": {
        "@type": "Organization",
        "name": "SolvePrint",
        "foundingDate": "2018",
        "numberOfEmployees": "15",
        "description": "Local independent Konica Minolta partner providing photocopier sales, rental, and repair services",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Business Park Way",
          "addressLocality": "London",
          "postalCode": "SW1A 1AA",
          "addressCountry": "GB"
        }
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const values = [
    {
      icon: 'ri-map-pin-line',
      title: 'Truly Local',
      description: 'Based in London, for London. No call centres, just local experts who understand your business.'
    },
    {
      icon: 'ri-user-star-line',
      title: 'Expert Knowledge',
      description: 'Certified Konica Minolta specialists with years of experience in office technology.'
    },
    {
      icon: 'ri-heart-line',
      title: 'Customer First',
      description: 'Every decision we make is based on what\'s best for our customers.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Reliable Service',
      description: 'We guarantee our response times and stand behind our work.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Mobile First */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            About SolvePrint
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Local experts providing smart office solutions with Konica Minolta technology
          </p>
        </div>
      </section>

      {/* Our Story - Mobile Optimized */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-700">
                <p className="text-base sm:text-lg">
                  SolvePrint was founded in 2018 with a simple belief: London businesses deserve better than generic printing solutions from distant national companies.
                </p>
                <p className="text-sm sm:text-base">
                  As a local, independent Konica Minolta partner, we combine the reliability and innovation of world-class equipment with the personal service that only a truly local company can provide.
                </p>
                <p className="text-sm sm:text-base">
                  Our team of certified engineers and sales specialists understand the unique challenges facing London businesses - from space constraints to the need for rapid response when equipment fails.
                </p>
                <p className="text-sm sm:text-base">
                  Today, we serve over 500 businesses across Greater London, from startups in Shoreditch to corporations in Canary Wharf.
                </p>
              </div>
            </div>
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=Modern%20London%20office%20building%20exterior%20with%20SolvePrint%20signage%2C%20professional%20business%20environment%2C%20contemporary%20architecture%2C%20bright%20daylight%2C%20clean%20corporate%20photography%20style&width=600&height=500&seq=office-building&orientation=landscape"
                alt="SolvePrint Office"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover object-top rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do at SolvePrint
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-customer-service-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Customer First</h3>
              <p className="text-gray-600">
                Your success is our priority. We listen, understand, and deliver solutions that exceed expectations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-shield-check-line text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Reliability</h3>
              <p className="text-gray-600">
                Dependable service you can count on. We're here when you need us, with solutions that work.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-lightbulb-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600">
                Staying ahead with the latest technology and creative solutions for modern business challenges.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-hand-heart-line text-2xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Integrity</h3>
              <p className="text-gray-600">
                Honest, transparent business practices. We do what we say and stand behind our work.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-rocket-line text-2xl text-red-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600">
                Continuous improvement in everything we do. Quality service, quality products, quality results.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-team-line text-2xl text-teal-600"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Partnership</h3>
              <p className="text-gray-600">
                Building long-term relationships. We're not just a vendor – we're your trusted technology partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area - Mobile Optimized */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our Service Area</h2>
              <p className="text-lg text-gray-600 mb-8">
                We provide on-site service to all of Greater London and the Home Counties.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Central London</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li>• City of London</li>
                    <li>• Westminster</li>
                    <li>• Camden</li>
                    <li>• Islington</li>
                    <li>• Southwark</li>
                    <li>• Tower Hamlets</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Greater London</h4>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li>• All London Boroughs (M25)</li>
                    <li>• Surrey</li>
                    <li>• Kent</li>
                    <li>• Essex</li>
                    <li>• Hertfordshire</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8 bg-blue-100 rounded-2xl p-6">
                <h4 className="font-semibold text-blue-900 mb-2">Response Time Guarantee</h4>
                <p className="text-blue-800 text-sm">4-hour response time across all service areas during business hours</p>
              </div>
            </div>
            
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=London%20map%20showing%20service%20areas%20with%20professional%20business%20overlay%2C%20modern%20digital%20map%20interface%2C%20blue%20and%20white%20color%20scheme%2C%20clean%20corporate%20design%2C%20geographic%20coverage%20visualization&width=600&height=500&seq=service-map&orientation=landscape"
                alt="SolvePrint Service Areas"
                className="w-full h-64 sm:h-80 lg:h-96 object-cover object-top rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Experience the SolvePrint Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of satisfied customers across London who trust us with their printing needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Get Your Free Quote
            </Link>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap inline-block"
            >
              Call: 07743730963
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
