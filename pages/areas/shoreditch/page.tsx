import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const ShoreditchPage = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_name: '',
    email: '',
    phone: '',
    company_stage: '',
    team_size: '',
    lease_duration: '',
    cloud_integration: '',
    flexibility_needs: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'Printer Lease Shoreditch Tech | Startup-Friendly Cloud Integration | PrintIQ London';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Flexible printer lease Shoreditch for tech startups and scale-ups. Cloud workflow integration, short-term contracts, rapid deployment. Startup-friendly pricing. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'printer lease Shoreditch tech, startup printing, cloud integration, flexible leasing Shoreditch, tech company printing');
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
          "Thank you! We'll contact you within 4 hours to discuss your Shoreditch tech startup printing needs."
        );
        setFormData({
          company_name: '',
          contact_name: '',
          email: '',
          phone: '',
          company_stage: '',
          team_size: '',
          lease_duration: '',
          cloud_integration: '',
          flexibility_needs: '',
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

  const techServices = [
    {
      title: 'Startup-Friendly Leasing',
      description: 'Flexible, low-commitment leasing designed for fast-growing Shoreditch tech startups and scale-ups.',
      features: ['Short-term contracts', 'Scalable agreements', 'No long commitments', 'Growth-friendly terms'],
      icon: 'ri-rocket-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20tech%20startup%20office%20in%20Shoreditch%20with%20young%20entrepreneurs%20using%20advanced%20printing%20equipment%2C%20innovative%20workspace%2C%20creative%20technology%20environment%2C%20trendy%20East%20London%20setting&width=400&height=300&seq=shoreditch1&orientation=landscape'
    },
    {
      title: 'Cloud Workflow Integration',
      description: 'Seamless integration with cloud platforms and digital workflows popular among Shoreditch tech companies.',
      features: ['Google Workspace sync', 'Microsoft 365 integration', 'Slack notifications', 'API connectivity'],
      icon: 'ri-cloud-line',
      image: 'https://readdy.ai/api/search-image?query=cloud%20integration%20setup%20in%20Shoreditch%20tech%20office%2C%20developers%20working%20with%20digital%20workflows%2C%20modern%20printing%20systems%20connected%20to%20cloud%20services%2C%20innovative%20technology%20workspace&width=400&height=300&seq=shoreditch2&orientation=landscape'
    },
    {
      title: 'Agile Support Model',
      description: "Fast, responsive support that matches the pace of Shoreditch's dynamic tech ecosystem.",
      features: ['2-hour response', 'Remote diagnostics', 'Agile methodology', 'Tech-savvy engineers'],
      icon: 'ri-speed-line',
      image: 'https://readdy.ai/api/search-image?query=agile%20tech%20support%20in%20Shoreditch%20startup%20office%2C%20IT%20engineers%20providing%20rapid%20assistance%2C%20modern%20technology%20troubleshooting%2C%20fast-paced%20tech%20environment&width=400&height=300&seq=shoreditch3&orientation=landscape'
    },
    {
      title: 'Scale-Up Solutions',
      description: 'Equipment and services that grow with your Shoreditch startup from seed to Series A and beyond.',
      features: ['Modular scaling', 'Upgrade pathways', 'Volume discounts', 'Enterprise migration'],
      icon: 'ri-line-chart-line',
      image: 'https://readdy.ai/api/search-image?query=scaling%20tech%20company%20in%20Shoreditch%20with%20expanding%20printing%20infrastructure%2C%20growing%20startup%20team%2C%20modern%20office%20expansion%2C%20business%20growth%20environment&width=400&height=300&seq=shoreditch4&orientation=landscape'
    }
  ];

  const startupTypes = [
    {
      type: 'Early-Stage Startups',
      description: 'Flexible solutions for pre-seed and seed stage companies',
      features: ['Month-to-month options', 'Minimal upfront costs', 'Basic cloud integration', 'Startup discounts']
    },
    {
      type: 'Scale-Up Companies',
      description: 'Growing solutions for Series A and B companies',
      features: ['Scalable infrastructure', 'Advanced integrations', 'Multi-location support', 'Enterprise features']
    },
    {
      type: 'Tech Agencies',
      description: 'Creative solutions for digital agencies and consultancies',
      features: ['Client presentation quality', 'Brand customization', 'Project-based billing', 'Creative workflows']
    },
    {
      type: 'Fintech Companies',
      description: 'Secure solutions for financial technology startups',
      features: ['Enhanced security', 'Compliance features', 'Audit trails', 'Encrypted printing']
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Rapid Setup',
      description: 'Equipment deployed within 24 hours for urgent startup needs'
    },
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Startup Pricing',
      description: 'Special rates and flexible payment terms for growing companies'
    },
    {
      icon: 'ri-cloud-line',
      title: 'Tech Integration',
      description: 'Native integration with popular startup tools and platforms'
    },
    {
      icon: 'ri-team-line',
      title: 'Growth Support',
      description: 'Solutions that scale from 5 to 500+ employees'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-purple-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(88, 28, 135, 0.8), rgba(124, 58, 237, 0.8)), url('https://readdy.ai/api/search-image?query=Shoreditch%20tech%20district%20with%20modern%20startup%20offices%2C%20creative%20technology%20companies%2C%20trendy%20East%20London%20area%2C%20innovative%20business%20environment%2C%20tech%20entrepreneurs&width=1200&height=600&seq=shoreditchhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Printer Lease Shoreditch Tech
          </h1>
          <p className="text-xl sm:text-2xl text-purple-100 mb-8 max-w-4xl mx-auto">
            Flexible, startup-friendly printing solutions with cloud integration for Shoreditch's thriving tech ecosystem
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#shoreditch-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Startup Quote
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-purple-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Tech Support: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Tech Support Banner */}
      <section className="bg-green-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-rocket-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">SHOREDITCH TECH SPECIALISTS</h3>
                <p className="text-green-100 text-sm">24-hour setup • Cloud integration • Startup-friendly terms</p>
              </div>
            </div>
            <a
              href="#shoreditch-consultation"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Get Tech Quote
            </a>
          </div>
        </div>
      </section>

      {/* Tech Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Shoreditch Tech Printing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Innovative printing solutions designed for the unique needs of Shoreditch's tech startups
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {techServices.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                      <i className={`${service.icon} text-2xl text-purple-600`}></i>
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
              Why Shoreditch Startups Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by innovative tech companies across East London
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className={`${benefit.icon} text-3xl text-purple-600`}></i>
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

      {/* Startup Types */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving Shoreditch's Tech Ecosystem
            </h2>
            <p className="text-xl text-gray-600">
              Specialized solutions for every stage of startup growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {startupTypes.map((startup, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {startup.type}
                </h3>
                <p className="text-gray-600 mb-6">
                  {startup.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {startup.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <i className="ri-check-line text-purple-600"></i>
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
      <section id="shoreditch-consultation" className="py-20 px-4 bg-gradient-to-r from-purple-600 to-purple-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Shoreditch Tech Quote
            </h2>
            <p className="text-xl text-purple-100">
              Flexible, startup-friendly printing solutions with cloud integration
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="shoreditch-tech-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Company Name"
              />
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Contact Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Phone Number"
              />
              <select
                name="company_stage"
                value={formData.company_stage}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Company Stage</option>
                <option value="Pre-seed">Pre-seed</option>
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B+">Series B+</option>
                <option value="Established">Established</option>
              </select>
              <select
                name="team_size"
                value={formData.team_size}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Team Size</option>
                <option value="1-10 people">1-10 people</option>
                <option value="11-25 people">11-25 people</option>
                <option value="26-50 people">26-50 people</option>
                <option value="51-100 people">51-100 people</option>
                <option value="100+ people">100+ people</option>
              </select>
              <select
                name="lease_duration"
                value={formData.lease_duration}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Preferred Lease Duration</option>
                <option value="Month-to-month">Month-to-month</option>
                <option value="6 months">6 months</option>
                <option value="12 months">12 months</option>
                <option value="24 months">24 months</option>
                <option value="Flexible">Flexible</option>
              </select>
              <select
                name="cloud_integration"
                value={formData.cloud_integration}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Cloud Integration Needs</option>
                <option value="Google Workspace">Google Workspace</option>
                <option value="Microsoft 365">Microsoft 365</option>
                <option value="Slack integration">Slack integration</option>
                <option value="Custom API">Custom API</option>
                <option value="Multiple platforms">Multiple platforms</option>
              </select>
            </div>

            <select
              name="flexibility_needs"
              value={formData.flexibility_needs}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-6"
            >
              <option value="">Flexibility Requirements</option>
              <option value="Rapid scaling">Rapid scaling</option>
              <option value="Seasonal adjustments">Seasonal adjustments</option>
              <option value="Project-based usage">Project-based usage</option>
              <option value="Multi-location">Multi-location</option>
              <option value="Standard">Standard</option>
            </select>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-6"
              placeholder="Describe your startup's specific printing needs, growth plans, and technical requirements..."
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
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Get Startup Printing Quote'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Shoreditch Tech FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about startup printing solutions
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can we start with a small setup and scale up as we grow?
              </h3>
              <p className="text-gray-600">
                Absolutely! Our flexible agreements allow you to start with basic equipment and add more as your team grows. We offer seamless upgrade paths from startup to enterprise solutions.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How does cloud integration work with our existing tools?
              </h3>
              <p className="text-gray-600">
                Our systems integrate natively with Google Workspace, Microsoft 365, Slack, and other popular startup tools. We can also provide custom API integration for your specific workflow needs.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What if we need to relocate or expand to multiple offices?
              </h3>
              <p className="text-gray-600">
                Our flexible agreements support office relocations and multi-location setups. We can quickly deploy equipment to new locations and provide centralized management across all sites.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Do you offer special pricing for early-stage startups?
              </h3>
              <p className="text-gray-600">
                Yes, we offer startup-friendly pricing with flexible payment terms, reduced upfront costs, and special rates for pre-seed and seed stage companies. Contact us for custom pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ShoreditchPage;
