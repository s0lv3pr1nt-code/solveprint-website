import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const CroydonPage = () => {
  const [formData, setFormData] = useState({
    school_name: '',
    contact_name: '',
    email: '',
    phone: '',
    school_type: '',
    student_count: '',
    repair_urgency: '',
    equipment_age: '',
    current_issues: '',
    requirements: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  useEffect(() => {
    document.title = 'Photocopier Repair Croydon Schools | £0.003 B&W £0.03 Colour | Emergency Service | PrintIQ London';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Expert photocopier repair Croydon schools with education rates: £0.003 B&W, £0.03 colour. 2-hour emergency response, term-time priority. School specialists. Call 07743730963.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier repair Croydon schools, school printer repair, education equipment service, emergency repair Croydon, school maintenance');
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
          "Thank you! We'll contact you within 2 hours to arrange your Croydon school repair service."
        );
        setFormData({
          school_name: '',
          contact_name: '',
          email: '',
          phone: '',
          school_type: '',
          student_count: '',
          repair_urgency: '',
          equipment_age: '',
          current_issues: '',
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

  const repairServices = [
    {
      title: 'Emergency School Repairs',
      description: 'Urgent repair services for Croydon schools with same-day response for critical equipment failures.',
      features: ['2-hour response', 'Same-day repairs', 'Emergency parts stock', 'Term-time priority'],
      icon: 'ri-tools-line',
      image: 'https://readdy.ai/api/search-image?query=emergency%20repair%20service%20in%20Croydon%20school%2C%20technician%20fixing%20photocopier%20equipment%2C%20urgent%20school%20maintenance%2C%20educational%20facility%20repair%20work&width=400&height=300&seq=croydon1&orientation=landscape'
    },
    {
      title: 'Preventive Maintenance',
      description: 'Scheduled maintenance programs to prevent breakdowns and extend equipment life in Croydon schools.',
      features: ['Regular servicing', 'Parts replacement', 'Performance optimization', 'Holiday scheduling'],
      icon: 'ri-calendar-check-line',
      image: 'https://readdy.ai/api/search-image?query=preventive%20maintenance%20in%20Croydon%20school%20office%2C%20technician%20performing%20scheduled%20service%20on%20printing%20equipment%2C%20professional%20school%20maintenance&width=400&height=300&seq=croydon2&orientation=landscape'
    },
    {
      title: 'Cost-Effective Solutions',
      description: 'Budget-friendly repair options with transparent pricing and education discounts for Croydon schools.',
      features: ['£0.003 B&W rate', '£0.03 colour rate', 'Education discounts', 'Fixed-price repairs'],
      icon: 'ri-money-pound-circle-line',
      image: 'https://readdy.ai/api/search-image?query=cost-effective%20repair%20solutions%20in%20Croydon%20school%2C%20budget-friendly%20maintenance%20service%2C%20school%20administrator%20reviewing%20repair%20costs%2C%20educational%20finance%20planning&width=400&height=300&seq=croydon3&orientation=landscape'
    },
    {
      title: 'Equipment Upgrades',
      description: 'Upgrade assessments and recommendations to improve efficiency and reduce ongoing repair costs.',
      features: ['Performance analysis', 'Upgrade recommendations', 'Trade-in options', 'Future-proofing'],
      icon: 'ri-arrow-up-circle-line',
      image: 'https://readdy.ai/api/search-image?query=equipment%20upgrade%20consultation%20in%20Croydon%20school%2C%20modern%20printing%20technology%20assessment%2C%20school%20staff%20reviewing%20new%20equipment%20options%2C%20educational%20technology%20planning&width=400&height=300&seq=croydon4&orientation=landscape'
    }
  ];

  const croydonSchools = [
    {
      type: 'Primary Schools',
      description: 'Gentle repair services for Croydon primary education equipment',
      features: ['£0.003 B&W rate', '£0.03 colour rate', 'Child-safe repairs', 'Quick turnaround']
    },
    {
      type: 'Secondary Schools',
      description: 'Comprehensive repair solutions for Croydon secondary schools',
      features: ['High-volume repairs', 'Exam period priority', 'Department coordination', 'Advanced diagnostics']
    },
    {
      type: 'Colleges & Sixth Forms',
      description: 'Professional repair services for Croydon further education',
      features: ['Complex equipment', 'Student services support', 'Administrative repairs', 'Flexible scheduling']
    },
    {
      type: 'Special Schools',
      description: 'Specialized repair services for SEN schools in Croydon',
      features: ['Accessibility focus', 'Gentle handling', 'Specialized training', 'Adaptive solutions']
    }
  ];

  const benefits = [
    {
      icon: 'ri-time-line',
      title: 'Rapid Response',
      description: '2-hour emergency response for critical school equipment'
    },
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Education Rates',
      description: '£0.003 B&W and £0.03 colour with school discounts'
    },
    {
      icon: 'ri-tools-line',
      title: 'Expert Technicians',
      description: 'Certified engineers specializing in education equipment'
    },
    {
      icon: 'ri-calendar-line',
      title: 'School-Friendly',
      description: 'Flexible scheduling around term times and school hours'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(153, 27, 27, 0.8), rgba(185, 28, 28, 0.8)), url('https://readdy.ai/api/search-image?query=Croydon%20schools%20and%20educational%20facilities%2C%20modern%20school%20buildings%20in%20South%20London%2C%20students%20and%20teachers%2C%20educational%20environment%2C%20suburban%20London%20schools&width=1200&height=600&seq=croydonhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Photocopier Repair Croydon Schools
          </h1>
          <p className="text-xl sm:text-2xl text-red-100 mb-8 max-w-4xl mx-auto">
            Emergency repair services with education rates: £0.003 B&W • £0.03 Colour for Croydon schools
          </p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Emergency Response</h3>
            <div className="grid grid-cols-2 gap-4 text-lg">
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-3xl font-bold">2 Hours</div>
                <div className="text-red-100">Response Time</div>
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <div className="text-3xl font-bold">Same Day</div>
                <div className="text-red-100">Repairs</div>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#croydon-consultation"
              className="bg-orange-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-600 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Emergency Repair
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-red-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Emergency: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Emergency Support Banner */}
      <section className="bg-orange-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <i className="ri-alarm-warning-line text-3xl"></i>
              <div>
                <h3 className="font-bold text-lg">CROYDON SCHOOL EMERGENCY REPAIRS</h3>
                <p className="text-orange-100 text-sm">2-hour response • Same-day service • Term-time priority</p>
              </div>
            </div>
            <a
              href="tel:07743730963"
              className="bg-white text-orange-600 px-6 py-3 rounded-xl font-semibold hover:bg-orange-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Call Now: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Repair Services */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Croydon School Repair Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized repair and maintenance services for Croydon educational institutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {repairServices.map((service, index) => (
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
              Why Croydon Schools Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted repair specialists for educational institutions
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

      {/* Croydon Schools */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Serving All Croydon Educational Institutions
            </h2>
            <p className="text-xl text-gray-600">
              Specialized repair services for every type of school in Croydon
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {croydonSchools.map((school, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-red-50 to-red-100 rounded-3xl p-8 hover:shadow-lg transition-all"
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
      <section id="croydon-consultation" className="py-20 px-4 bg-gradient-to-r from-red-600 to-red-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Contact Us / Get Started
            </h2>
            <p className="text-xl text-red-100">
              Tell us about your school's repair needs and we'll provide the perfect solution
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Full Name"
              />
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Company Name"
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Phone Number (Optional)"
              />
            </div>

            <select
              name="inquiry_type"
              value={formData.inquiry_type}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent mb-6"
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
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent mb-6"
              placeholder="Tell us about your repair needs, current issues, timeline, or any specific requirements..."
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
              Croydon School Repair FAQ
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about school equipment repair services
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How quickly can you respond to emergency school repairs?
              </h3>
              <p className="text-gray-600">
                We guarantee 2-hour response times for emergency repairs during school hours. Our engineers carry common parts and can often complete repairs on the same day to minimize disruption to education.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Do you offer the same £0.003 B&W and £0.03 colour rates for repairs?
              </h3>
              <p className="text-gray-600">
                Yes, our education pricing applies to all services including repairs. We also offer fixed-price repair packages and maintenance contracts to help schools budget effectively.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can you schedule repairs during school holidays?
              </h3>
              <p className="text-gray-600">
                Absolutely. We offer flexible scheduling including holiday periods, weekends, and after-school hours to minimize disruption to teaching and learning activities.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What if our equipment is too old to repair cost-effectively?
              </h3>
              <p className="text-gray-600">
                We provide honest assessments and will recommend replacement when repair costs exceed the equipment's value. We offer trade-in programs and education discounts on new equipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CroydonPage;
