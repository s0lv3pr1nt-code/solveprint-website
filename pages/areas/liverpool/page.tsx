import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const LiverpoolPage = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    service_type: '',
    equipment_type: '',
    urgency_level: '',
    location_details: '',
    current_issues: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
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
        setSubmitStatus(
          "Thank you! We'll contact you within 2 hours to discuss your Liverpool photocopier requirements."
        );
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          service_type: '',
          equipment_type: '',
          urgency_level: '',
          location_details: '',
          current_issues: '',
          requirements: ''
        });
      } else {
        setSubmitStatus(
          'Something went wrong. Please try again or call us directly.'
        );
      }
    } catch (error) {
      setSubmitStatus(
        'Something went wrong. Please try again or call us directly.'
      );
    }

    setIsSubmitting(false);
  };

  const liverpoolServices = [
    {
      title: 'Liverpool City Centre',
      description: 'Premium photocopier sales and rental services for businesses in Liverpool\'s vibrant city centre and commercial district.',
      features: ['Same-day delivery', 'City centre access', 'Business support', 'Flexible contracts'],
      icon: 'ri-building-line',
      image: 'https://readdy.ai/api/search-image?query=Liverpool%20city%20centre%20business%20district%20with%20modern%20office%20buildings%2C%20professional%20photocopier%20equipment%20in%20corporate%20office%2C%20Merseyside%20commercial%20environment&width=400&height=300&seq=liverpool1&orientation=landscape'
    },
    {
      title: 'Liverpool Waterfront',
      description: 'Specialized photocopier solutions for businesses in the historic Albert Dock and waterfront business areas.',
      features: ['Waterfront access', 'Heritage buildings', 'Tourism support', 'Creative services'],
      icon: 'ri-ship-line',
      image: 'https://readdy.ai/api/search-image?query=Liverpool%20waterfront%20Albert%20Dock%20office%20with%20professional%20photocopier%20equipment%2C%20historic%20maritime%20environment%2C%20Mersey%20waterfront%20business%20with%20printing%20solutions&width=400&height=300&seq=liverpool2&orientation=landscape'
    },
    {
      title: 'Liverpool Knowledge Quarter',
      description: 'Advanced photocopier services for universities, hospitals and research institutions in Liverpool\'s innovation district.',
      features: ['Academic support', 'Research printing', 'Healthcare compliance', 'Educational pricing'],
      icon: 'ri-graduation-cap-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20university%20office%20in%20Liverpool%20Knowledge%20Quarter%20with%20high-tech%20photocopier%20equipment%2C%20academic%20environment%2C%20research%20facility%20with%20advanced%20printing%20technology&width=400&height=300&seq=liverpool3&orientation=landscape'
    },
    {
      title: 'Merseyside Business Parks',
      description: 'Comprehensive photocopier services for business parks across Liverpool, Wirral, Sefton and surrounding areas.',
      features: ['Regional coverage', 'Multi-site service', 'Local support', 'Merseyside expertise'],
      icon: 'ri-community-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20business%20park%20office%20in%20Liverpool%20with%20professional%20photocopier%20equipment%2C%20Merseyside%20commercial%20environment%2C%20landscaped%20business%20complex&width=400&height=300&seq=liverpool4&orientation=landscape'
    }
  ];

  const liverpoolAreas = [
    {
      area: 'Liverpool City Centre',
      description: 'Premium photocopier services for the business and commercial districts',
      postcodes: 'L1, L2, L3, L8'
    },
    {
      area: 'Liverpool Waterfront',
      description: 'Specialized solutions for Albert Dock and waterfront businesses',
      postcodes: 'L3, L8, L70'
    },
    {
      area: 'North Liverpool',
      description: 'Professional services for Anfield, Kirkdale and surrounding areas',
      postcodes: 'L4, L5, L6, L20'
    },
    {
      area: 'South Liverpool',
      description: 'Comprehensive photocopier support for Toxteth, Aigburth and Allerton',
      postcodes: 'L8, L15, L17, L18'
    },
    {
      area: 'Wirral',
      description: 'Extended coverage for Birkenhead, Bebington and Wirral Peninsula',
      postcodes: 'CH41, CH42, CH43, CH63'
    },
    {
      area: 'Sefton & St Helens',
      description: 'Regional photocopier support for Bootle, Southport and St Helens',
      postcodes: 'L20, L21, PR8, WA9'
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Same-Day Service',
      description: 'Rapid response across Merseyside within 2 hours'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Merseyside Expertise',
      description: 'Deep knowledge of Liverpool business districts'
    },
    {
      icon: 'ri-tools-line',
      title: 'Local Engineers',
      description: 'Liverpool-based certified technicians'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Business Focus',
      description: 'Minimal disruption to your Liverpool operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* SEO Head */}
      <head>
        <title>Photocopier Sales Rental Repair Liverpool | Same-Day Service | SolvePrint Liverpool</title>
        <meta name="description" content="Liverpool photocopier sales, rental, leasing & repair services. Same-day response across Merseyside, Wirral, Sefton. City centre specialists. Call 0151 123 4567." />
        <meta name="keywords" content="photocopier Liverpool, printer rental Liverpool, copier sales Liverpool, photocopier repair Liverpool, office equipment Liverpool" />
        <link rel="canonical" href="https://solveprint.co.uk/areas/liverpool" />
        <meta name="geo.region" content="GB-LIV" />
        <meta name="geo.placename" content="Liverpool, Merseyside" />
        <meta name="geo.position" content="53.4084;-2.9916" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "SolvePrint Liverpool Photocopier Services",
            "description": "Professional photocopier sales, rental, leasing and repair services across Liverpool and Merseyside",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Liverpool",
              "addressRegion": "Merseyside",
              "addressCountry": "GB"
            },
            "telephone": "07743730963",
            "serviceArea": "Liverpool, Merseyside, England, United Kingdom",
            "priceRange": "££"
          })}
        </script>
      </head>

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=Liverpool%20city%20skyline%20with%20Liver%20Building%20and%20waterfront%2C%20modern%20business%20district%2C%20professional%20cityscape%2C%20Merseyside%20landmarks%2C%20corporate%20atmosphere&width=1200&height=600&seq=liverpoolhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Liverpool Photocopier Services
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Professional photocopier sales, rental, leasing and repair services across Liverpool and Merseyside
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#liverpool-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Quote Today
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Call: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Fast Response Banner */}
      <section className="bg-green-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-timer-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">LIVERPOOL SAME-DAY SERVICE</h3>
                <p className="text-green-100 text-sm">2-hour response • Merseyside coverage • Emergency repairs</p>
              </div>
            </div>
            <a
              href="tel:07743730963"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Emergency: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Liverpool Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Liverpool Photocopier Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized photocopier services for Liverpool's diverse business districts
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {liverpoolServices.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                      <i className={`${service.icon} text-2xl text-blue-600`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <i className="ri-check-line text-green-600"></i>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-64 object-cover object-top rounded-2xl"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Liverpool Businesses Choose Solve<span className="text-orange-500">Print</span>
            </h2>
            <p className="text-xl text-gray-600">
              Trusted across Liverpool and Merseyside
            </p>
          </div>

          <div className="grid grid-cols-1 sm-grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className={`${benefit.icon} text-3xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Liverpool Areas */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Liverpool Areas We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive photocopier services across Liverpool and Merseyside
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {liverpoolAreas.map((area, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {area.area}
                </h3>
                <p className="text-gray-600 mb-4">
                  {area.description}
                </p>
                <div className="text-sm text-blue-600 font-semibold">
                  Postcodes: {area.postcodes}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="liverpool-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Liverpool Photocopier Quote
            </h2>
            <p className="text-xl text-blue-100">
              Professional photocopier solutions across Liverpool and Merseyside
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="liverpool-photocopier-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Company Name"
              />
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Contact Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Phone Number"
              />
              <select
                name="service_type"
                value={formData.service_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Service Required</option>
                <option value="Photocopier Sales">Photocopier Sales</option>
                <option value="Photocopier Rental">Photocopier Rental</option>
                <option value="Photocopier Leasing">Photocopier Leasing</option>
                <option value="Repair Service">Repair Service</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Consultation">Consultation</option>
              </select>
              <select
                name="equipment_type"
                value={formData.equipment_type}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Equipment Type</option>
                <option value="Desktop MFP">Desktop MFP</option>
                <option value="Floor-standing MFP">Floor-standing MFP</option>
                <option value="Large format printer">Large format printer</option>
                <option value="Production printer">Production printer</option>
                <option value="Multiple devices">Multiple devices</option>
              </select>
              <select
                name="urgency_level"
                value={formData.urgency_level}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Urgency Level</option>
                <option value="Emergency - ASAP">Emergency - ASAP</option>
                <option value="Urgent - Same day">Urgent - Same day</option>
                <option value="Standard - This week">Standard - This week</option>
                <option value="Planning - Next month">Planning - Next month</option>
              </select>
              <input
                type="text"
                name="location_details"
                value={formData.location_details}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Liverpool Area/Postcode"
              />
            </div>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
              placeholder="Describe your photocopier requirements, current issues, or specific business needs..."
            ></textarea>

            {submitStatus && (
              <div
                className={`mb-6 p-4 rounded-xl ${
                  submitStatus.includes('Thank you')
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {submitStatus}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Get Liverpool Photocopier Quote'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LiverpoolPage;
