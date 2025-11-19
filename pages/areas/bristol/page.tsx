import { useState, useEffect } from 'react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const BristolPage = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    service_type: '',
    equipment_type: '',
    urgency_level: '',
    location_details: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'Photocopier Sales Rental Repair Bristol | Same-Day Service | SolvePrint Bristol';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Bristol photocopier sales, rental, leasing & repair services. Same-day response across Bristol, Bath, Temple Quarter. City centre specialists. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier Bristol, printer rental Bristol, copier sales Bristol, photocopier repair Bristol, office equipment Bristol');
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
        setSubmitStatus("Thank you! We'll contact you within 2 hours to discuss your Bristol photocopier requirements.");
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          service_type: '',
          equipment_type: '',
          urgency_level: '',
          location_details: '',
          requirements: ''
        });
      } else {
        setSubmitStatus('Something went wrong. Please try again or call us directly.');
      }
    } catch (error) {
      setSubmitStatus('Something went wrong. Please try again or call us directly.');
    }

    setIsSubmitting(false);
  };

  const bristolServices = [
    {
      title: 'Bristol City Centre',
      description: 'Premium photocopier sales and rental services for businesses in Bristol\'s vibrant city centre and Harbourside district.',
      features: ['Same-day delivery', 'City centre access', 'Business support', 'Flexible terms'],
      icon: 'ri-building-line'
    },
    {
      title: 'Temple Quarter Enterprise Zone',
      description: 'Advanced photocopier solutions for tech companies and startups in Bristol\'s innovation quarter.',
      features: ['Tech-focused solutions', 'Startup support', 'Modern equipment', 'Scalable services'],
      icon: 'ri-rocket-line'
    },
    {
      title: 'Aerospace & Engineering',
      description: 'Specialized photocopier services for Bristol\'s aerospace and engineering companies with technical printing needs.',
      features: ['Technical drawings', 'Large format printing', 'Precision quality', 'Industry compliance'],
      icon: 'ri-plane-line'
    },
    {
      title: 'South West Business Parks',
      description: 'Comprehensive photocopier services for business parks across Bristol, Bath and surrounding areas.',
      features: ['Regional coverage', 'Multi-site service', 'Local support', 'Competitive pricing'],
      icon: 'ri-community-line'
    }
  ];

  const bristolAreas = [
    {
      area: 'Bristol City Centre',
      description: 'Premium photocopier services for the business and shopping districts',
      postcodes: 'BS1, BS2, BS3, BS8'
    },
    {
      area: 'Temple Quarter',
      description: 'Innovation hub photocopier solutions for tech companies',
      postcodes: 'BS1, BS2, BS4'
    },
    {
      area: 'Clifton & Redland',
      description: 'Professional services for creative and professional businesses',
      postcodes: 'BS6, BS7, BS8, BS9'
    },
    {
      area: 'South Bristol',
      description: 'Comprehensive photocopier support for industrial and business areas',
      postcodes: 'BS3, BS4, BS13, BS14'
    },
    {
      area: 'North Bristol',
      description: 'Business park photocopier services for corporate offices',
      postcodes: 'BS10, BS11, BS32, BS34'
    },
    {
      area: 'Bath & BANES',
      description: 'Extended coverage for Bath and North East Somerset businesses',
      postcodes: 'BA1, BA2, BA3, BA15'
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Same-Day Service',
      description: 'Rapid response across Bristol and South West within 2 hours'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Regional Expertise',
      description: 'Deep knowledge of Bristol business districts'
    },
    {
      icon: 'ri-tools-line',
      title: 'Local Engineers',
      description: 'Bristol-based certified technicians'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Business Focus',
      description: 'Minimal disruption to your Bristol operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=Bristol%20city%20skyline%20with%20Clifton%20Suspension%20Bridge%2C%20modern%20business%20district%2C%20professional%20cityscape%2C%20Bristol%20landmarks%2C%20corporate%20atmosphere&width=1200&height=600&seq=bristolhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Bristol Photocopier Services
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Professional photocopier sales, rental, leasing and repair services across Bristol and South West England
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#bristol-consultation"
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
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-timer-line text-3xl"></i>
              </div>
              <div>
                <h3 className="font-bold text-lg">BRISTOL SAME-DAY SERVICE</h3>
                <p className="text-green-100 text-sm">2-hour response • South West coverage • Emergency repairs</p>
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

      {/* Bristol Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Bristol Photocopier Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized photocopier services for Bristol's diverse business districts
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {bristolServices.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${service.icon} text-2xl text-blue-600`}></i>
                  </div>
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
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-check-line text-green-600"></i>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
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
              Why Bristol Businesses Choose Solve<span className="text-orange-500">Print</span>
            </h2>
            <p className="text-xl text-gray-600">
              Trusted across Bristol and South West England
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <i className={`${benefit.icon} text-3xl text-blue-600`}></i>
                  </div>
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

      {/* Bristol Areas */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Bristol Areas We Serve
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive photocopier services across Bristol and South West England
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bristolAreas.map((area, index) => (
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
      <section id="bristol-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Bristol Photocopier Quote
            </h2>
            <p className="text-xl text-blue-100">
              Professional photocopier solutions across Bristol and South West England
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="bristol-photocopier-form"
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8"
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8"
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-8"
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
                placeholder="Bristol Area/Postcode"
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
              {isSubmitting ? 'Submitting...' : 'Get Bristol Photocopier Quote'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BristolPage;
