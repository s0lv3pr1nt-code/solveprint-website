import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const PaperCutPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    printers: '',
    users: '',
    currentSolution: '',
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

      const response = await fetch('https://readdy.ai/api/form/submit/papercut-implementation', {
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
          printers: '',
          users: '',
          currentSolution: '',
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

  const features = [
    {
      title: 'Cost Recovery & Billing',
      description: 'Automatically track and bill printing costs to departments, projects, or clients with detailed reporting.',
      features: ['Department Billing', 'Client Cost Recovery', 'Project Tracking', 'Automated Invoicing'],
      icon: 'ri-money-pound-circle-line'
    },
    {
      title: 'Follow-Me Printing',
      description: 'Secure printing that releases documents only when users authenticate at any printer in your network.',
      features: ['Secure Print Release', 'Any Printer Access', 'User Authentication', 'Document Security'],
      icon: 'ri-user-follow-line'
    },
    {
      title: 'User Tracking & Analytics',
      description: 'Comprehensive tracking of who prints what, when, and where with detailed analytics and reporting.',
      features: ['User Activity Logs', 'Print Analytics', 'Usage Reports', 'Trend Analysis'],
      icon: 'ri-bar-chart-box-line'
    },
    {
      title: 'Print Quotas & Rules',
      description: 'Set printing limits, enforce policies, and control access with flexible quota and rule systems.',
      features: ['User Quotas', 'Print Policies', 'Access Control', 'Automatic Restrictions'],
      icon: 'ri-shield-user-line'
    }
  ];

  const benefits = [
    {
      title: 'Reduce Print Costs',
      description: 'Cut printing expenses by up to 30%',
      icon: 'ri-price-tag-3-line'
    },
    {
      title: 'Improve Security',
      description: 'Eliminate confidential documents left at printers',
      icon: 'ri-lock-2-line'
    },
    {
      title: 'Track Usage',
      description: 'Complete visibility into printing activities',
      icon: 'ri-eye-line'
    },
    {
      title: 'Enforce Policies',
      description: 'Automatically apply printing rules and quotas',
      icon: 'ri-file-shield-line'
    }
  ];

  const industries = [
    {
      name: 'Legal Firms',
      description: 'Secure document handling with client billing integration',
      icon: 'ri-scales-3-line'
    },
    {
      name: 'Healthcare',
      description: 'HIPAA compliant printing with audit trails',
      icon: 'ri-hospital-line'
    },
    {
      name: 'Education',
      description: 'Student and staff quota management',
      icon: 'ri-graduation-cap-line'
    },
    {
      name: 'Finance',
      description: 'Secure printing for sensitive financial documents',
      icon: 'ri-bank-line'
    },
    {
      name: 'Government',
      description: 'Compliance and security for public sector',
      icon: 'ri-government-line'
    },
    {
      name: 'Corporate',
      description: 'Department cost allocation and control',
      icon: 'ri-building-line'
    }
  ];

  const faqs = [
    {
      question: 'How does PaperCut MF follow-me printing work?',
      answer: 'Users send print jobs to a virtual queue. Documents are only printed when the user authenticates at any printer using their ID card, PIN, or mobile device. This ensures confidential documents are never left unattended.'
    },
    {
      question: 'Can PaperCut integrate with our existing printers?',
      answer: 'Yes, PaperCut MF works with virtually all printer brands including Canon, HP, Xerox, Ricoh, and Konica Minolta. We can integrate with your existing fleet without requiring new hardware.'
    },
    {
      question: 'How accurate is the cost tracking and billing?',
      answer: 'PaperCut provides precise tracking down to individual pages, including color vs. black & white, paper size, and finishing options. Billing accuracy is typically 99.9% with detailed audit trails.'
    },
    {
      question: 'What reports are available?',
      answer: 'Comprehensive reports including user activity, department usage, cost analysis, environmental impact, printer utilization, and custom reports. All reports can be scheduled and automatically emailed.'
    },
    {
      question: 'How long does implementation take?',
      answer: 'Typical implementation takes 1-3 days depending on your printer fleet size and complexity. We handle all configuration, testing, and user training to ensure smooth deployment.'
    }
  ];

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Hero Section */}
        <section 
          className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-600 text-white py-20 px-4"
          style={{
            backgroundImage: `linear-gradient(rgba(5, 46, 22, 0.9), rgba(22, 101, 52, 0.8)), url('https://readdy.ai/api/search-image?query=modern%20office%20printer%20with%20secure%20card%20reader%20and%20user%20authentication%2C%20professional%20business%20environment%2C%20green%20and%20white%20color%20scheme%2C%20high-tech%20security%20features%2C%20London%20office%20setting%2C%20people%20using%20secure%20printing&width=1200&height=600&seq=papercut-hero&orientation=landscape')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                PaperCut MF Implementation London
              </h1>
              <p className="text-xl sm:text-2xl text-green-100 mb-8">
                Secure print software with cost recovery, follow-me printing, and comprehensive user tracking. Transform your printing environment with London's leading PaperCut specialists.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#consultation"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all cursor-pointer whitespace-nowrap text-center"
                >
                  Get Free Demo
                </a>
                <a
                  href="tel:07743730963"
                  className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-green-900 transition-all cursor-pointer whitespace-nowrap text-center"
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
                <span className="font-semibold">PAPERCUT SUPPORT AVAILABLE</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
                <span className="text-sm">Expert Implementation & Support</span>
                <a href="tel:07743730963" className="font-bold hover:underline cursor-pointer">
                  07743730963
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                Complete PaperCut MF Features
              </h2>
              <p className="text-xl text-gray-600">
                Everything you need for secure, controlled, and cost-effective printing
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className={`${feature.icon} text-2xl text-green-600`}></i>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {feature.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {feature.features.map((item, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-check-line text-green-600 text-sm"></i>
                            </div>
                            <span className="text-sm text-gray-700">{item}</span>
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
                Why London Businesses Choose PaperCut MF
              </h2>
              <p className="text-xl text-gray-600">
                Proven benefits for organizations of all sizes
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className={`${benefit.icon} text-2xl text-green-600`}></i>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Industry-Specific Solutions
              </h2>
              <p className="text-xl text-gray-600">
                Tailored PaperCut implementations for every sector
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {industries.map((industry, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className={`${industry.icon} text-2xl text-green-600`}></i>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{industry.name}</h3>
                  <p className="text-gray-600 text-sm">{industry.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Our PaperCut Implementation Process
              </h2>
              <p className="text-xl text-gray-600">
                Professional deployment with minimal disruption
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Assessment</h3>
                <p className="text-gray-600 text-sm">Analyze your current printing environment and requirements</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Planning</h3>
                <p className="text-gray-600 text-sm">Design custom configuration and deployment strategy</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Installation</h3>
                <p className="text-gray-600 text-sm">Deploy PaperCut software and configure all printers</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Testing</h3>
                <p className="text-gray-600 text-sm">Comprehensive testing and system validation</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  5
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Training</h3>
                <p className="text-gray-600 text-sm">User training and ongoing support setup</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about PaperCut MF implementation
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Form */}
        <section id="consultation" className="py-16 px-4 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Get Your Free PaperCut Demo
              </h2>
              <p className="text-xl text-gray-600">
                See how PaperCut MF can transform your printing environment
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8" data-readdy-form>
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    placeholder="07743730963"
                  />
                </div>
                <div>
                  <label htmlFor="printers" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Printers
                  </label>
                  <select
                    id="printers"
                    name="printers"
                    value={formData.printers}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  >
                    <option value="">Select range</option>
                    <option value="1-5">1-5 printers</option>
                    <option value="6-15">6-15 printers</option>
                    <option value="16-30">16-30 printers</option>
                    <option value="31-50">31-50 printers</option>
                    <option value="50+">50+ printers</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="users" className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of Users
                  </label>
                  <select
                    id="users"
                    name="users"
                    value={formData.users}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  >
                    <option value="">Select range</option>
                    <option value="1-25">1-25 users</option>
                    <option value="26-100">26-100 users</option>
                    <option value="101-500">101-500 users</option>
                    <option value="501-1000">501-1000 users</option>
                    <option value="1000+">1000+ users</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="currentSolution" className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Print Management Solution
                </label>
                <select
                  id="currentSolution"
                  name="currentSolution"
                  value={formData.currentSolution}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                >
                  <option value="">Select current solution</option>
                  <option value="none">No current solution</option>
                  <option value="basic-tracking">Basic print tracking</option>
                  <option value="papercut-ng">PaperCut NG</option>
                  <option value="other-solution">Other print management software</option>
                  <option value="manual-tracking">Manual tracking</option>
                </select>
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm resize-none"
                  placeholder="Tell us about your specific needs: cost recovery, follow-me printing, user quotas, reporting requirements, etc."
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm resize-none"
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
                    <span className="font-semibold">Thank you! Your demo request has been submitted.</span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">
                    We'll contact you within 24 hours to schedule your free PaperCut demo.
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
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all cursor-pointer whitespace-nowrap"
              >
                {isSubmitting ? 'Submitting...' : 'Request Free Demo'}
              </button>
            </form>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-green-800">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to Secure Your Printing?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Join thousands of organizations worldwide using PaperCut MF for secure, controlled printing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <a
                href="#consultation"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Get Free Demo
              </a>
              <a
                href="tel:07743730963"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-green-900 transition-all cursor-pointer whitespace-nowrap text-center"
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
          "name": "PaperCut MF Implementation London",
          "description": "Professional PaperCut MF implementation with secure print software, cost recovery, follow-me printing, and comprehensive user tracking for London businesses.",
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
          "serviceType": ["PaperCut Implementation", "Secure Print Software", "Print Tracking", "Cost Recovery Systems"],
          "offers": {
            "@type": "Offer",
            "description": "Free PaperCut MF demo and consultation"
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

export default PaperCutPage;
