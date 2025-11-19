
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Hammer, Wifi, GraduationCap, CheckCircle, Check } from 'lucide-react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const InstallationServicesPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    equipment_type: '',
    installation_location: '',
    network_requirements: '',
    installation_date: '',
    special_requirements: ''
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
        'https://readdy.ai/api/form/installation-service-form',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 24 hours to schedule your installation."
        );
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          equipment_type: '',
          installation_location: '',
          network_requirements: '',
          installation_date: '',
          special_requirements: ''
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

  const installationFeatures = [
    {
      icon: Hammer,
      title: 'Professional Setup',
      description: 'Expert installation by certified technicians with proper positioning and setup.'
    },
    {
      icon: Wifi,
      title: 'Network Configuration',
      description: 'Complete network setup including wireless and security configuration.'
    },
    {
      icon: GraduationCap,
      title: 'User Training',
      description: 'Comprehensive training for your staff on equipment operation and features.'
    },
    {
      icon: CheckCircle,
      title: 'Testing & Validation',
      description: 'Thorough testing to ensure everything works perfectly before we leave.'
    }
  ];

  const installationSteps = [
    {
      step: '1',
      title: 'Site Assessment',
      description: 'We evaluate your space and requirements to ensure optimal placement.'
    },
    {
      step: '2',
      title: 'Equipment Delivery',
      description: 'Safe delivery and unpacking of your new equipment at the scheduled time.'
    },
    {
      step: '3',
      title: 'Professional Installation',
      description: 'Expert setup including positioning, connections, and initial configuration.'
    },
    {
      step: '4',
      title: 'Network Integration',
      description: 'Complete network setup and integration with your existing systems.'
    },
    {
      step: '5',
      title: 'Testing & Training',
      description: 'Comprehensive testing and staff training to ensure smooth operation.'
    },
    {
      step: '6',
      title: 'Documentation',
      description: 'Complete documentation and warranty registration for your records.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-purple-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Professional Installation Services
          </h1>
          <p className="text-lg sm:text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            Expert installation and setup of your new copiers and printers with complete configuration
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#installation-booking"
              className="bg-white text-purple-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-purple-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Schedule Installation
            </a>
            <a
              href="tel:02071234567"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-purple-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Call: 07743730963
            </a>
          </div>
        </div>
      </section>

      {/* Installation Features */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Complete Installation Service
            </h2>
            <p className="text-lg text-gray-600">
              Professional setup from delivery to training
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {installationFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all"
                >
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Installation Process */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Installation Process
            </h2>
            <p className="text-lg text-gray-600">
              Step-by-step professional installation for optimal results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {installationSteps.map((step, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {step.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What's Included
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need for a complete installation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Standard Installation</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Equipment positioning and setup</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Power connection and testing</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Basic network configuration</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Initial toner installation</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Basic user training</span>
                </li>
              </ul>
            </div>

            <div className="bg-purple-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Premium Installation</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Everything in Standard plus:</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Advanced network security setup</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Mobile printing configuration</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Scan-to-email setup</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">Comprehensive staff training</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-purple-600" />
                  <span className="text-gray-700">30-day follow-up support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Installation Booking Form */}
      <section id="installation-booking" className="py-16 px-4 bg-gradient-to-r from-purple-600 to-purple-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Schedule Your Installation
            </h2>
            <p className="text-lg sm:text-xl text-purple-100">
              Let us handle the complete setup of your new equipment
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
            data-readdy-form
            id="installation-service-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                placeholder="Your Name"
              />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                placeholder="Company Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                placeholder="Phone Number"
              />
              <select
                name="equipment_type"
                value={formData.equipment_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Select equipment type</option>
                <option value="Multifunction Copier">Multifunction Copier</option>
                <option value="Printer">Printer</option>
                <option value="Scanner">Scanner</option>
                <option value="Multiple Units">Multiple Units</option>
              </select>
              <input
                type="date"
                name="installation_date"
                value={formData.installation_date}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                placeholder="Preferred Installation Date"
              />
            </div>

            <textarea
              name="installation_location"
              value={formData.installation_location}
              onChange={handleInputChange}
              required
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm mb-4"
              placeholder="Installation location details (floor, room, accessibility)"
            ></textarea>

            <textarea
              name="network_requirements"
              value={formData.network_requirements}
              onChange={handleInputChange}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm mb-4"
              placeholder="Network requirements (WiFi, ethernet, security settings)"
            ></textarea>

            <textarea
              name="special_requirements"
              value={formData.special_requirements}
              onChange={handleInputChange}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm mb-6"
              placeholder="Any special requirements or considerations"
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
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Schedule Installation'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default InstallationServicesPage;
