import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const RepairServicesPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    equipment_model: '',
    issue_description: '',
    urgency: '',
    preferred_time: ''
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

      const response = await fetch(
        'https://readdy.ai/api/form/d3u5pkib8acecn2ov0r0',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 2 hours to arrange your service."
        );
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          equipment_model: '',
          issue_description: '',
          urgency: '',
          preferred_time: ''
        });
      } else {
        setSubmitStatus(
          'Something went wrong. Please try again or call us directly.'
        );
      }
    } catch (error) {
      setSubmitStatus(
        'Something went right. Please try again or call us directly.'
      );
    }

    setIsSubmitting(false);
  };

  const serviceFeatures = [
    {
      icon: 'ri-time-line',
      title: '4-Hour Response',
      description: 'Guaranteed response within 4 hours across London during business hours.'
    },
    {
      icon: 'ri-user-star-line',
      title: 'Certified Engineers',
      description: 'Konica Minolta certified technicians with years of experience.'
    },
    {
      icon: 'ri-tools-line',
      title: 'Genuine Parts',
      description: 'Only genuine Konica Minolta parts to ensure reliability.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Service Guarantee',
      description: 'All repairs guaranteed with comprehensive warranty.'
    }
  ];

  const commonIssues = [
    {
      issue: 'Paper Jams',
      description: 'Frequent paper jams or feeding issues',
      urgency: 'Medium'
    },
    {
      issue: 'Print Quality',
      description: 'Faded prints, streaks, or colour issues',
      urgency: 'Medium'
    },
    {
      issue: 'Network Issues',
      description: 'Cannot print from computers or mobile devices',
      urgency: 'High'
    },
    {
      issue: 'Error Messages',
      description: 'Persistent error codes or system messages',
      urgency: 'High'
    },
    {
      issue: 'Toner Issues',
      description: 'Toner not recognised or replacement needed',
      urgency: 'Low'
    },
    {
      issue: 'Complete Breakdown',
      description: 'Machine not powering on or completely non-functional',
      urgency: 'Critical'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Expert Repair Services
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Fast, professional repairs by certified Konica Minolta technicians
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#service-booking"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Book Service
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

      {/* Emergency Contact Banner */}
      <section className="bg-orange-500 py-4 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-2 sm:mb-0">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-alarm-warning-line text-2xl"></i>
              </div>
              <span className="font-semibold">EMERGENCY SERVICE AVAILABLE</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <span className="text-sm">4-Hour Response Guaranteed</span>
              <a href="tel:07743730963" className="font-bold hover:underline cursor-pointer">
                07743730963
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Repair Service?
            </h2>
            <p className="text-lg text-gray-600">
              Professional, reliable, and rapid repair services
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${feature.icon} text-2xl text-blue-600`}></i>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Common Issues We Fix
            </h2>
            <p className="text-lg text-gray-600">
              From simple fixes to complex repairs, we handle it all
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {commonIssues.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-gray-900">
                    {item.issue}
                  </h3>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      item.urgency === 'Critical'
                        ? 'bg-red-100 text-red-800'
                        : item.urgency === 'High'
                        ? 'bg-orange-100 text-orange-800'
                        : item.urgency === 'Medium'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {item.urgency}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                <a
                  href="#service-booking"
                  className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer text-sm"
                >
                  Book Repair →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Booking Form */}
      <section id="service-booking" className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Book Your Repair Service
            </h2>
            <p className="text-lg sm:text-xl text-blue-100">
              Get expert repair service scheduled at your convenience
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
            data-readdy-form
            id="repair-service-booking-form"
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
                name="equipment_model"
                value={formData.equipment_model}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Equipment Model (e.g. bizhub C251i)"
              />
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Select urgency</option>
                <option value="Critical">Critical - Business stopped</option>
                <option value="High">High - Major impact</option>
                <option value="Medium">Medium - Some impact</option>
                <option value="Low">Low - Minor issue</option>
              </select>
            </div>

            <textarea
              name="issue_description"
              value={formData.issue_description}
              onChange={handleInputChange}
              required
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-4"
              placeholder="Please describe the issue you're experiencing..."
            ></textarea>

            <input
              type="text"
              name="preferred_time"
              value={formData.preferred_time}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-6"
              placeholder="Preferred appointment time (e.g. Tomorrow morning, ASAP)"
            />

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
              {isSubmitting ? 'Booking...' : 'Book Repair Service'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RepairServicesPage;
