import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const HolbornPage = () => {
  const [formData, setFormData] = useState({
    firm_name: '',
    contact_name: '',
    email: '',
    phone: '',
    firm_type: '',
    case_volume: '',
    document_types: '',
    compliance_needs: '',
    storage_requirements: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'Document Management Holborn Legal Firms | DMS Implementation | Paperless Office | PrintIQ London';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional document management solutions for Holborn legal firms. DMS implementation, secure archiving, GDPR compliance. Digital workflow for law practices. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'document management Holborn legal, DMS implementation, legal document scanning, paperless office Holborn, law firm technology');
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
          "Thank you! We'll contact you within 4 hours to discuss your Holborn legal document management needs."
        );
        setFormData({
          firm_name: '',
          contact_name: '',
          email: '',
          phone: '',
          firm_type: '',
          case_volume: '',
          document_types: '',
          compliance_needs: '',
          storage_requirements: '',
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

  const dmsServices = [
    {
      title: 'Legal Case File Scanning',
      description: 'Comprehensive digitization of case files and legal documents for Holborn law firms with secure archiving.',
      features: ['High-volume scanning', 'OCR text recognition', 'Secure indexing', 'Version control'],
      icon: 'ri-file-text-line',
      image: 'https://readdy.ai/api/search-image?query=legal%20document%20scanning%20in%20Holborn%20law%20firm%20office%2C%20professional%20lawyers%20digitizing%20case%20files%2C%20secure%20document%20management%20systems%2C%20legal%20technology%20environment&width=400&height=300&seq=holborn1&orientation=landscape'
    },
    {
      title: 'Secure Digital Archiving',
      description: 'GDPR-compliant digital storage solutions for sensitive legal documents with advanced security features.',
      features: ['GDPR compliance', 'Encrypted storage', 'Access controls', 'Audit trails'],
      icon: 'ri-shield-keyhole-line',
      image: 'https://readdy.ai/api/search-image?query=secure%20digital%20archiving%20system%20in%20Holborn%20legal%20office%2C%20encrypted%20document%20storage%2C%20cybersecurity%20professionals%2C%20legal%20compliance%20technology&width=400&height=300&seq=holborn2&orientation=landscape'
    },
    {
      title: 'Workflow Integration',
      description: 'Seamless integration with legal practice management systems and court filing platforms.',
      features: ['Practice management sync', 'Court filing integration', 'Client portal access', 'Mobile compatibility'],
      icon: 'ri-flow-chart',
      image: 'https://readdy.ai/api/search-image?query=digital%20workflow%20integration%20in%20Holborn%20law%20firm%2C%20legal%20professionals%20using%20integrated%20document%20systems%2C%20modern%20legal%20technology%2C%20efficient%20case%20management&width=400&height=300&seq=holborn3&orientation=landscape'
    },
    {
      title: 'Compliance & Retention',
      description: 'Automated document retention policies and compliance monitoring for legal regulatory requirements.',
      features: ['Retention scheduling', 'Compliance monitoring', 'Automated alerts', 'Regulatory reporting'],
      icon: 'ri-calendar-check-line',
      image: 'https://readdy.ai/api/search-image?query=legal%20compliance%20monitoring%20in%20Holborn%20law%20office%2C%20document%20retention%20systems%2C%20regulatory%20compliance%20technology%2C%20professional%20legal%20administration&width=400&height=300&seq=holborn4&orientation=landscape'
    }
  ];

  const legalFirms = [
    {
      type: 'Commercial Law Firms',
      description: 'Document management for corporate and commercial legal practices',
      features: ['Contract management', 'Due diligence support', 'Client confidentiality', 'High-volume processing']
    },
    {
      type: 'Criminal Law Practices',
      description: 'Secure handling of sensitive criminal case documentation',
      features: ['Evidence management', 'Court filing integration', 'Secure access', 'Chain of custody']
    },
    {
      type: 'Family Law Specialists',
      description: 'Confidential document management for family legal matters',
      features: ['Privacy protection', 'Sensitive handling', 'Client portals', 'Secure sharing']
    },
    {
      type: 'Barristers Chambers',
      description: 'Specialized solutions for barristers and chambers in Holborn',
      features: ['Brief management', 'Court document prep', 'Research archiving', 'Mobile access']
    }
  ];

  const benefits = [
    {
      icon: 'ri-shield-check-line',
      title: 'Legal Compliance',
      description: 'Full GDPR and legal sector compliance with audit trails'
    },
    {
      icon: 'ri-search-line',
      title: 'Advanced Search',
      description: 'OCR and intelligent indexing for instant document retrieval'
    },
    {
      icon: 'ri-lock-line',
      title: 'Maximum Security',
      description: 'Bank-grade encryption and access controls for sensitive data'
    },
    {
      icon: 'ri-time-line',
      title: 'Rapid Implementation',
      description: 'Quick deployment with minimal disruption to legal operations'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(31, 41, 55, 0.8), rgba(55, 65, 81, 0.8)), url('https://readdy.ai/api/search-image?query=Holborn%20legal%20district%20with%20traditional%20law%20firm%20buildings%2C%20barristers%20chambers%2C%20legal%20professionals%2C%20historic%20London%20legal%20quarter%2C%20professional%20legal%20environment&width=1200&height=600&seq=holbornhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Document Management Holborn Legal Firms
          </h1>
          <p className="text-xl sm:text-2xl text-gray-100 mb-8 max-w-4xl mx-auto">
            Secure DMS implementation and digital workflows for law firms in London's premier legal district
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#holborn-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Legal DMS Quote
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Legal Support: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Legal Support Banner */}
      <section className="bg-blue-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-scales-3-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">HOLBORN LEGAL SPECIALISTS</h3>
                <p className="text-blue-100 text-sm">GDPR compliant • Secure archiving • Legal workflow integration</p>
              </div>
            </div>
            <a
              href="#holborn-consultation"
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Get Legal DMS Quote
            </a>
          </div>
        </div>
      </section>

      {/* DMS Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Holborn Legal Document Management Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized DMS implementation and digital workflows for law firms and legal practices
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {dmsServices.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                      <i className={`${service.icon} text-2xl text-gray-600`}></i>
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
              Why Holborn Legal Firms Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by leading law firms and barristers chambers
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className={`${benefit.icon} text-3xl text-gray-600`}></i>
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

      {/* Legal Firms */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving Holborn's Legal Community
            </h2>
            <p className="text-xl text-gray-600">
              Specialized solutions for every type of legal practice
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {legalFirms.map((firm, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {firm.type}
                </h3>
                <p className="text-gray-600 mb-6">
                  {firm.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {firm.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <i className="ri-check-line text-gray-600"></i>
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
      <section id="holborn-consultation" className="py-20 px-4 bg-gradient-to-r from-gray-600 to-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Holborn Legal DMS Assessment
            </h2>
            <p className="text-xl text-gray-100">
              Secure document management solutions for legal professionals
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="holborn-legal-dms-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="firm_name"
                value={formData.firm_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                placeholder="Law Firm Name"
              />
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                placeholder="Contact Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                placeholder="Phone Number"
              />
              <select
                name="firm_type"
                value={formData.firm_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              >
                <option value="">Type of Legal Practice</option>
                <option value="Commercial Law">Commercial Law</option>
                <option value="Criminal Law">Criminal Law</option>
                <option value="Family Law">Family Law</option>
                <option value="Barristers Chambers">Barristers Chambers</option>
                <option value="Corporate Law">Corporate Law</option>
                <option value="Other">Other</option>
              </select>
              <select
                name="case_volume"
                value={formData.case_volume}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              >
                <option value="">Monthly Case Volume</option>
                <option value="Under 50 cases">Under 50 cases</option>
                <option value="50-100 cases">50-100 cases</option>
                <option value="100-200 cases">100-200 cases</option>
                <option value="200-500 cases">200-500 cases</option>
                <option value="Over 500 cases">Over 500 cases</option>
              </select>
              <select
                name="document_types"
                value={formData.document_types}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              >
                <option value="">Primary Document Types</option>
                <option value="Contracts & Agreements">Contracts & Agreements</option>
                <option value="Court Documents">Court Documents</option>
                <option value="Case Files">Case Files</option>
                <option value="Client Correspondence">Client Correspondence</option>
                <option value="Research & Briefs">Research & Briefs</option>
                <option value="Mixed Documents">Mixed Documents</option>
              </select>
              <select
                name="compliance_needs"
                value={formData.compliance_needs}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent"
              >
                <option value="">Compliance Requirements</option>
                <option value="GDPR Only">GDPR Only</option>
                <option value="SRA Compliance">SRA Compliance</option>
                <option value="Court Requirements">Court Requirements</option>
                <option value="Client Confidentiality">Client Confidentiality</option>
                <option value="All Legal Standards">All Legal Standards</option>
              </select>
            </div>

            <select
              name="storage_requirements"
              value={formData.storage_requirements}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent mb-6"
            >
              <option value="">Storage Requirements</option>
              <option value="Cloud storage preferred">Cloud storage preferred</option>
              <option value="On-premise only">On-premise only</option>
              <option value="Hybrid solution">Hybrid solution</option>
              <option value="Secure off-site">Secure off-site</option>
              <option value="Flexible options">Flexible options</option>
            </select>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-gray-500 focus:border-transparent mb-6"
              placeholder="Describe your specific document management needs, current challenges, and compliance requirements..."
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
              className="w-full bg-gray-600 hover:bg-gray-700 disabled:bg-gray-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Get Legal DMS Assessment'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Holborn Legal DMS FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about legal document management
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How do you ensure GDPR compliance for legal documents?
              </h3>
              <p className="text-gray-600">
                Our systems are designed specifically for legal compliance, including GDPR, SRA requirements, and client confidentiality rules. We provide full audit trails, access controls, and automated retention policies.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can the system integrate with our existing practice management software?
              </h3>
              <p className="text-gray-600">
                Yes, we integrate with all major legal practice management systems including Aderant, Elite, LexisNexis, and others. We also provide API connectivity for custom integrations.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How quickly can case files be digitized and made searchable?
              </h3>
              <p className="text-gray-600">
                Our high-speed scanning with OCR technology can process thousands of pages per day. Documents become searchable immediately after processing, with intelligent indexing for instant retrieval.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What security measures protect sensitive legal information?
              </h3>
              <p className="text-gray-600">
                We implement bank-grade encryption, multi-factor authentication, role-based access controls, and comprehensive audit logging. All systems meet legal sector security standards and client confidentiality requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HolbornPage;
