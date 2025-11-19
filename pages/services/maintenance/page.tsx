
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const MaintenanceServicesPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    equipment_count: '',
    equipment_models: '',
    current_issues: '',
    maintenance_frequency: '',
    preferred_schedule: ''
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
        'https://readdy.ai/api/form/maintenance-service-form',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 24 hours to discuss your maintenance plan."
        );
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          equipment_count: '',
          equipment_models: '',
          current_issues: '',
          maintenance_frequency: '',
          preferred_schedule: ''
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

  const maintenanceFeatures = [
    {
      icon: 'ri-calendar-check-line',
      title: 'Scheduled Maintenance',
      description: 'Regular preventive maintenance to avoid unexpected breakdowns.'
    },
    {
      icon: 'ri-search-line',
      title: 'Thorough Inspections',
      description: 'Comprehensive equipment inspections to identify potential issues.'
    },
    {
      icon: 'ri-settings-3-line',
      title: 'Performance Optimization',
      description: 'Fine-tuning to ensure optimal performance and efficiency.'
    },
    {
      icon: 'ri-file-list-3-line',
      title: 'Detailed Reports',
      description: 'Complete maintenance reports with recommendations.'
    }
  ];

  const maintenancePlans = [
    {
      name: 'Basic Plan',
      frequency: 'Quarterly',
      price: 'From £150/visit',
      features: [
        'Visual inspection',
        'Basic cleaning',
        'Toner level check',
        'Paper path cleaning',
        'Basic performance test'
      ]
    },
    {
      name: 'Standard Plan',
      frequency: 'Bi-monthly',
      price: 'From £250/visit',
      features: [
        'Comprehensive inspection',
        'Deep cleaning',
        'Component lubrication',
        'Calibration adjustments',
        'Performance optimization',
        'Detailed report'
      ]
    },
    {
      name: 'Premium Plan',
      frequency: 'Monthly',
      price: 'From £350/visit',
      features: [
        'Full system analysis',
        'Preventive part replacement',
        'Software updates',
        'Network optimization',
        'Priority support',
        'Extended warranty'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-green-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Preventive Maintenance Services
          </h1>
          <p className="text-lg sm:text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Keep your equipment running smoothly with regular maintenance and avoid costly breakdowns
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#maintenance-booking"
              className="bg-white text-green-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Schedule Maintenance
            </a>
            <a
              href="tel:02071234567"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-green-900 transition-all cursor-pointer whitespace-nowrap text-center"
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
              Why Regular Maintenance Matters
            </h2>
            <p className="text-lg text-gray-600">
              Preventive maintenance saves money and ensures reliable operation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {maintenanceFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${feature.icon} text-2xl text-green-600`}></i>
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

      {/* Maintenance Plans */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Maintenance Plans
            </h2>
            <p className="text-lg text-gray-600">
              Choose the plan that best fits your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {maintenancePlans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-8 hover:shadow-lg transition-all ${
                  index === 1 ? 'ring-2 ring-green-500 relative' : ''
                }`}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{plan.frequency} visits</p>
                  <p className="text-2xl font-bold text-green-600">{plan.price}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-check-line text-green-600"></i>
                      </div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#maintenance-booking"
                  className={`w-full block text-center px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    index === 1
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  }`}
                >
                  Choose Plan
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Booking Form */}
      <section id="maintenance-booking" className="py-16 px-4 bg-gradient-to-r from-green-600 to-green-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
              Schedule Your Maintenance
            </h2>
            <p className="text-lg sm:text-xl text-green-100">
              Let us create a custom maintenance plan for your equipment
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl"
            data-readdy-form
            id="maintenance-service-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                placeholder="Your Name"
              />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                placeholder="Company Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                placeholder="Phone Number"
              />
              <input
                type="number"
                name="equipment_count"
                value={formData.equipment_count}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                placeholder="Number of Machines"
              />
              <select
                name="maintenance_frequency"
                value={formData.maintenance_frequency}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Select frequency</option>
                <option value="Monthly">Monthly</option>
                <option value="Bi-monthly">Bi-monthly</option>
                <option value="Quarterly">Quarterly</option>
                <option value="Semi-annually">Semi-annually</option>
              </select>
            </div>

            <textarea
              name="equipment_models"
              value={formData.equipment_models}
              onChange={handleInputChange}
              required
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm mb-4"
              placeholder="List your equipment models (e.g. bizhub C251i, bizhub 308e)"
            ></textarea>

            <textarea
              name="current_issues"
              value={formData.current_issues}
              onChange={handleInputChange}
              rows={3}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm mb-4"
              placeholder="Any current issues or concerns with your equipment?"
            ></textarea>

            <input
              type="text"
              name="preferred_schedule"
              value={formData.preferred_schedule}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm mb-6"
              placeholder="Preferred maintenance schedule (e.g. First Monday of each month)"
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
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Submitting...' : 'Schedule Maintenance'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MaintenanceServicesPage;
