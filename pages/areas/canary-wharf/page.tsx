import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const CanaryWharfPage = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    tower_location: '',
    lease_duration: '',
    equipment_type: '',
    volume_requirements: '',
    support_level: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'Photocopier Leasing Canary Wharf | Corporate Headquarters | Premium Support | PrintIQ London';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Premium photocopier leasing Canary Wharf for corporate headquarters. Enterprise-grade equipment, dedicated support, flexible terms. Tower specialists. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier leasing Canary Wharf, corporate printing, tower support, enterprise equipment, premium leasing');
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
          "Thank you! We'll contact you within 1 hour to discuss your Canary Wharf leasing requirements."
        );
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          tower_location: '',
          lease_duration: '',
          equipment_type: '',
          volume_requirements: '',
          support_level: '',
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

  const leasingOptions = [
    {
      title: 'Corporate Headquarters Packages',
      description: 'Premium leasing solutions for major corporate headquarters in Canary Wharf towers.',
      features: ['Enterprise-grade equipment', 'Dedicated account management', 'Priority support', 'Flexible terms'],
      icon: 'ri-building-4-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20corporate%20headquarters%20office%20in%20Canary%20Wharf%20tower%2C%20professional%20executives%20using%20advanced%20multifunction%20printers%2C%20prestigious%20business%20environment%2C%20floor-to-ceiling%20windows%20with%20London%20skyline&width=400&height=300&seq=canary1&orientation=landscape'
    },
    {
      title: 'High-Reliability Systems',
      description: 'Mission-critical printing solutions with 99.9% uptime guarantee for Canary Wharf businesses.',
      features: ['Redundant systems', '99.9% uptime SLA', 'Instant failover', 'Proactive monitoring'],
      icon: 'ri-shield-check-line',
      image: 'https://readdy.ai/api/search-image?query=high-reliability%20printing%20systems%20in%20Canary%20Wharf%20office%2C%20redundant%20equipment%20setup%2C%20professional%20IT%20infrastructure%2C%20modern%20business%20technology%20environment&width=400&height=300&seq=canary2&orientation=landscape'
    },
    {
      title: 'Tower-Specific Support',
      description: 'Dedicated support teams for major Canary Wharf towers with on-site presence.',
      features: ['On-site engineers', 'Tower-specific teams', '30-minute response', 'Preventive maintenance'],
      icon: 'ri-customer-service-2-line',
      image: 'https://readdy.ai/api/search-image?query=technical%20support%20engineer%20in%20Canary%20Wharf%20tower%20office%2C%20professional%20maintenance%20of%20printing%20equipment%2C%20modern%20corporate%20environment%2C%20dedicated%20on-site%20service&width=400&height=300&seq=canary3&orientation=landscape'
    },
    {
      title: 'Flexible Lease Terms',
      description: 'Adaptable leasing agreements that scale with your Canary Wharf business growth.',
      features: ['Scalable agreements', 'Upgrade options', 'Seasonal adjustments', 'Early termination'],
      icon: 'ri-contract-line',
      image: 'https://readdy.ai/api/search-image?query=business%20meeting%20in%20Canary%20Wharf%20office%20discussing%20flexible%20lease%20agreements%2C%20professional%20executives%20reviewing%20contracts%2C%20modern%20conference%20room%20with%20city%20views&width=400&height=300&seq=canary4&orientation=landscape'
    }
  ];

  const towers = [
    {
      name: 'One Canada Square',
      description: 'Premium support for the iconic Canary Wharf landmark',
      features: ['Dedicated engineer', 'VIP response times', 'Executive support', 'Premium equipment']
    },
    {
      name: 'HSBC Tower',
      description: 'Specialized financial services printing solutions',
      features: ['Banking compliance', 'Secure printing', 'High-volume capacity', 'Audit trails']
    },
    {
      name: 'Citigroup Centre',
      description: 'Enterprise-grade solutions for global headquarters',
      features: ['Multi-floor setup', 'Centralized management', 'Global standards', 'Scalable systems']
    },
    {
      name: 'Barclays Building',
      description: 'Integrated solutions for major financial operations',
      features: ['Trading floor support', 'Compliance features', 'Real-time monitoring', 'Disaster recovery']
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Rapid Deployment',
      description: 'Equipment installed within 24 hours of lease agreement'
    },
    {
      icon: 'ri-shield-star-line',
      title: 'Tower Expertise',
      description: 'Specialized knowledge of Canary Wharf building requirements'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Premium Support',
      description: 'Dedicated account managers for corporate clients'
    },
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Corporate Rates',
      description: 'Competitive pricing for large-scale deployments'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=Canary%20Wharf%20skyline%20with%20modern%20skyscrapers%20and%20towers%2C%20prestigious%20financial%20district%2C%20corporate%20headquarters%20buildings%2C%20professional%20business%20environment%2C%20London%20financial%20center&width=1200&height=600&seq=canaryhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Photocopier Leasing Canary Wharf
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Premium leasing solutions for corporate headquarters and major towers in London's premier business district
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#canary-wharf-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Corporate Quote
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Priority: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Priority Support Banner */}
      <section className="bg-green-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-vip-crown-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">VIP CANARY WHARF SUPPORT</h3>
                <p className="text-green-100 text-sm">30-minute response • On-site engineers • Tower-specific teams</p>
              </div>
            </div>
            <a
              href="#canary-wharf-consultation"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-600 transition-all cursor-pointer whitespace-nowrap"
            >
              Get VIP Service
            </a>
          </div>
        </div>
      </section>

      {/* Leasing Options */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Premium Canary Wharf Leasing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized photocopier leasing for corporate headquarters and major financial institutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {leasingOptions.map((option, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                      <i className={`${option.icon} text-2xl text-blue-600`}></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {option.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {option.description}
                    </p>
                    <div className="grid grid-cols-1 gap-3">
                      {option.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <i className="ri-check-line text-green-600"></i>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <img
                      src={option.image}
                      alt={option.title}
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
              Why Canary Wharf Chooses Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by major corporations in London's financial district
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

      {/* Major Towers */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving Major Canary Wharf Towers
            </h2>
            <p className="text-xl text-gray-600">
              Specialized support for iconic buildings and corporate headquarters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {towers.map((tower, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {tower.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {tower.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {tower.features.map((feature, idx) => (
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
      <section id="canary-wharf-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Canary Wharf Leasing Quote
            </h2>
            <p className="text-xl text-blue-100">
              Premium leasing solutions for corporate headquarters
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="canary-wharf-leasing-form"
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
                name="tower_location"
                value={formData.tower_location}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Tower/Building</option>
                <option value="One Canada Square">One Canada Square</option>
                <option value="HSBC Tower">HSBC Tower</option>
                <option value="Citigroup Centre">Citigroup Centre</option>
                <option value="Barclays Building">Barclays Building</option>
                <option value="Other Canary Wharf">Other Canary Wharf Building</option>
              </select>
              <select
                name="lease_duration"
                value={formData.lease_duration}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Preferred Lease Duration</option>
                <option value="12 months">12 months</option>
                <option value="24 months">24 months</option>
                <option value="36 months">36 months</option>
                <option value="48 months">48 months</option>
                <option value="60 months">60 months</option>
              </select>
              <select
                name="equipment_type"
                value={formData.equipment_type}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Equipment Type Needed</option>
                <option value="Desktop MFPs">Desktop MFPs</option>
                <option value="Floor-standing MFPs">Floor-standing MFPs</option>
                <option value="High-volume production">High-volume production</option>
                <option value="Mixed fleet">Mixed fleet</option>
              </select>
              <select
                name="volume_requirements"
                value={formData.volume_requirements}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Monthly Volume</option>
                <option value="Under 5,000 pages">Under 5,000 pages</option>
                <option value="5,000-20,000 pages">5,000-20,000 pages</option>
                <option value="20,000-50,000 pages">20,000-50,000 pages</option>
                <option value="Over 50,000 pages">Over 50,000 pages</option>
              </select>
            </div>

            <select
              name="support_level"
              value={formData.support_level}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
            >
              <option value="">Support Level Required</option>
              <option value="Standard support">Standard support</option>
              <option value="Premium support">Premium support</option>
              <option value="VIP support">VIP support</option>
              <option value="Dedicated engineer">Dedicated engineer</option>
            </select>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
              placeholder="Describe your specific requirements, timeline, and any special considerations..."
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
              {isSubmitting ? 'Submitting...' : 'Get Corporate Leasing Quote'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Canary Wharf Leasing FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about corporate photocopier leasing
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How quickly can equipment be installed in Canary Wharf towers?
              </h3>
              <p className="text-gray-600">
                We can typically install equipment within 24-48 hours of lease agreement. Our team is familiar with building access procedures and security requirements for all major Canary Wharf towers.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Do you provide dedicated support for major corporate clients?
              </h3>
              <p className="text-gray-600">
                Yes, we offer dedicated account managers and on-site engineers for major corporate clients. Our VIP support includes 30-minute response times and preventive maintenance programs.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can lease agreements be scaled up or down as business needs change?
              </h3>
              <p className="text-gray-600">
                Absolutely. Our flexible lease agreements allow for equipment upgrades, additional units, or downsizing as your business requirements evolve. We understand the dynamic nature of corporate operations.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What security features are available for financial sector clients?
              </h3>
              <p className="text-gray-600">
                Our equipment includes secure print release, user authentication, encrypted transmission, and audit trails. All systems can be configured to meet financial sector compliance requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CanaryWharfPage;
