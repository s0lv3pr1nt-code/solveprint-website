
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const PhotocopierLeasingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    lease_duration: '',
    device_type: '',
    monthly_volume: '',
    special_requirements: ''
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
    setSubmitStatus(''); // reset previous status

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
          "Thank you! We'll contact you within 24 hours with a custom leasing quote."
        );
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          lease_duration: '',
          device_type: '',
          monthly_volume: '',
          special_requirements: ''
        });
      } else {
        // Try to pull any error message from the server, otherwise fallback
        let errorMsg = 'Something went wrong. Please try again or call us directly.';
        try {
          const data = await response.json();
          if (data?.error) errorMsg = data.error;
        } catch (_) {
          // ignore parsing errors
        }
        setSubmitStatus(errorMsg);
      }
    } catch (error) {
      setSubmitStatus('Something went wrong. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const leasingBenefits = [
    {
      title: 'Lower Upfront Costs',
      description: 'No large capital expenditure - start from as little as £50/month',
      icon: 'ri-money-pound-circle-line'
    },
    {
      title: 'Tax Advantages',
      description: 'Lease payments are 100% tax deductible as business expenses',
      icon: 'ri-calculator-line'
    },
    {
      title: 'Latest Technology',
      description: 'Always have access to the newest features and capabilities',
      icon: 'ri-smartphone-line'
    },
    {
      title: 'Predictable Budgets',
      description: 'Fixed monthly payments make budgeting simple and accurate',
      icon: 'ri-line-chart-line'
    },
    {
      title: 'Maintenance Included',
      description: 'Full service and support included in your monthly payment',
      icon: 'ri-tools-line'
    },
    {
      title: 'Flexible Terms',
      description: 'From 1-day rentals to 5-year leases to suit your needs',
      icon: 'ri-calendar-check-line'
    }
  ];

  const leasingOptions = [
    {
      title: 'Short-Term Rental',
      duration: '1 Day - 6 Months',
      description: 'Perfect for temporary projects, events, or covering equipment downtime',
      features: [
        'Same-day delivery available',
        'No long-term commitment',
        'Ideal for project work',
        'Emergency replacement service'
      ],
      startingPrice: '£15/day',
      popular: false
    },
    {
      title: 'Standard Lease',
      duration: '12 - 36 Months',
      description: 'Most popular option for established businesses with predictable needs',
      features: [
        'Lower monthly payments',
        'Full maintenance included',
        'Upgrade options available',
        'Tax deductible payments'
      ],
      startingPrice: '£75/month',
      popular: true
    },
    {
      title: 'Long-Term Lease',
      duration: '3 - 5 Years',
      description: 'Best value for high-volume users with stable requirements',
      features: [
        'Lowest monthly rates',
        'Comprehensive service package',
        'Technology refresh options',
        'Volume discounts available'
      ],
      startingPrice: '£50/month',
      popular: false
    }
  ];

  const comparisonData = [
    {
      factor: 'Upfront Cost',
      buying: '£3,000 - £15,000',
      leasing: '£0 - First month only'
    },
    {
      factor: 'Monthly Cost',
      buying: '£200+ (maintenance)',
      leasing: '£75+ (all inclusive)'
    },
    {
      factor: 'Tax Benefits',
      buying: 'Depreciation only',
      leasing: '100% deductible'
    },
    {
      factor: 'Technology Updates',
      buying: 'Manual upgrades',
      leasing: 'Automatic refresh'
    },
    {
      factor: 'Maintenance',
      buying: 'Separate contract',
      leasing: 'Included'
    },
    {
      factor: 'End of Life',
      buying: 'Disposal costs',
      leasing: 'We handle removal'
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
            "name": "Photocopier Leasing & Rental London",
            "description":
              "Flexible photocopier leasing and rental solutions in London. From 1-day rentals to 5-year leases. All-inclusive packages with maintenance and support.",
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
            "serviceType": "Equipment Leasing"
          })}
        </script>
      </div>

      <div className="min-h-screen bg-gray-50">
        <Header />

        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Photocopier Leasing & Rental London
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Flexible leasing solutions from 1-day rentals to 5-year agreements. All-inclusive
              packages with maintenance, support and latest Konica Minolta technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <a
                href="#leasing-quote"
                className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Get Custom Quote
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

        {/* Leasing vs Buying Comparison */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Leasing vs Buying: The Smart Choice
              </h2>
              <p className="text-lg text-gray-600">
                Why 90% of London businesses choose leasing over purchasing
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 mb-12">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-4 font-bold text-gray-900">Factor</th>
                      <th className="text-center py-4 px-4 font-bold text-red-600">Buying</th>
                      <th className="text-center py-4 px-4 font-bold text-green-600">Leasing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.map((row, index) => (
                      <tr key={index} className="border-b border-gray-100">
                        <td className="py-4 px-4 font-medium text-gray-900">{row.factor}</td>
                        <td className="py-4 px-4 text-center text-red-600">{row.buying}</td>
                        <td className="py-4 px-4 text-center text-green-600 font-semibold">{row.leasing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {leasingBenefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className={`${benefit.icon} text-2xl text-blue-600`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leasing Options */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Flexible Leasing Terms
              </h2>
              <p className="text-lg text-gray-600">
                Choose the perfect lease duration for your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {leasingOptions.map((option, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all relative ${
                    option.popular ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  {option.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
                    <p className="text-blue-600 font-semibold mb-2">{option.duration}</p>
                    <p className="text-gray-600 text-sm mb-4">{option.description}</p>
                    <div className="text-2xl font-bold text-blue-600">From {option.startingPrice}</div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {option.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm text-gray-700">
                        <i className="ri-check-line text-green-600 mr-2 mt-0.5"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#leasing-quote"
                    className={`w-full py-3 px-6 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap text-center block ${
                      option.popular
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                    }`}
                  >
                    Get Quote
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                What's Included in Your Lease
              </h2>
              <p className="text-lg text-gray-600">
                Comprehensive all-inclusive packages with no hidden costs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-blue-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-blue-900 mb-6">Equipment & Installation</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <i className="ri-check-line text-blue-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Latest Konica Minolta equipment</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-blue-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Professional installation & setup</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-blue-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Network configuration</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-blue-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">User training</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-green-900 mb-6">Service & Support</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">4-hour London call-out guarantee</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">All parts & labour included</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Preventive maintenance</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Remote monitoring</span>
                  </li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-orange-900 mb-6">Supplies & Consumables</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <i className="ri-check-line text-orange-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Automatic toner delivery</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-orange-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Genuine Konica Minolta supplies</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-orange-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">All replacement parts</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-orange-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Usage monitoring</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-purple-900 mb-6">End of Lease</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <i className="ri-check-line text-purple-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Free equipment removal</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-purple-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Data wiping & security</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-purple-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Upgrade options available</span>
                  </li>
                  <li className="flex items-start">
                    <i className="ri-check-line text-purple-600 mr-3 mt-0.5"></i>
                    <span className="text-gray-700">Flexible renewal terms</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Leasing Quote Form */}
        <section id="leasing-quote" className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                Get Your Custom Leasing Quote
              </h2>
              <p className="text-lg sm:text-xl text-blue-100">
                Tailored leasing solutions for your specific business requirements
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
              data-readdy-form
              id="photocopier-leasing-quote-form"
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
                <select
                  name="lease_duration"
                  value={formData.lease_duration}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">Select Lease Duration</option>
                  <option value="short-term">Short-term (1 day - 6 months)</option>
                  <option value="standard">Standard (12 - 36 months)</option>
                  <option value="long-term">Long-term (3 - 5 years)</option>
                </select>
                <select
                  name="device_type"
                  value={formData.device_type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="">Select Device Type</option>
                  <option value="a4-desktop">A4 Desktop Printer</option>
                  <option value="a3-mfp">A3 Multifunction Printer</option>
                  <option value="high-volume">High Volume System</option>
                  <option value="not-sure">Not Sure - Need Advice</option>
                </select>
              </div>

              <input
                type="text"
                name="monthly_volume"
                value={formData.monthly_volume}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-4"
                placeholder="Estimated Monthly Print Volume (pages)"
              />

              <textarea
                name="special_requirements"
                value={formData.special_requirements}
                onChange={handleInputChange}
                rows={4}
                maxLength={500}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-6"
                placeholder="Any special requirements or questions? (optional)"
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
                {isSubmitting ? 'Submitting...' : 'Get Custom Leasing Quote'}
              </button>
            </form>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default PhotocopierLeasingPage;
