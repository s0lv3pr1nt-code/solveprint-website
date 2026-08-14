
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, Phone, Mail, ShoppingCart, Calendar, Settings, Wrench, Monitor } from 'lucide-react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const HomePage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'SolvePrint - Professional Photocopier Sales, Rental & Repair Services UK';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional photocopier sales, rental, leasing and repair services across the UK. Same-day response, expert technicians, competitive prices. Call for free quote.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier sales, printer rental, copier repair, office equipment, managed print services');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "SolvePrint",
      "description": "Professional photocopier sales, rental, leasing and repair services across the UK",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/`,
      "telephone": "07743730963",
      "email": "info@solveprint.co.uk",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Business Park Way",
        "addressLocality": "London",
        "postalCode": "SW1A 1AA",
        "addressCountry": "GB"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 51.5074,
        "longitude": -0.1278
      },
      "openingHours": "Mo-Fr 08:30-17:30",
      "serviceArea": {
        "@type": "GeoCircle",
        "geoMidpoint": {
          "@type": "GeoCoordinates",
          "latitude": 51.5074,
          "longitude": -0.1278
        },
        "geoRadius": "50000"
      },
      "services": [
        "Photocopier Sales",
        "Printer Rental",
        "Copier Repair",
        "Managed Print Services",
        "Equipment Leasing"
      ]
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > 500) return;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d407q6e57099chcag320', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('Thank you! We\'ll contact you within 24 hours.');
        setFormData({ fullName: '', companyName: '', email: '', phone: '', inquiryType: '', message: '' });
      } else {
        setSubmitStatus('Something went wrong. Please try again or call us directly.');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('Something went wrong. Please try again or call us directly.');
    }

    setIsSubmitting(false);
  };

  const featuredProducts = [
    {
      name: 'bizhub C3110',
      image: 'https://static.readdy.ai/image/f15526e75951620ae140ea44a14d8a91/d011466080fa090caa495a0a542fa2a3.jpeg',
      specs: 'A4 Colour Desktop • 31ppm • Compact'
    },
    {
      name: 'bizhub C251i',
      image: 'https://static.readdy.ai/image/f15526e75951620ae140ea44a14d8a91/9c0c0782bc35776cfeb9d2741a4e2afe.webp',
      specs: 'A3 Colour MFP • 25ppm • Touch Screen'
    },
    {
      name: 'bizhub 4050',
      image: 'https://static.readdy.ai/image/f15526e75951620ae140ea44a14d8a91/87d33ad8df87e77a950a19295de22070.webp',
      specs: 'A4 Mono Desktop • 40ppm • High Speed'
    },
    {
      name: 'bizhub C458',
      image: 'https://static.readdy.ai/image/f15526e75951620ae140ea44a14d8a91/fe046c2dfc1100594fe639a13e168ddc.jpeg',
      specs: 'A3 Colour MFP • 45ppm • High Volume'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Modern%20London%20office%20environment%20with%20professional%20photocopiers%20and%20multifunction%20printers%2C%20clean%20corporate%20workspace%2C%20natural%20lighting%2C%20contemporary%20business%20setting%2C%20professional%20photography%20style&width=1920&height=1080&seq=hero-bg&orientation=landscape')`
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            SolvePrint
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            London's Premier Photocopier & Printer Specialists
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Expert sales, leasing, repairs & maintenance for businesses across Greater London
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:07743730963"
              className="bg-green-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-600 transition-all cursor-pointer whitespace-nowrap"
            >
              Call Now: 07743730963
            </a>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all cursor-pointer whitespace-nowrap"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Bar */}
      <section className="bg-green-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-gift-line text-3xl"></i>
              </div>
              <div>
                <h3 className="font-bold text-lg">FREE COPIERS FOR QUALIFYING SCHOOLS</h3>
                <p className="text-green-100 text-sm">No upfront costs • Full maintenance included • Educational discounts</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Check Eligibility
            </Link>
          </div>
        </div>
      </section>

      {/* Business Promotional Bar */}
      <section className="bg-blue-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-printer-line text-3xl"></i>
              </div>
              <div>
                <h3 className="font-bold text-lg">FREE OFFICE EQUIPMENT FOR QUALIFYING BUSINESSES</h3>
                <p className="text-blue-100 text-sm">Zero upfront investment • Complete service package • Professional installation</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Check If You Qualify
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Mobile Cards */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Konica Minolta Solutions
            </h2>
            <p className="text-lg text-gray-600">
              Professional equipment trusted by businesses worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-product-shop>
            {featuredProducts.map((product, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{product.specs}</p>
                  <Link
                    to="/contact"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-medium transition-colors cursor-pointer whitespace-nowrap text-center block"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SolvePrint Section */}
      <section className="relative py-16 px-4 bg-white overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-gray-100 rounded-full -translate-x-48 -translate-y-48"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-gray-100 rounded-full translate-x-40 translate-y-40"></div>
          <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-gray-100 rounded-full"></div>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-2xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-black">
                Switch to Us – Photocopier Leasing &amp;Printer Rental Solutions
              </h2>
              <div className="max-w-4xl mx-auto space-y-6 text-lg text-black leading-relaxed">
                <p>
                  <strong>Are you unhappy with your existing photocopier contract or leasing agreement? We can help!</strong>
                </p>
                <p>
                  If you are not satisfied with your existing provider, perhaps we can help.
                </p>
                <p>
                  .
                </p>
              </div>
            </div>

            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-8 mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold mb-6 text-center text-black">
                Why Switch to SolvePrint?
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {[
                  'Unhappy with your current lease provider?',
                  'Stuck in an expensive or restrictive contract?',
                  'Want to update your printers or copiers but locked in?',
                  'Paying too much for your current service?',
                  'Looking for faster response times and better reliability?'
                ].map((question, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-black font-medium">{question}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-xl font-bold text-black mt-6">
                If you answered YES, SolvePrint is your trusted local photocopier leasing specialist.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link
                to="/contact"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                Switch to Us Today
              </Link>
              <Link
                to="/contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                Get Honest Contract Advice
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/25 transition-all">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-black mb-2">Leasing &amp; Rentals</h4>
                <p className="text-black text-sm">Flexible lease terms, short or long term</p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/25 transition-all">
                <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-black mb-2">Managed Print Services</h4>
                <p className="text-black text-sm">Efficiency and cost control for offices</p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/25 transition-all">
                <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-black mb-2">Copier &amp; Printer Repairs</h4>
                <p className="text-black text-sm">Fast onsite response across London</p>
              </div>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/25 transition-all">
                <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Monitor className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-black mb-2">IT &amp; Scanning Services</h4>
                <p className="text-black text-sm">Integration with your business workflow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid - Mobile Optimized */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Office Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From sales to service, we provide intelligent solutions for your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Equipment Sales</h3>
              <p className="text-gray-600 mb-6 text-center">
                Latest Konica Minolta multifunction printers and copiers
              </p>
              <div className="text-center">
                <Link
                  to="/sales"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap inline-block"
                >
                  View Products
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Flexible Leasing</h3>
              <p className="text-gray-600 mb-6 text-center">
                All-inclusive rental plans with maintenance and support
              </p>
              <div className="text-center">
                <Link
                  to="/rentals"
                  className="bg-green-600 hover:bg-green-7 0 text-white px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap inline-block"
                >
                  Leasing Options
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Wrench className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Expert Service</h3>
              <p className="text-gray-600 mb-6 text-center">
                Fast repairs and maintenance by certified technicians
              </p>
              <div className="text-center">
                <Link
                  to="/service"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap inline-block"
                >
                  Book Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA - Mobile Optimized */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Upgrade Your Office?
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-8">
            Contact our experts for personalized recommendations
          </p>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl max-w-2xl mx-auto" data-readdy-form id="contact-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Full Name"
              />
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Company Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Phone Number"
              />
            </div>

            <div className="mb-6">
              <select
                name="inquiryType"
                value={formData.inquiryType}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Select Service Type</option>
                <option value="sales">Equipment Sales</option>
                <option value="leasing">Leasing & Rentals</option>
                <option value="repair">Repair Service</option>
                <option value="maintenance">Maintenance Contract</option>
                <option value="consultation">Free Consultation</option>
              </select>
            </div>

            <div className="mb-6">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={4}
                maxLength={500}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                placeholder="Tell us about your requirements..."
              ></textarea>
              <div className="text-right text-xs text-gray-5    00 mt-1">
                {formData.message.length}/500 characters
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Sending...' : 'Get Free Quote'}
            </button>

            {submitStatus && (
              <div className={`mt-4 p-4 rounded-xl text-center ${
                submitStatus.includes('Thank you') 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {submitStatus}
              </div>
            )}
          </form>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8">
            <div className="flex items-center text-white">
              <div className="w-6 h-6 flex items-center justify-center mr-3">
                <Phone className="w-5 h-5" />
              </div>
              <span className="font-semibold">Call: 07743730963</span>
            </div>
            <div className="flex items-center text-white">
              <div className="w-6 h-6 flex items-center justify-center mr-3">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-semibold">info@solveprint.co.uk</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
