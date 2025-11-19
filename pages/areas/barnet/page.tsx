import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const BarnetPage = () => {
  const [formData, setFormData] = useState({
    school_name: '',
    contact_name: '',
    email: '',
    phone: '',
    school_type: '',
    student_count: '',
    current_volume: '',
    budget_range: '',
    lease_duration: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'School Photocopier Lease Barnet | £0.003 B&W £0.03 Colour | Education Printing | PrintIQ London';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Affordable school photocopier lease Barnet with unbeatable rates: £0.003 B&W, £0.03 colour. Managed print services for primary, secondary schools. Education specialists. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'school photocopier lease Barnet, education printing, school printing Barnet, managed print services schools, photocopier rental Barnet schools');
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
          "Thank you! We'll contact you within 24 hours to discuss your Barnet school printing needs."
        );
        setFormData({
          school_name: '',
          contact_name: '',
          email: '',
          phone: '',
          school_type: '',
          student_count: '',
          current_volume: '',
          budget_range: '',
          lease_duration: '',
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

  const schoolServices = [
    {
      title: 'Primary School Solutions',
      description: 'Cost-effective printing solutions designed specifically for Barnet primary schools with budget-friendly rates.',
      features: ['£0.003 B&W printing', '£0.03 colour printing', 'Child-safe equipment', 'Educational discounts'],
      icon: 'ri-school-line',
      image: 'https://readdy.ai/api/search-image?query=primary%20school%20classroom%20in%20Barnet%20with%20modern%20printing%20equipment%2C%20young%20students%20and%20teachers%20using%20educational%20printing%20systems%2C%20colorful%20learning%20environment%2C%20safe%20school%20setting&width=400&height=300&seq=barnet1&orientation=landscape'
    },
    {
      title: 'Secondary School Programs',
      description: 'Comprehensive managed print services for Barnet secondary schools with advanced features and student tracking.',
      features: ['Student ID integration', 'Department budgeting', 'Exam printing security', 'Volume discounts'],
      icon: 'ri-graduation-cap-line',
      image: 'https://readdy.ai/api/search-image?query=secondary%20school%20in%20Barnet%20with%20advanced%20printing%20systems%2C%20teenage%20students%20using%20secure%20printing%20stations%2C%20modern%20educational%20technology%2C%20professional%20school%20environment&width=400&height=300&seq=barnet2&orientation=landscape'
    },
    {
      title: 'Special Educational Needs',
      description: 'Accessible printing solutions for SEN schools in Barnet with specialized features and support.',
      features: ['Accessibility features', 'Large print options', 'Tactile interfaces', 'Specialized support'],
      icon: 'ri-heart-line',
      image: 'https://readdy.ai/api/search-image?query=special%20needs%20school%20in%20Barnet%20with%20accessible%20printing%20equipment%2C%20supportive%20teachers%20helping%20students%20with%20disabilities%2C%20inclusive%20educational%20environment%2C%20adaptive%20technology&width=400&height=300&seq=barnet3&orientation=landscape'
    },
    {
      title: 'Budget Management',
      description: 'Advanced cost control and budget management tools specifically designed for Barnet school administrators.',
      features: ['Real-time cost tracking', 'Department allocation', 'Usage reports', 'Budget alerts'],
      icon: 'ri-money-pound-circle-line',
      image: 'https://readdy.ai/api/search-image?query=school%20administrator%20in%20Barnet%20office%20reviewing%20printing%20budget%20reports%2C%20cost%20management%20systems%2C%20educational%20finance%20planning%2C%20professional%20school%20administration&width=400&height=300&seq=barnet4&orientation=landscape'
    }
  ];

  const barnetSchools = [
    {
      type: 'Primary Schools',
      description: 'Affordable printing solutions for Barnet primary education',
      features: ['£0.003 B&W rate', '£0.03 colour rate', 'Child-safe design', 'Educational content printing']
    },
    {
      type: 'Secondary Schools',
      description: 'Advanced systems for Barnet secondary education needs',
      features: ['Student tracking', 'Exam security', 'Department budgets', 'High-volume capacity']
    },
    {
      type: 'Academies & Free Schools',
      description: 'Flexible solutions for independent Barnet schools',
      features: ['Customized packages', 'Performance tracking', 'Cost optimization', 'Scalable systems']
    },
    {
      type: 'Special Schools',
      description: 'Accessible printing for SEN schools in Barnet',
      features: ['Accessibility compliance', 'Specialized interfaces', 'Support training', 'Adaptive features']
    }
  ];

  const benefits = [
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Lowest Rates',
      description: '£0.003 B&W and £0.03 colour - unbeatable education pricing'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'School Safety',
      description: 'Child-safe equipment with enhanced security features'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Education Specialists',
      description: 'Dedicated support team understanding school needs'
    },
    {
      icon: 'ri-calendar-line',
      title: 'Term-Time Support',
      description: 'Flexible service schedules matching school calendars'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* SEO Head */}
      <head>
        <title>School Photocopier Lease Barnet | £0.003 B&W £0.03 Colour | Education Printing | PrintIQ London</title>
        <meta name="description" content="Affordable school photocopier lease Barnet with unbeatable rates: £0.003 B&W, £0.03 colour. Managed print services for primary, secondary schools. Education specialists. Call 07743730963." />
        <meta name="keywords" content="school photocopier lease Barnet, education printing, school printing Barnet, managed print services schools, photocopier rental Barnet schools" />
        <link rel="canonical" href="https://printiq-london.com/areas/barnet" />
        <meta name="geo.region" content="GB-LND" />
        <meta name="geo.placename" content="Barnet, London" />
        <meta name="geo.position" content="51.6252;-0.1517" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "PrintIQ London - Barnet Schools",
            "description": "Affordable photocopier leasing and managed print services for Barnet schools with education-specific pricing",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Barnet",
              "addressRegion": "London",
              "addressCountry": "GB"
            },
            "telephone": "07743730963",
            "serviceArea": "Barnet, London",
            "priceRange": "£"
          })}
        </script>
      </head>

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(22, 101, 52, 0.8), rgba(34, 197, 94, 0.8)), url('https://readdy.ai/api/search-image?query=Barnet%20schools%20and%20educational%20facilities%2C%20modern%20school%20buildings%2C%20students%20and%20teachers%2C%20educational%20environment%2C%20North%20London%20suburban%20schools%2C%20learning%20community&width=1200&height=600&seq=barnethero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            School Photocopier Lease Barnet
          </h1>
          <p className="text-xl sm:text-2xl text-green-100 mb-8 max-w-4xl mx-auto">
            Unbeatable education rates: £0.003 B&W • £0.03 Colour printing for Barnet schools
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Special Education Pricing</h3>
            <div className="grid grid-cols-2 gap-4 text-lg">
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-3xl font-bold">£0.003</div>
                <div className="text-green-100">Black & White</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-3xl font-bold">£0.03</div>
                <div className="text-green-100">Colour Printing</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#barnet-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get School Quote
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-green-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Schools: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Education Support Banner */}
      <section className="bg-blue-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-graduation-cap-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">BARNET EDUCATION SPECIALISTS</h3>
                <p className="text-blue-100 text-sm">Term-time support • Education pricing • School-safe equipment</p>
              </div>
            </div>
            <a
              href="#barnet-consultation"
              className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Get Education Quote
            </a>
          </div>
        </div>
      </section>

      {/* School Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Barnet School Printing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized managed print services designed for Barnet educational institutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {schoolServices.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                      <i className={`${service.icon} text-2xl text-green-600`}></i>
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
              Why Barnet Schools Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by educational institutions across Barnet
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className={`${benefit.icon} text-3xl text-green-600`}></i>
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

      {/* Barnet Schools */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving All Barnet Educational Institutions
            </h2>
            <p className="text-xl text-gray-600">
              Specialized solutions for every type of school in Barnet
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {barnetSchools.map((school, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 hover:shadow-lg transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {school.type}
                </h3>
                <p className="text-gray-600 mb-6">
                  {school.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {school.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <i className="ri-check-line text-green-600"></i>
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
      <section id="barnet-consultation" className="py-20 px-4 bg-gradient-to-r from-green-600 to-green-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Contact Us / Get Started
            </h2>
            <p className="text-xl text-green-100">
              Tell us about your school's printing needs and we'll recommend the perfect solution
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="universal-contact-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Full Name"
              />
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Company Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Phone Number (Optional)"
              />
            </div>

            <select
              name="inquiry_type"
              value={formData.inquiry_type}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent mb-6"
            >
              <option value="">Select Inquiry Type</option>
              <option value="General Inquiry">General Inquiry</option>
              <option value="Request a Quote / Pricing">Request a Quote / Pricing</option>
              <option value="Photocopier Repair / Support">Photocopier Repair / Support</option>
              <option value="Leasing or Rental Question">Leasing or Rental Question</option>
              <option value="Schools & Education Services">Schools & Education Services</option>
            </select>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent mb-6"
              placeholder="Tell us about your school's specific printing needs, budget, timeline, or any special requirements..."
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
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Send My Enquiry'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Barnet Schools FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about school printing solutions
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How do the £0.003 B&W and £0.03 colour rates work?
              </h3>
              <p className="text-gray-600">
                These are our special education rates per page. You only pay for what you print, with no hidden costs. The rates include toner, maintenance, and support, making budgeting simple for schools.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can we track printing costs by department or class?
              </h3>
              <p className="text-gray-600">
                Yes, our systems provide detailed reporting by department, class, or individual user. This helps schools manage budgets effectively and understand printing patterns across different areas.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Is the equipment safe for use around children?
              </h3>
              <p className="text-gray-600">
                Absolutely. All our school equipment meets strict safety standards with child-safe designs, secure access controls, and safety features specifically designed for educational environments.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Do you provide training for school staff?
              </h3>
              <p className="text-gray-600">
                Yes, we provide comprehensive training for all school staff, including administrators and teachers. We also offer ongoing support and refresher training as needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BarnetPage;
