import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const EdinburghPage = () => {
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

  // Set page title and meta tags
  useEffect(() => {
    document.title = 'Photocopier Sales Rental Repair Edinburgh | Same-Day Service | SolvePrint Edinburgh';
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Edinburgh photocopier sales, rental, leasing & repair services. Same-day response across Edinburgh, Midlothian, East Lothian. City centre specialists. Call 07743730963.');
    }
    
    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier Edinburgh, printer rental Edinburgh, copier sales Edinburgh, photocopier repair Edinburgh, office equipment Edinburgh');
    }
  }, []);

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

      const response = await fetch(
        'https://readdy.ai/api/form/d407q6e57099chcag320',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 2 hours to discuss your Edinburgh photocopier requirements."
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

  const edinburghServices = [
    {
      title: 'Edinburgh City Centre',
      description: 'Premium photocopier sales and rental services for businesses in Edinburgh\'s historic Old Town and New Town districts.',
      features: ['Same-day delivery', 'City centre access', 'Heritage building access', 'Professional support'],
      icon: 'ri-building-line',
      image: 'https://readdy.ai/api/search-image?query=Edinburgh%20city%20centre%20business%20district%20with%20historic%20buildings%2C%20professional%20photocopier%20equipment%20in%20corporate%20office%2C%20Royal%20Mile%20commercial%20environment&width=400&height=300&seq=edinburgh1&orientation=landscape'
    },
    {
      title: 'Edinburgh Financial District',
      description: 'Specialized photocopier solutions for banks, insurance companies and financial services in Scotland\'s financial capital.',
      features: ['Financial compliance', 'Security features', 'High-volume printing', 'Executive support'],
      icon: 'ri-bank-line',
      image: 'https://readdy.ai/api/search-image?query=Edinburgh%20financial%20district%20office%20with%20professional%20photocopier%20equipment%2C%20banking%20environment%2C%20Scottish%20financial%20services%20with%20secure%20printing%20solutions&width=400&height=300&seq=edinburgh2&orientation=landscape'
    },
    {
      title: 'Edinburgh BioQuarter',
      description: 'Advanced photocopier services for life sciences, research and healthcare organizations in Edinburgh\'s science hub.',
      features: ['Research support', 'Technical printing', 'Compliance ready', 'Academic pricing'],
      icon: 'ri-microscope-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20research%20facility%20in%20Edinburgh%20BioQuarter%20with%20high-tech%20photocopier%20equipment%2C%20life%20sciences%20environment%2C%20medical%20research%20with%20advanced%20printing%20technology&width=400&height=300&seq=edinburgh3&orientation=landscape'
    },
    {
      title: 'Lothian Business Parks',
      description: 'Comprehensive photocopier services for business parks across Edinburgh, Midlothian and East Lothian.',
      features: ['Regional coverage', 'Multi-site service', 'Local support', 'Scottish expertise'],
      icon: 'ri-community-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20business%20park%20office%20in%20Edinburgh%20with%20professional%20photocopier%20equipment%2C%20Scottish%20commercial%20environment%2C%20Lothian%20business%20complex&width=400&height=300&seq=edinburgh4&orientation=landscape'
    }
  ];

  const edinburghAreas = [
    {
      area: 'Edinburgh City Centre',
      description: 'Premium photocopier services for Old Town and New Town businesses',
      postcodes: 'EH1, EH2, EH3, EH8'
    },
    {
      area: 'Leith & Portobello',
      description: 'Waterfront business photocopier solutions',
      postcodes: 'EH6, EH7, EH15'
    },
    {
      area: 'South Edinburgh',
      description: 'Professional services for Morningside, Bruntsfield and surrounding areas',
      postcodes: 'EH9, EH10, EH11, EH14'
    },
    {
      area: 'West Edinburgh',
      description: 'Business park photocopier services for corporate offices',
      postcodes: 'EH11, EH12, EH13, EH14'
    },
    {
      area: 'Midlothian',
      description: 'Extended coverage for Dalkeith, Penicuik and surrounding areas',
      postcodes: 'EH18, EH19, EH22, EH25'
    },
    {
      area: 'East Lothian',
      description: 'Regional photocopier support for Musselburgh, Haddington and coastal areas',
      postcodes: 'EH21, EH31, EH32, EH41'
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Same-Day Service',
      description: 'Rapid response across Edinburgh and Lothians within 2 hours'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Scottish Expertise',
      description: 'Deep knowledge of Edinburgh business districts'
    },
    {
      icon: 'ri-tools-line',
      title: 'Local Engineers',
      description: 'Edinburgh-based certified technicians'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Business Focus',
      description: 'Minimal disruption to your Edinburgh operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* SEO Head */}
      <head>
        <title>Photocopier Sales Rental Repair Edinburgh | Same-Day Service | SolvePrint Edinburgh</title>
        <meta name="description" content="Edinburgh photocopier sales, rental, leasing & repair services. Same-day response across Edinburgh, Midlothian, East Lothian. City centre specialists. Call 07743730963." />
        <meta name="keywords" content="photocopier Edinburgh, printer rental Edinburgh, copier sales Edinburgh, photocopier repair Edinburgh, office equipment Edinburgh" />
        <link rel="canonical" href="https://solveprint.co.uk/areas/edinburgh" />
        <meta name="geo.region" content="GB-EDH" />
        <meta name="geo.placename" content="Edinburgh, Scotland" />
        <meta name="geo.position" content="55.9533;-3.1883" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "SolvePrint Edinburgh Photocopier Services",
            "description": "Professional photocopier sales, rental, leasing and repair services across Edinburgh and Lothians",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Edinburgh",
              "addressRegion": "Scotland",
              "addressCountry": "GB"
            },
            "telephone": "07743730963",
            "serviceArea": "Edinburgh, Midlothian, East Lothian, Scotland, United Kingdom",
            "priceRange": "££"
          })}
        </script>
      </head>

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=Edinburgh%20city%20skyline%20with%20Edinburgh%20Castle%2C%20historic%20Old%20Town%20and%20New%20Town%2C%20professional%20cityscape%2C%20Scottish%20landmarks%2C%20corporate%20atmosphere&width=1200&height=600&seq=edinburghhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Edinburgh Photocopier Services
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Professional photocopier sales, rental, leasing and repair services across Edinburgh and the Lothians
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#edinburgh-consultation"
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
                <h3 className="font-bold text-lg">EDINBURGH SAME-DAY SERVICE</h3>
                <p className="text-green-100 text-sm">2-hour response • Lothians coverage • Emergency repairs</p>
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

      {/* Edinburgh Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Edinburgh Photocopier Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized photocopier services for Edinburgh's diverse business districts
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {edinburghServices.map((service, index) => (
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
              Why Edinburgh Businesses Choose Solve<span className="text-orange-500">Print</span>
            </h2>
            <p className="text-xl text-gray-600">
              Trusted across Edinburgh and the Lothians
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Edinburgh Areas */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Edinburgh Areas We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive photocopier services across Edinburgh and the Lothians
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {edinburghAreas.map((area, index) => (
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
      <section id="edinburgh-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Edinburgh Photocopier Quote
            </h2>
            <p className="text-xl text-blue-100">
              Professional photocopier solutions across Edinburgh and the Lothians
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="edinburgh-photocopier-form"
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus-border-transparent"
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
                placeholder="Edinburgh Area/Postcode"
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
              {isSubmitting ? 'Submitting...' : 'Get Edinburgh Photocopier Quote'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EdinburghPage;
