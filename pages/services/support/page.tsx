import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const SupportServicesPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    support_type: '',
    equipment_model: '',
    issue_description: '',
    urgency: '',
    preferred_contact: ''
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
        'https://readdy.ai/api/form/support-service-form',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 2 hours to provide support."
        );
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          support_type: '',
          equipment_model: '',
          issue_description: '',
          urgency: '',
          preferred_contact: ''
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

  const supportFeatures = [
    {
      icon: 'ri-phone-line',
      title: 'Phone Support',
      description: 'Immediate assistance over the phone with expert technicians.'
    },
    {
      icon: 'ri-computer-line',
      title: 'Remote Support',
      description: 'Quick resolution through secure remote access to your equipment.'
    },
    {
      icon: 'ri-mail-line',
      title: 'Email Support',
      description: 'Detailed support via email with step-by-step instructions.'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: 'Training Support',
      description: 'Ongoing training and guidance for your staff members.'
    }
  ];

  const supportTypes = [
    {
      type: 'Technical Support',
      description: 'Help with equipment operation, troubleshooting, and configuration',
      responseTime: '2 hours',
      availability: '9 AM - 6 PM',
      icon: 'ri-tools-line'
    },
    {
      type: 'Remote Assistance',
      description: 'Direct remote access to diagnose and resolve issues quickly',
      responseTime: '1 hour',
      availability: '9 AM - 6 PM',
      icon: 'ri-remote-control-line'
    },
    {
      type: 'User Training',
      description: 'Training sessions for new features and optimal equipment usage',
      responseTime: '24 hours',
      availability: 'By appointment',
      icon: 'ri-presentation-line'
    },
    {
      type: 'Emergency Support',
      description: 'Critical issue resolution for business-stopping problems',
      responseTime: '30 minutes',
      availability: '24/7',
      icon: 'ri-alarm-warning-line'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Technical Support Services
          </h1>
          <p className="text-lg sm:text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
            Expert technical support and assistance to maximize your equipment productivity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#support-request"
              className="bg-white text-indigo-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-indigo-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Support
            </a>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-indigo-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Call: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Emergency Support Banner */}
      <section className="bg-orange-500 py-4 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-2 sm:mb-0">
              <div className="w-6 h-6 flex items-center justify-center">
                <i className="ri-alarm-warning-line text-2xl"></i>
              </div>
              <span className="font-semibold">24/7 EMERGENCY SUPPORT AVAILABLE</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <span className="text-sm">Critical Issues: 30-Minute Response</span>
              <a href="tel:07743730963" className="font-bold hover:underline cursor-pointer">
                07743730963
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Support Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Multiple Support Channels
            </h2>
            <p className="text-lg text-gray-600">
              Get help the way that works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${feature.icon} text-2xl text-indigo-600`}></i>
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

      {/* Support Types */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Support Services Available
            </h2>
            <p className="text-lg text-gray-600">
              Comprehensive support for all your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supportTypes.map((support, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <i className={`${support.icon} text-xl text-indigo-600`}></i>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {support.type}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm">
                      {support.description}
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">Response Time</span>
                        <p className="font-semibold text-indigo-600">{support.responseTime}</p>
                      </div>
                      <div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide">Availability</span>
                        <p className="font-semibold text-gray-900">{support.availability}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Common Support Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to frequently asked questions
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                How quickly can I get support?
              </h3>
              <p className="text-gray-600">
                For critical issues, we provide 30-minute response time. Standard technical support has a 2-hour response guarantee during business hours.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Is remote support secure?
              </h3>
              <p className="text-gray-600">
                Yes, our remote support uses encrypted connections and requires your explicit permission. We never access your data, only the equipment settings.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Do you provide training for new staff?
              </h3>
              <p className="text-gray-600">
                Absolutely! We offer comprehensive training sessions for new staff members and refresher training for existing users when needed.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                What if my issue can't be resolved remotely?
              </h3>
              <p className="text-gray-600">
                If remote support isn't sufficient, we'll schedule an on-site visit within 4 hours for critical issues or next business day for standard issues.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Request Form */}
      <section id="support-request" className="py-16 px-4 bg-gradient-to-r from-indigo-600 to-indigo-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Request Support
            </h2>
            <p className="text-lg sm:text-xl text-indigo-100">
              Tell us how we can help you today
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
            data-readdy-form
            id="support-service-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                placeholder="Your Name"
              />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                placeholder="Company Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                placeholder="Phone Number"
              />
              <select
                name="support_type"
                value={formData.support_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Select support type</option>
                <option value="Technical Support">Technical Support</option>
                <option value="Remote Assistance">Remote Assistance</option>
                <option value="User Training">User Training</option>
                <option value="Emergency Support">Emergency Support</option>
              </select>
              <select
                name="urgency"
                value={formData.urgency}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Select urgency</option>
                <option value="Critical">Critical - Business stopped</option>
                <option value="High">High - Major impact</option>
                <option value="Medium">Medium - Some impact</option>
                <option value="Low">Low - Minor issue</option>
              </select>
            </div>

            <input
              type="text"
              name="equipment_model"
              value={formData.equipment_model}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm mb-4"
              placeholder="Equipment Model (e.g. bizhub C251i)"
            />

            <textarea
              name="issue_description"
              value={formData.issue_description}
              onChange={handleInputChange}
              required
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm mb-4"
              placeholder="Please describe the issue or support needed..."
            ></textarea>

            <select
              name="preferred_contact"
              value={formData.preferred_contact}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm mb-6 pr-8"
            >
              <option value="">Preferred contact method</option>
              <option value="Phone">Phone Call</option>
              <option value="Email">Email</option>
              <option value="Remote">Remote Access</option>
              <option value="On-site">On-site Visit</option>
            </select>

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
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Request Support'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SupportServicesPage;
