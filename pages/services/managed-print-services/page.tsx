import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const ManagedPrintServicesPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    current_monthly_spend: '',
    number_of_devices: '',
    main_challenges: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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
        'https://readdy.ai/api/form/managed-print-audit',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus('Thank you! We\'ll contact you within 24 hours to schedule your free print audit.');
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          current_monthly_spend: '',
          number_of_devices: '',
          main_challenges: ''
        });
      } else {
        setSubmitStatus('Something went wrong. Please try again or call us directly.');
      }
    } catch (error) {
      setSubmitStatus('Something went wrong. Please try again or call us directly.');
    }

    setIsSubmitting(false);
  };

  const mpsProcess = [
    {
      step: '1',
      title: 'Audit',
      description: 'Comprehensive assessment of your current print environment, costs, and usage patterns',
      icon: 'ri-search-line',
      details: [
        'Device inventory and utilization analysis',
        'Cost per page calculation',
        'Workflow assessment',
        'Security evaluation'
      ]
    },
    {
      step: '2',
      title: 'Design',
      description: 'Custom solution design based on your specific business requirements and budget',
      icon: 'ri-draft-line',
      details: [
        'Right-sized device placement',
        'Workflow optimization',
        'Cost reduction strategies',
        'Technology recommendations'
      ]
    },
    {
      step: '3',
      title: 'Manage',
      description: 'Implementation and ongoing management of your optimized print infrastructure',
      icon: 'ri-settings-3-line',
      details: [
        'Device deployment and setup',
        'User training and support',
        'Supply management',
        'Performance monitoring'
      ]
    },
    {
      step: '4',
      title: 'Optimise',
      description: 'Continuous improvement and optimization to maximize efficiency and savings',
      icon: 'ri-line-chart-line',
      details: [
        'Regular performance reviews',
        'Cost analysis and reporting',
        'Technology updates',
        'Process refinement'
      ]
    }
  ];

  const benefits = [
    {
      title: 'Reduce Costs by 40%',
      description: 'Typical cost savings through optimized device placement and usage',
      icon: 'ri-money-pound-circle-line',
      stat: '40%'
    },
    {
      title: 'Improve Productivity',
      description: 'Streamlined workflows and reduced downtime',
      icon: 'ri-speed-up-line',
      stat: '25%'
    },
    {
      title: 'Enhanced Security',
      description: 'GDPR compliant printing with user authentication',
      icon: 'ri-shield-check-line',
      stat: '100%'
    },
    {
      title: 'Predictable Budgets',
      description: 'Fixed monthly costs with no surprise bills',
      icon: 'ri-calculator-line',
      stat: 'Fixed'
    }
  ];

  return (
    <>
      {/* SEO Head */}
      <div style={{ display: 'none' }}>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Managed Print Services London",
            "description": "Reduce printing costs by 40% with our comprehensive managed print services. Expert print fleet management across London with 4-hour support guarantee.",
            "provider": {
              "@type": "LocalBusiness",
              "name": "PrintIQ London",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "London",
                "addressCountry": "UK"
              },
              "telephone": "07743730963",
              "url": "https://printiq-london.co.uk"
            },
            "areaServed": {
              "@type": "City",
              "name": "London"
            },
            "serviceType": "Managed Print Services"
          })}
        </script>
      </div>

      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Reduce Costs by 40%: Managed Print Services London
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Professional print fleet management and cost reduction for London businesses. Comprehensive audit, design, management and optimization services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <a
                href="#free-audit"
                className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Free Print Audit
              </a>
              <a
                href="tel:02071234567"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Call: 07743730963
              </a>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Choose Managed Print Services?
              </h2>
              <p className="text-lg text-gray-600">
                Transform your print environment with measurable results
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <div className="w-8 h-8 flex items-center justify-center">
                      <i className={`${benefit.icon} text-2xl text-blue-600`}></i>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">{benefit.stat}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 4-Step MPS Process */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Our 4-Step MPS Process
              </h2>
              <p className="text-lg text-gray-600">
                Proven methodology for print optimization and cost reduction
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mpsProcess.map((process, index) => (
                <div key={index} className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all">
                  <div className="flex items-start mb-6">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-lg mr-4 flex-shrink-0">
                      {process.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{process.title}</h3>
                      <p className="text-gray-600 mb-4">{process.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {process.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start text-sm text-gray-700">
                        <div className="w-4 h-4 flex items-center justify-center mr-2 mt-0.5">
                          <i className="ri-check-line text-green-600"></i>
                        </div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Cost Comparison */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Typical Cost Savings
              </h2>
              <p className="text-lg text-gray-600">
                See how managed print services reduce your total cost of ownership
              </p>
            </div>

            <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-red-600 mb-4">Before MPS</h3>
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="text-3xl font-bold text-red-600 mb-2">£2,500</div>
                    <p className="text-gray-600 mb-4">Monthly print costs</p>
                    <ul className="text-left space-y-2 text-sm text-gray-700">
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-close-line text-red-500"></i>
                        </div>
                        <span>Uncontrolled printing</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-close-line text-red-500"></i>
                        </div>
                        <span>Inefficient device placement</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-close-line text-red-500"></i>
                        </div>
                        <span>Reactive maintenance</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-close-line text-red-500"></i>
                        </div>
                        <span>No usage visibility</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-bold text-green-600 mb-4">After MPS</h3>
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">£1,500</div>
                    <p className="text-gray-600 mb-4">Monthly print costs</p>
                    <ul className="text-left space-y-2 text-sm text-gray-700">
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-check-line text-green-500"></i>
                        </div>
                        <span>Everything in Standard plus:</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-check-line text-green-500"></i>
                        </div>
                        <span>Controlled print environment</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-check-line text-green-500"></i>
                        </div>
                        <span>Optimized device fleet</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-check-line text-green-500"></i>
                        </div>
                        <span>Proactive maintenance</span>
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-check-line text-green-500"></i>
                        </div>
                        <span>Detailed reporting</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <div className="bg-green-600 text-white rounded-xl p-6">
                  <div className="text-2xl font-bold mb-2">£12,000 Annual Savings</div>
                  <p className="text-green-100">40% cost reduction typical for London businesses</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Free Audit Form */}
        <section id="free-audit" className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                Get Your Free Print Audit
              </h2>
              <p className="text-lg sm:text-xl text-blue-100">
                Discover your potential savings with a comprehensive print assessment
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
              data-readdy-form
              id="managed-print-audit-form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Your Name"
                />
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Company Name"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Email Address"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Phone Number"
                />
                <input
                  type="text"
                  name="current_monthly_spend"
                  value={formData.current_monthly_spend}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Current Monthly Print Spend (£)"
                />
                <input
                  type="number"
                  name="number_of_devices"
                  value={formData.number_of_devices}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  placeholder="Number of Print Devices"
                />
              </div>

              <textarea
                name="main_challenges"
                value={formData.main_challenges}
                onChange={handleInputChange}
                rows={4}
                maxLength={500}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-6"
                placeholder="What are your main print-related challenges? (optional)"
              ></textarea>

              {submitStatus && (
                <div
                  className={`mb-6 p-4 rounded-xl text-sm ${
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
                {isSubmitting ? 'Submitting...' : 'Get Free Print Audit'}
              </button>
            </form>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default ManagedPrintServicesPage;
