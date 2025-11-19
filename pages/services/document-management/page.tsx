
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const DocumentManagementPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    employees: '',
    currentSystem: '',
    requirements: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/submit/document-management-consultation', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          employees: '',
          currentSystem: '',
          requirements: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const solutions = [
    {
      title: 'Digital Document Workflow',
      description: 'Transform your paper-based processes into efficient digital workflows with automated routing and approval systems.',
      features: ['Automated Document Routing', 'Digital Approval Workflows', 'Version Control', 'Audit Trails'],
      icon: 'ri-flow-chart'
    },
    {
      title: 'DMS Implementation',
      description: 'Complete Document Management System setup with training and ongoing support for your London business.',
      features: ['System Configuration', 'Data Migration', 'User Training', 'Ongoing Support'],
      icon: 'ri-database-2-line'
    },
    {
      title: 'Paperless Office Solutions',
      description: 'Eliminate paper clutter with comprehensive digital transformation strategies tailored for London businesses.',
      features: ['Digital Filing Systems', 'Cloud Integration', 'Mobile Access', 'Backup Solutions'],
      icon: 'ri-file-cloud-line'
    },
    {
      title: 'Security & Compliance',
      description: 'Ensure your documents meet GDPR and industry compliance requirements with advanced security features.',
      features: ['GDPR Compliance', 'Access Controls', 'Encryption', 'Compliance Reporting'],
      icon: 'ri-shield-check-line'
    }
  ];

  const benefits = [
    {
      title: 'Reduce Costs',
      description: 'Cut printing and storage costs by up to 60%',
      icon: 'ri-money-pound-circle-line'
    },
    {
      title: 'Improve Efficiency',
      description: 'Find documents 75% faster with digital search',
      icon: 'ri-speed-up-line'
    },
    {
      title: 'Enhance Security',
      description: 'Protect sensitive data with advanced encryption',
      icon: 'ri-lock-line'
    },
    {
      title: 'Ensure Compliance',
      description: 'Meet GDPR and industry regulations automatically',
      icon: 'ri-checkbox-circle-line'
    }
  ];

  const faqs = [
    {
      question: 'How long does DMS implementation take?',
      answer: 'Typical implementation takes 2-6 weeks depending on your document volume and complexity. We provide a detailed timeline during consultation.'
    },
    {
      question: 'Can you migrate our existing paper documents?',
      answer: 'Yes, we offer complete document scanning and digitization services to convert your paper archives into searchable digital files.'
    },
    {
      question: 'Is the system GDPR compliant?',
      answer: 'Absolutely. Our document management solutions are designed to meet GDPR requirements with built-in privacy controls and audit trails.'
    },
    {
      question: 'What ongoing support do you provide?',
      answer: 'We provide comprehensive support including user training, system updates, technical support, and regular system optimization.'
    }
  ];

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Hero Section */}
        <section 
          className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.9), rgba(37, 99, 235, 0.8)), url('https://readdy.ai/api/search-image?query=modern%20office%20digital%20transformation%20with%20documents%20flowing%20into%20cloud%20storage%2C%20professional%20business%20environment%2C%20clean%20minimalist%20design%2C%20blue%20and%20white%20color%20scheme%2C%20high-tech%20atmosphere%2C%20London%20office%20setting&width=1200&height=600&seq=doc-hero&orientation=landscape')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                Digital Document Management Solutions London
              </h1>
              <p className="text-xl sm:text-2xl text-blue-100 mb-8">
                Transform your paper-based processes into secure, efficient digital workflows. Expert DMS implementation and paperless office solutions for London businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#consultation"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all cursor-pointer whitespace-nowrap text-center"
                >
                  Get Free Consultation
                </a>
                <a
                  href="tel:07743730963"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
                >
                  Call: 07743730963
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contact Banner */}
        <section className="bg-orange-500 py-4 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
              <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-alarm-warning-line text-2xl"></i>
                </div>
                <span className="font-semibold">URGENT DOCUMENT RECOVERY AVAILABLE</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
                <span className="text-sm">24/7 Emergency Support</span>
                <a href="tel:07743730963" className="font-bold hover:underline cursor-pointer">
                  07743730963
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Complete Document Management Solutions
              </h2>
              <p className="text-xl text-gray-600">
                From digital workflows to paperless offices - we handle it all
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {solutions.map((solution, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className={`${solution.icon} text-2xl text-blue-600`}></i>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {solution.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {solution.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {solution.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-check-line text-green-600 text-sm"></i>
                            </div>
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Digital Document Management?
              </h2>
              <p className="text-xl text-gray-600">
                Proven benefits for London businesses
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className={`${benefit.icon} text-2xl text-blue-600`}></i>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Our Implementation Process
              </h2>
              <p className="text-xl text-gray-600">
                Seamless transition to digital document management
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Assessment</h3>
                <p className="text-gray-600 text-sm">Analyze your current document processes and requirements</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Design</h3>
                <p className="text-gray-600 text-sm">Create customized digital workflows and system architecture</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Implementation</h3>
                <p className="text-gray-600 text-sm">Deploy system, migrate data, and configure workflows</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Training</h3>
                <p className="text-gray-600 text-sm">Comprehensive user training and ongoing support</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about document management solutions
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Form */}
        <section id="consultation" className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Get Your Free Document Management Consultation
              </h2>
              <p className="text-xl text-gray-600">
                Let's discuss how we can transform your document processes
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-8" data-readdy-form>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="your.email@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    placeholder="07743730963"
                  />
                </div>
                <div>
                  <label htmlFor="employees" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Employees
                  </label>
                  <select
                    id="employees"
                    name="employees"
                    value={formData.employees}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="">Select range</option>
                    <option value="1-10">1-10 employees</option>
                    <option value="11-50">11-50 employees</option>
                    <option value="51-100">51-100 employees</option>
                    <option value="101-500">101-500 employees</option>
                    <option value="500+">500+ employees</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="currentSystem" className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Document System
                  </label>
                  <select
                    id="currentSystem"
                    name="currentSystem"
                    value={formData.currentSystem}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="">Select current system</option>
                    <option value="paper-based">Mostly Paper-Based</option>
                    <option value="basic-digital">Basic Digital Files</option>
                    <option value="existing-dms">Existing DMS</option>
                    <option value="mixed">Mixed Paper/Digital</option>
                    <option value="none">No System</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="requirements" className="block text-sm font-semibold text-gray-700 mb-2">
                  Specific Requirements
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                  placeholder="Tell us about your specific document management needs, compliance requirements, or challenges you're facing..."
                ></textarea>
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.requirements.length}/500 characters
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Additional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={3}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                  placeholder="Any additional information or questions..."
                ></textarea>
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.message.length}/500 characters
                </div>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-center space-x-2 text-green-800">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-check-circle-line text-xl"></i>
                    </div>
                    <span className="font-semibold">Thank you! Your consultation request has been submitted.</span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">
                    We'll contact you within 24 hours to schedule your free consultation.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <div className="flex items-center space-x-2 text-red-800">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-error-warning-line text-xl"></i>
                    </div>
                    <span className="font-semibold">There was an error submitting your request.</span>
                  </div>
                  <p className="text-red-700 text-sm mt-1">
                    Please try again or call us directly at 07743730963.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all cursor-pointer whitespace-nowrap"
              >
                {isSubmitting ? 'Submitting...' : 'Request Free Consultation'}
              </button>
            </form>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Go Paperless?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join hundreds of London businesses who have transformed their document processes
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <a
                href="#consultation"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Start Your Journey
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

        <Footer />
      </div>

      {/* SEO Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Digital Document Management Solutions London",
          "description": "Professional document management system implementation, digital workflow solutions, and paperless office transformation for London businesses.",
          "provider": {
            "@type": "Organization",
            "name": "PrintIQ London",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "London",
              "@country": "GB"
            },
            "telephone": "07743730963"
          },
          "areaServed": "London",
          "serviceType": ["Document Management Systems", "Digital Workflow Implementation", "Paperless Office Solutions", "DMS Implementation"],
          "offers": {
            "@type": "Offer",
            "description": "Free consultation for document management solutions"
          }
        })}
      </script>

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })}
      </script>
    </>
  );
};

export default DocumentManagementPage;
