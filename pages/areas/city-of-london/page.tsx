import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const CityOfLondonPage = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    company_size: '',
    current_volume: '',
    security_requirements: '',
    compliance_needs: '',
    requirements: '',
    preferred_contact: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'Managed Print Services City of London | Financial Compliance | Secure Printing | PrintIQ London';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Secure managed print services City of London for financial institutions. FCA compliance, encrypted printing, 24/7 support. Financial district specialists. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'managed print services City of London, financial printing, secure printing, FCA compliance, banking printing');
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
          "Thank you! We'll contact you within 2 hours to discuss your City of London printing requirements."
        );
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          company_size: '',
          current_volume: '',
          security_requirements: '',
          compliance_needs: '',
          requirements: '',
          preferred_contact: ''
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

  const services = [
    {
      title: 'Financial Compliance Printing',
      description: 'Secure, auditable printing solutions meeting FCA and PCI DSS requirements for City financial institutions.',
      features: ['FCA Compliance', 'Audit Trails', 'Secure Print Release', 'Document Encryption'],
      icon: 'ri-shield-check-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20financial%20office%20in%20City%20of%20London%20with%20secure%20printing%20systems%2C%20professional%20bankers%20using%20advanced%20multifunction%20printers%2C%20compliance%20documentation%2C%20clean%20corporate%20environment&width=400&height=300&seq=city1&orientation=landscape'
    },
    {
      title: 'High-Volume Production',
      description: 'Enterprise-grade printing solutions handling thousands of pages daily for major City corporations.',
      features: ['Industrial Capacity', 'Minimal Downtime', 'Automated Workflows', 'Cost Optimization'],
      icon: 'ri-printer-line',
      image: 'https://readdy.ai/api/search-image?query=high-volume%20printing%20facility%20in%20City%20of%20London%20financial%20district%2C%20industrial%20printers%20processing%20large%20documents%2C%20professional%20office%20environment%2C%20efficient%20workflow%20systems&width=400&height=300&seq=city2&orientation=landscape'
    },
    {
      title: 'Data Security Solutions',
      description: 'Military-grade security for sensitive financial documents with encrypted transmission and storage.',
      features: ['End-to-End Encryption', 'User Authentication', 'Secure Deletion', 'Access Controls'],
      icon: 'ri-lock-line',
      image: 'https://readdy.ai/api/search-image?query=secure%20document%20management%20in%20City%20of%20London%20bank%2C%20encrypted%20printing%20systems%2C%20cybersecurity%20professionals%2C%20modern%20financial%20technology%20environment&width=400&height=300&seq=city3&orientation=landscape'
    },
    {
      title: '24/7 City Support',
      description: 'Round-the-clock technical support for City businesses that never sleep, with 1-hour response times.',
      features: ['24/7 Availability', '1-Hour Response', 'On-Site Engineers', 'Remote Monitoring'],
      icon: 'ri-customer-service-2-line',
      image: 'https://readdy.ai/api/search-image?query=technical%20support%20engineer%20working%20late%20night%20in%20City%20of%20London%20office%2C%2024%2F7%20service%20support%2C%20professional%20maintenance%20of%20printing%20equipment%2C%20modern%20corporate%20setting&width=400&height=300&seq=city4&orientation=landscape'
    }
  ];

  const benefits = [
    {
      icon: 'ri-bank-line',
      title: 'Financial Sector Expertise',
      description: 'Specialized knowledge of banking, insurance, and investment firm requirements.'
    },
    {
      icon: 'ri-shield-star-line',
      title: 'Regulatory Compliance',
      description: 'Full compliance with FCA, GDPR, and industry-specific regulations.'
    },
    {
      icon: 'ri-time-line',
      title: 'Rapid Response',
      description: 'Emergency support within 1 hour for critical City operations.'
    },
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Cost Efficiency',
      description: 'Reduce printing costs by up to 40% with optimized workflows.'
    }
  ];

  const cityClients = [
    {
      type: 'Investment Banks',
      description: 'Secure, high-volume printing for trading floors and client presentations.',
      features: ['Real-time reporting', 'Confidential documents', 'High-speed output', 'Compliance tracking']
    },
    {
      type: 'Insurance Companies',
      description: 'Policy documentation and claims processing with full audit trails.',
      features: ['Policy printing', 'Claims documentation', 'Regulatory reporting', 'Secure archiving']
    },
    {
      type: 'Law Firms',
      description: 'Legal document production with enhanced security and version control.',
      features: ['Case file management', 'Court document preparation', 'Client confidentiality', 'Version tracking']
    },
    {
      type: 'Accounting Firms',
      description: 'Financial reporting and audit documentation with compliance features.',
      features: ['Audit trails', 'Financial reports', 'Tax documentation', 'Client billing']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=City%20of%20London%20financial%20district%20skyline%20with%20modern%20skyscrapers%2C%20professional%20business%20environment%2C%20banking%20towers%2C%20corporate%20headquarters%2C%20prestigious%20financial%20center&width=1200&height=600&seq=cityhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Managed Print Services City of London
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Secure, compliant printing solutions for financial institutions in the heart of London's financial district
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#city-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Financial Print Quote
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

      {/* Emergency Support Banner */}
      <section className="bg-red-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-alarm-warning-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">24/7 CITY OF LONDON EMERGENCY SUPPORT</h3>
                <p className="text-red-100 text-sm">1-hour response • On-site engineers • Critical business continuity</p>
              </div>
            </div>
            <a
              href="tel:07743730963"
              className="bg-white text-red-600 px-6 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Call Now: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Specialized City of London Print Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tailored managed print services for the unique demands of London's financial district
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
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
              Why City Firms Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by leading financial institutions in the City of London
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

      {/* City Client Types */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving City of London Financial Institutions
            </h2>
            <p className="text-xl text-gray-600">
              Specialized solutions for every type of financial organization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cityClients.map((client, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {client.type}
                </h3>
                <p className="text-gray-600 mb-6">
                  {client.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {client.features.map((feature, idx) => (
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
      <section id="city-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your City of London Print Assessment
            </h2>
            <p className="text-xl text-blue-100">
              Specialized consultation for financial sector printing requirements
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="city-of-london-consultation"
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
                name="company_size"
                value={formData.company_size}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Company Size</option>
                <option value="50-100 employees">50-100 employees</option>
                <option value="100-500 employees">100-500 employees</option>
                <option value="500-1000 employees">500-1000 employees</option>
                <option value="1000+ employees">1000+ employees</option>
              </select>
              <select
                name="current_volume"
                value={formData.current_volume}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Monthly Print Volume</option>
                <option value="Under 10,000 pages">Under 10,000 pages</option>
                <option value="10,000-50,000 pages">10,000-50,000 pages</option>
                <option value="50,000-100,000 pages">50,000-100,000 pages</option>
                <option value="Over 100,000 pages">Over 100,000 pages</option>
              </select>
              <select
                name="security_requirements"
                value={formData.security_requirements}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus-border-transparent"
              >
                <option value="">Security Requirements</option>
                <option value="Basic security">Basic security</option>
                <option value="Enhanced security">Enhanced security</option>
                <option value="Financial grade security">Financial grade security</option>
                <option value="Military grade security">Military grade security</option>
              </select>
              <select
                name="compliance_needs"
                value={formData.compliance_needs}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus-border-transparent"
              >
                <option value="">Compliance Requirements</option>
                <option value="FCA Compliance">FCA Compliance</option>
                <option value="GDPR Only">GDPR Only</option>
                <option value="PCI DSS">PCI DSS</option>
                <option value="Multiple Regulations">Multiple Regulations</option>
              </select>
            </div>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus-border-transparent mb-6"
              placeholder="Describe your specific printing and security requirements..."
            ></textarea>

            <select
              name="preferred_contact"
              value={formData.preferred_contact}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
            >
              <option value="">Preferred Contact Method</option>
              <option value="Phone">Phone Call</option>
              <option value="Email">Email</option>
              <option value="On-site Visit">On-site Visit</option>
              <option value="Video Call">Video Call</option>
            </select>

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
              className="w-full bg-blue-600 hover:bg-blue-7
        7 disabled:bg-blue-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Get Financial Print Assessment'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              City of London Print Solutions FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about financial sector printing
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How do you ensure FCA compliance for financial printing?
              </h3>
              <p className="text-gray-600">
                Our systems provide complete audit trails, secure document handling, and encrypted transmission. All printing activities are logged with user authentication, timestamps, and document tracking to meet FCA regulatory requirements.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What security measures protect sensitive financial documents?
              </h3>
              <p className="text-gray-600">
                We implement end-to-end encryption, secure print release requiring user authentication, automatic document deletion, and access controls. All systems meet banking-grade security standards with regular penetration testing.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can you handle high-volume trading floor requirements?
              </h3>
              <p className="text-gray-600">
                Yes, our enterprise-grade systems handle thousands of pages per hour with minimal downtime. We provide redundant systems, instant failover, and 24/7 monitoring to ensure continuous operation during critical trading hours.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What's your emergency response time for City businesses?
              </h3>
              <p className="text-gray-600">
                We guarantee 1-hour response times for critical issues in the City of London. Our dedicated City support team includes on-site engineers available 24/7 to minimize business disruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CityOfLondonPage;
