import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const LondonPage = () => {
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

  useEffect(() => {
    document.title = 'Photocopier Sales Rental Repair London | Same-Day Service | SolvePrint London';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'London photocopier sales, rental, leasing & repair services. Same-day response across all London boroughs. City, Canary Wharf, West End specialists. Call 07743730963.'
      );
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute(
        'content',
        'photocopier London, printer rental London, copier sales London, photocopier repair London, office equipment London'
      );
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
          "Thank you! We'll contact you within 2 hours to discuss your London photocopier requirements."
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

  const londonServices = [
    {
      title: 'City of London Financial District',
      description:
        'Premium photocopier sales, leasing and repair services for banks, law firms and financial institutions in the Square Mile.',
      features: [
        'Same-day service',
        'Security compliance',
        'Executive support',
        'Minimal disruption'
      ],
      icon: 'ri-building-line',
      image:
        'https://readdy.ai/api/search-image?query=modern%20office%20building%20in%20City%20of%20London%20financial%20district%20with%20photocopier%20equipment%2C%20professional%20business%20environment%2C%20glass%20towers%2C%20financial%20services%20office%20with%20printing%20solutions&width=400&height=300&seq=london1&orientation=landscape'
    },
    {
      title: 'Canary Wharf Business Hub',
      description:
        "High-volume photocopier solutions for corporate headquarters and international businesses in London's premier business district.",
      features: [
        'High-volume printing',
        'Corporate solutions',
        'Multi-location service',
        'Advanced features'
      ],
      icon: 'ri-skyscraper-line',
      image:
        'https://readdy.ai/api/search-image?query=Canary%20Wharf%20office%20tower%20with%20modern%20photocopier%20equipment%2C%20corporate%20business%20environment%2C%20high-tech%20printing%20solutions%2C%20professional%20office%20space%20with%20Thames%20view&width=400&height=300&seq=london2&orientation=landscape'
    },
    {
      title: 'West End Creative Agencies',
      description:
        'Specialized photocopier rental and sales for advertising agencies, media companies and creative businesses in Central London.',
      features: [
        'Color accuracy',
        'Large format printing',
        'Creative workflows',
        'Fast turnaround'
      ],
      icon: 'ri-palette-line',
      image:
        'https://readdy.ai/api/search-image?query=creative%20agency%20office%20in%20London%20West%20End%20with%20high-quality%20color%20photocopier%2C%20modern%20design%20studio%2C%20professional%20printing%20equipment%2C%20artistic%20workspace%20environment&width=400&height=300&seq=london3&orientation=landscape'
    },
    {
      title: 'London Tech Startups',
      description:
        "Flexible photocopier leasing solutions for growing technology companies and startups across London's innovation hubs.",
      features: [
        'Flexible terms',
        'Scalable solutions',
        'Modern equipment',
        'Cloud integration'
      ],
      icon: 'ri-rocket-line',
      image:
        'https://readdy.ai/api/search-image?query=modern%20tech%20startup%20office%20in%20London%20with%20sleek%20photocopier%20equipment%2C%20innovative%20workspace%2C%20young%20professionals%2C%20contemporary%20office%20design%20with%20printing%20solutions&width=400&height=300&seq=london4&orientation=landscape'
    }
  ];

  const londonAreas = [
    {
      area: 'Central London',
      description:
        'Premium photocopier services for Westminster, Holborn, and Bloomsbury businesses',
      postcodes: 'WC1, WC2, W1, SW1'
    },
    {
      area: 'City of London',
      description:
        'Financial district photocopier solutions with security compliance',
      postcodes: 'EC1, EC2, EC3, EC4'
    },
    {
      area: 'Canary Wharf',
      description: 'Corporate photocopier services for Docklands business district',
      postcodes: 'E14, E15, E16'
    },
    {
      area: 'South London',
      description:
        'Comprehensive photocopier support for Southwark, Lambeth, and Croydon',
      postcodes: 'SE1, SE11, SW8, CR0'
    },
    {
      area: 'North London',
      description:
        'Photocopier rental and sales for Camden, Islington, and Barnet',
      postcodes: 'N1, NW1, NW3, EN5'
    },
    {
      area: 'East London',
      description:
        'Growing business photocopier solutions for Hackney, Tower Hamlets, and Newham',
      postcodes: 'E1, E2, E8, E15'
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Same-Day Service',
      description: 'Rapid response across all London boroughs within 2 hours'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'London-Wide Coverage',
      description: 'Comprehensive service across all 32 London boroughs'
    },
    {
      icon: 'ri-tools-line',
      title: 'Expert Engineers',
      description: 'London-based certified technicians with local knowledge'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Business Focus',
      description: 'Minimal disruption to your London business operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=London%20skyline%20with%20iconic%20landmarks%20Big%20Ben%20Tower%20Bridge%2C%20modern%20business%20district%2C%20professional%20cityscape%2C%20Thames%20river%2C%20corporate%20London%20atmosphere&width=1200&height=600&seq=londonhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            London Photocopier Services
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Professional photocopier sales, rental, leasing and repair services across all London boroughs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#london-consultation"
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
                <h3 className="font-bold text-lg">LONDON SAME-DAY SERVICE</h3>
                <p className="text-green-100 text-sm">2-hour response • All boroughs • Emergency repairs</p>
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

      {/* London Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              London Photocopier Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized photocopier services for London's diverse business districts
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {londonServices.map((service, index) => (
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
              Why London Businesses Choose Solve<span className="text-orange-500">Print</span>
            </h2>
            <p className="text-xl text-gray-600">
              Trusted across all London boroughs and business districts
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

      {/* London Areas */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              London Areas We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive photocopier services across all London boroughs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {londonAreas.map((area, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {area.area}
                </h3>
                <p className="text-gray-600 mb-4">{area.description}</p>
                <div className="text-sm text-blue-600 font-semibold">
                  Postcodes: {area.postcodes}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section
        id="london-consultation"
        className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your London Photocopier Quote
            </h2>
            <p className="text-xl text-blue-100">
              Professional photocopier solutions across all London boroughs
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="london-photocopier-form"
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
                placeholder="London Area/Postcode"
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
              {isSubmitting ? 'Submitting...' : 'Get London Photocopier Quote'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LondonPage;
