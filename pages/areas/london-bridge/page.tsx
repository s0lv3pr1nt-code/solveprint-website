import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const LondonBridgePage = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    company_type: '',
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
          "Thank you! We'll dispatch an engineer to your London Bridge location within 90 minutes."
        );
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          company_type: '',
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

  const repairServices = [
    {
      title: 'Riverside Office Repairs',
      description: 'Rapid response repair services for London Bridge riverside offices with specialized access solutions.',
      features: ['90-minute response', 'Riverside access', 'Emergency repairs', 'Same-day service'],
      icon: 'ri-tools-line',
      image: 'https://readdy.ai/api/search-image?query=emergency%20repair%20service%20in%20London%20Bridge%20riverside%20office%2C%20technician%20fixing%20printing%20equipment%20with%20Thames%20view%2C%20modern%20office%20building%20repair%20work%2C%20professional%20maintenance%20service&width=400&height=300&seq=bridge1&orientation=landscape'
    },
    {
      title: 'Media Company Solutions',
      description: 'Specialized repair services for media companies and creative agencies in the London Bridge area.',
      features: ['High-quality output', 'Color calibration', 'Large format support', 'Creative workflows'],
      icon: 'ri-camera-line',
      image: 'https://readdy.ai/api/search-image?query=media%20company%20repair%20service%20in%20London%20Bridge%2C%20creative%20professionals%20fixing%20high-end%20printing%20equipment%2C%20modern%20media%20office%20environment%2C%20professional%20creative%20technology&width=400&height=300&seq=bridge2&orientation=landscape'
    },
    {
      title: 'Transport Hub Support',
      description: 'Convenient repair services leveraging London Bridge\'s excellent transport connections for rapid deployment.',
      features: ['Transport hub access', 'Multi-location service', 'Rapid deployment', 'Flexible scheduling'],
      icon: 'ri-train-line',
      image: 'https://readdy.ai/api/search-image?query=repair%20technician%20near%20London%20Bridge%20transport%20hub%2C%20professional%20service%20engineer%20with%20equipment%2C%20convenient%20transport%20access%2C%20efficient%20service%20deployment&width=400&height=300&seq=bridge3&orientation=landscape'
    },
    {
      title: 'Managed Print Services',
      description: 'Comprehensive managed print solutions with proactive monitoring and maintenance for London Bridge businesses.',
      features: ['Proactive monitoring', 'Preventive maintenance', 'Usage analytics', 'Cost optimization'],
      icon: 'ri-line-chart-line',
      image: 'https://readdy.ai/api/search-image?query=managed%20print%20services%20in%20London%20Bridge%20office%2C%20professional%20monitoring%20systems%2C%20business%20analytics%20dashboard%2C%20modern%20office%20technology%20management&width=400&height=300&seq=bridge4&orientation=landscape'
    }
  ];

  const bridgeBusinesses = [
    {
      type: 'Riverside Offices',
      description: 'Premium repair services for prestigious riverside business locations',
      features: ['Rapid response', 'Premium equipment', 'Executive support', 'Minimal disruption']
    },
    {
      type: 'Media Companies',
      description: 'Specialized solutions for creative and media businesses',
      features: ['Color accuracy', 'Large format', 'Creative workflows', 'High-quality output']
    },
    {
      type: 'Financial Services',
      description: 'Secure repair services for financial sector businesses',
      features: ['Security compliance', 'Confidential handling', 'Audit trails', 'Regulatory standards']
    },
    {
      type: 'Tech Startups',
      description: 'Flexible repair solutions for growing technology companies',
      features: ['Scalable service', 'Modern equipment', 'Cloud integration', 'Startup-friendly']
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Rapid Response',
      description: '90-minute response time for London Bridge area businesses'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Prime Location',
      description: 'Excellent transport links for fast engineer deployment'
    },
    {
      icon: 'ri-tools-line',
      title: 'Expert Engineers',
      description: 'Certified technicians with extensive repair experience'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Business Focus',
      description: 'Minimal disruption to your business operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* SEO Head */}
      <head>
        <title>Photocopier Repair London Bridge | 90-Min Response | Riverside Office Support | PrintIQ London</title>
        <meta name="description" content="Fast photocopier repair London Bridge with 90-minute response. Specialist service for riverside offices, media companies. Expert engineers, same-day repairs. Call 07743730963." />
        <meta name="keywords" content="photocopier repair London Bridge, printer repair Southwark, office equipment service, emergency repair London Bridge, managed print services" />
        <link rel="canonical" href="https://printiq-london.com/areas/london-bridge" />
        <meta name="geo.region" content="GB-LND" />
        <meta name="geo.placename" content="London Bridge, London" />
        <meta name="geo.position" content="51.5045;-0.0865" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "PrintIQ London - London Bridge Repairs",
            "description": "Fast photocopier repair and managed print services for London Bridge and Southwark businesses",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "London Bridge",
              "addressRegion": "London",
              "addressCountry": "GB"
            },
            "telephone": "07743730963",
            "serviceArea": "London Bridge, Southwark, London",
            "priceRange": "££"
          })}
        </script>
      </head>

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=London%20Bridge%20area%20with%20Thames%20riverside%20offices%2C%20modern%20business%20buildings%2C%20iconic%20London%20Bridge%2C%20professional%20business%20district%2C%20transport%20hub%20environment&width=1200&height=600&seq=londonbridgehero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Photocopier Repair London Bridge
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Fast response repair services for riverside offices and media companies with 90-minute guarantee
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#london-bridge-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Fast Repair
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Emergency: 07743730963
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
                <h3 className="font-bold text-lg">LONDON BRIDGE FAST RESPONSE</h3>
                <p className="text-green-100 text-sm">90-minute guarantee • Riverside access • Same-day repairs</p>
              </div>
            </div>
            <a
              href="tel:07743730963"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Call Now: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Repair Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              London Bridge Repair Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized repair and managed print services for London Bridge and Southwark businesses
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {repairServices.map((service, index) => (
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
              Why London Bridge Businesses Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by riverside offices and media companies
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

      {/* London Bridge Businesses */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving London Bridge Business Community
            </h2>
            <p className="text-xl text-gray-600">
              Specialized solutions for diverse business sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bridgeBusinesses.map((business, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {business.type}
                </h3>
                <p className="text-gray-600 mb-6">
                  {business.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {business.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <i className="ri-check-line text-blue-600"></i>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="london-bridge-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your London Bridge Repair Quote
            </h2>
            <p className="text-xl text-blue-100">
              Fast response repair services with 90-minute guarantee
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="london-bridge-repair-form"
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
                name="company_type"
                value={formData.company_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Company Type</option>
                <option value="Riverside Office">Riverside Office</option>
                <option value="Media Company">Media Company</option>
                <option value="Financial Services">Financial Services</option>
                <option value="Tech Startup">Tech Startup</option>
                <option value="Creative Agency">Creative Agency</option>
                <option value="Other">Other</option>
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
                <option value="Standard - Next day">Standard - Next day</option>
                <option value="Scheduled maintenance">Scheduled maintenance</option>
              </select>
              <input
                type="text"
                name="location_details"
                value={formData.location_details}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Building/Floor Details"
              />
            </div>

            <select
              name="current_issues"
              value={formData.current_issues}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
            >
              <option value="">Current Issues</option>
              <option value="Paper jams">Paper jams</option>
              <option value="Print quality problems">Print quality problems</option>
              <option value="Network connectivity">Network connectivity</option>
              <option value="Toner/ink issues">Toner/ink issues</option>
              <option value="Complete breakdown">Complete breakdown</option>
              <option value="Error messages">Error messages</option>
              <option value="Multiple issues">Multiple issues</option>
            </select>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
              placeholder="Describe the specific issues, error messages, and any urgent business requirements..."
            ></textarea>

            {submitStatus && (
              <div
                className={`mb-6 p-4 rounded-xl ${
                  submitStatus.includes('Thank you')
                    ? 'bg-green-101 text-green-800'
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
              {isSubmitting ? 'Submitting...' : 'Get Fast Repair Service'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              London Bridge Repair FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our repair services
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How do you guarantee 90-minute response times?
              </h3>
              <p className="text-gray-600">
                Our engineers are strategically located near London Bridge transport hub, allowing rapid deployment across the area. We maintain emergency stock and use real-time dispatch systems to ensure fast response.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can you access riverside office buildings with special security?
              </h3>
              <p className="text-gray-600">
                Yes, our engineers are experienced with high-security buildings and can coordinate with building management for access. We carry proper identification and can work within security protocols.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Do you specialize in media company equipment?
              </h3>
              <p className="text-gray-600">
                Absolutely. We have extensive experience with high-end printing equipment used by media companies, including large format printers, color-critical devices, and production systems.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What if repairs can't be completed the same day?
              </h3>
              <p className="text-gray-600">
                If same-day repair isn't possible, we'll provide temporary equipment to keep your business running while we source parts or arrange replacement equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LondonBridgePage;
