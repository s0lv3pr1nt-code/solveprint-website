import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const WestminsterPage = () => {
  const [formData, setFormData] = useState({
    organization_name: '',
    contact_name: '',
    email: '',
    phone: '',
    organization_type: '',
    rental_duration: '',
    event_type: '',
    security_level: '',
    volume_requirements: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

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

      const response = await fetch('https://readdy.ai/api/form/d407q6e57099chcag320', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 2 hours to arrange your Westminster printer rental."
        );
        setFormData({
          organization_name: '',
          contact_name: '',
          email: '',
          phone: '',
          organization_type: '',
          rental_duration: '',
          event_type: '',
          security_level: '',
          volume_requirements: '',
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

  const rentalServices = [
    {
      title: 'Political & Government Rentals',
      description: 'Secure, confidential printing solutions for government offices and political organizations in Westminster.',
      features: ['Security clearance', 'Confidential handling', 'Rapid deployment', 'Government compliance'],
      icon: 'ri-government-line',
      image: 'https://readdy.ai/api/search-image?query=government%20office%20in%20Westminster%20with%20secure%20printing%20equipment%2C%20political%20professionals%20using%20confidential%20document%20systems%2C%20Houses%20of%20Parliament%20area%2C%20official%20government%20environment&width=400&height=300&seq=west1&orientation=landscape'
    },
    {
      title: 'Event & Conference Hire',
      description: 'Professional printing solutions for conferences, exhibitions, and events in Westminster venues.',
      features: ['Same-day setup', 'Event coordination', 'Technical support', 'Flexible terms'],
      icon: 'ri-calendar-event-line',
      image: 'https://readdy.ai/api/search-image?query=professional%20conference%20in%20Westminster%20venue%20with%20printing%20stations%2C%20event%20organizers%20setting%20up%20document%20services%2C%20modern%20conference%20facilities%2C%20business%20networking%20environment&width=400&height=300&seq=west2&orientation=landscape'
    },
    {
      title: 'Consulting Firm Solutions',
      description: 'Short-term and project-based printing rentals for consulting firms and advisory services.',
      features: ['Project-based terms', 'Scalable solutions', 'Professional output', 'Client presentation quality'],
      icon: 'ri-briefcase-line',
      image: 'https://readdy.ai/api/search-image?query=consulting%20firm%20office%20in%20Westminster%20with%20professional%20printing%20equipment%2C%20business%20consultants%20preparing%20client%20presentations%2C%20modern%20advisory%20office%20environment&width=400&height=300&seq=west3&orientation=landscape'
    },
    {
      title: 'Secure Document Handling',
      description: 'Enhanced security features for sensitive government and political document processing.',
      features: ['Encrypted printing', 'Access controls', 'Audit trails', 'Secure disposal'],
      icon: 'ri-shield-keyhole-line',
      image: 'https://readdy.ai/api/search-image?query=secure%20document%20processing%20in%20Westminster%20government%20office%2C%20encrypted%20printing%20systems%2C%20security%20professionals%20handling%20confidential%20materials%2C%20high-security%20environment&width=400&height=300&seq=west4&orientation=landscape'
    }
  ];

  const westminsterClients = [
    {
      type: 'Government Departments',
      description: 'Secure printing for civil service and government operations',
      features: ['Security clearance', 'Compliance standards', 'Confidential handling', 'Rapid response']
    },
    {
      type: 'Political Organizations',
      description: 'Confidential document services for political parties and MPs',
      features: ['Discretion assured', 'Flexible terms', 'Emergency support', 'Professional quality']
    },
    {
      type: 'Consulting Firms',
      description: 'Project-based rentals for advisory and consulting services',
      features: ['Short-term rentals', 'Scalable solutions', 'Client presentation quality', 'Professional support']
    },
    {
      type: 'Event Organizers',
      description: 'Conference and exhibition printing solutions',
      features: ['Same-day setup', 'Event coordination', 'Technical support', 'Flexible arrangements']
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Rapid Deployment',
      description: 'Equipment delivered and installed within 4 hours for urgent requirements'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Security Expertise',
      description: 'Specialized knowledge of government and political security requirements'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Discreet Service',
      description: 'Professional, confidential service for sensitive organizations'
    },
    {
      icon: 'ri-calendar-line',
      title: 'Flexible Terms',
      description: 'Daily, weekly, or monthly rentals to match project timelines'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* SEO Head */}
      <head>
        <title>Short-Term Printer Rental Westminster | Political & Government Printing | PrintIQ London</title>
        <meta name="description" content="Professional short-term printer rental Westminster for government offices, political organizations, and events. Secure document handling, rapid deployment, flexible terms. Call 07743730963." />
        <meta name="keywords" content="printer rental Westminster, government printing, political printing, event hire Westminster, secure document handling" />
        <link rel="canonical" href="https://printiq-london.com/areas/westminster" />
        <meta name="geo.region" content="GB-LND" />
        <meta name="geo.placename" content="Westminster, London" />
        <meta name="geo.position" content="51.4994;-0.1245" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "PrintIQ London - Westminster",
            "description": "Short-term printer rental and secure document handling for Westminster government offices and political organizations",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Westminster",
              "addressRegion": "London",
              "addressCountry": "GB"
            },
            "telephone": "07743730963",
            "serviceArea": "Westminster, London",
            "priceRange": "££"
          })}
        </script>
      </head>

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(153, 27, 27, 0.8), rgba(185, 28, 28, 0.8)), url('https://readdy.ai/api/search-image?query=Westminster%20London%20with%20Houses%20of%20Parliament%2C%20Big%20Ben%2C%20government%20buildings%2C%20political%20district%2C%20professional%20government%20area%2C%20iconic%20London%20landmarks&width=1200&height=600&seq=westhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Short-Term Printer Rental Westminster
          </h1>
          <p className="text-xl sm:text-2xl text-red-100 mb-8 max-w-4xl mx-auto">
            Secure, confidential printing solutions for government offices, political organizations, and Westminster events
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#westminster-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Secure Rental Quote
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-red-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Urgent: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Emergency Support Banner */}
      <section className="bg-blue-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-government-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">WESTMINSTER GOVERNMENT SUPPORT</h3>
                <p className="text-blue-100 text-sm">4-hour deployment • Security cleared • Confidential service</p>
              </div>
            </div>
            <a
              href="tel:07743730963"
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Call Now: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Rental Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Westminster Printer Rental Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized short-term rentals for government, political, and event requirements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {rentalServices.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                      <i className={`${service.icon} text-2xl text-red-600`}></i>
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
                          <span className="text-gray-7

70">{feature}</span>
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
              Why Westminster Chooses Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by government offices and political organizations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className={`${benefit.icon} text-3xl text-red-600`}></i>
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

      {/* Westminster Clients */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving Westminster Organizations
            </h2>
            <p className="text-xl text-gray-600">
              Specialized solutions for government and political sector
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {westminsterClients.map((client, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-red-50 to-red-100 rounded-3xl p-8 hover:shadow-lg transition-all"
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
                      <i className="ri-check-line text-red-600"></i>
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
      <section id="westminster-consultation" className="py-20 px-4 bg-gradient-to-r from-red-600 to-red-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Westminster Rental Quote
            </h2>
            <p className="text-xl text-red-100">
              Secure, confidential printing solutions for government and political needs
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="westminster-rental-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="organization_name"
                value={formData.organization_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Organization Name"
              />
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Contact Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Phone Number"
              />
              <select
                name="organization_type"
                value={formData.organization_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Organization Type</option>
                <option value="Government Department">Government Department</option>
                <option value="Political Organization">Political Organization</option>
                <option value="Consulting Firm">Consulting Firm</option>
                <option value="Event Organizer">Event Organizer</option>
                <option value="Other">Other</option>
              </select>
              <select
                name="rental_duration"
                value={formData.rental_duration}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Rental Duration</option>
                <option value="1-3 days">1-3 days</option>
                <option value="1 week">1 week</option>
                <option value="2-4 weeks">2-4 weeks</option>
                <option value="1-3 months">1-3 months</option>
                <option value="Ongoing project">Ongoing project</option>
              </select>
              <select
                name="event_type"
                value={formData.event_type}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Event/Project Type</option>
                <option value="Conference">Conference</option>
                <option value="Exhibition">Exhibition</option>
                <option value="Government meeting">Government meeting</option>
                <option value="Political event">Political event</option>
                <option value="Consulting project">Consulting project</option>
                <option value="Other">Other</option>
              </select>
              <select
                name="security_level"
                value={formData.security_level}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="">Security Requirements</option>
                <option value="Standard">Standard</option>
                <option value="Enhanced">Enhanced</option>
                <option value="Government grade">Government grade</option>
                <option value="Classified handling">Classified handling</option>
              </select>
            </div>

            <select
              name="volume_requirements"
              value={formData.volume_requirements}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent mb-6"
            >
              <option value="">Expected Volume</option>
              <option value="Under 1,000 pages">Under 1,000 pages</option>
              <option value="1,000-5,000 pages">1,000-5,000 pages</option>
              <option value="5,000-10,000 pages">5,000-10,000 pages</option>
              <option value="Over 10,000 pages">Over 10,000 pages</option>
            </select>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent mb-6"
              placeholder="Describe your specific requirements, security needs, and timeline..."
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
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Get Secure Rental Quote'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Westminster Rental FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about government and political printing rentals
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How quickly can equipment be deployed for urgent government needs?
              </h3>
              <p className="text-gray-600">
                We can deploy equipment within 4 hours for urgent government requirements. Our team is security cleared and familiar with Westminster building access procedures.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What security measures are in place for confidential documents?
              </h3>
              <p className="text-gray-600">
                All equipment includes secure print release, encrypted transmission, user authentication, and automatic document deletion. We provide audit trails and comply with government security standards.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can you provide equipment for same-day events and conferences?
              </h3>
              <p className="text-gray-600">
                Yes, we offer same-day setup for events and conferences. Our team coordinates with venue management and provides on-site technical support throughout your event.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Are your staff security cleared for government premises?
              </h3>
              <p className="text-gray-600">
                Yes, our Westminster team includes security-cleared engineers who can work in government buildings and handle classified materials according to official procedures.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WestminsterPage;
