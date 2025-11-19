
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

const EducationServicesPage = () => {
  const [formData, setFormData] = useState({
    school_name: '',
    contact_name: '',
    email: '',
    phone: '',
    school_type: '',
    student_count: '',
    current_equipment: '',
    requirements: '',
    budget_range: '',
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
        'https://readdy.ai/api/form/education-solutions',
        {
          method: 'POST',
          body: formDataToSend
        }
      );

      if (response.ok) {
        setSubmitStatus(
          "Thank you! We'll contact you within 24 hours to discuss your school's printing needs."
        );
        setFormData({
          school_name: '',
          contact_name: '',
          email: '',
          phone: '',
          school_type: '',
          student_count: '',
          current_equipment: '',
          requirements: '',
          budget_range: '',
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

  const educationSolutions = [
    {
      title: 'Free Copier Program',
      description: 'Qualifying schools receive free multifunction copiers with our educational support program.',
      icon: 'ri-gift-line',
      features: ['No upfront costs', 'Full maintenance included', 'Educational discounts', 'Quick approval process'],
      image: 'https://readdy.ai/api/search-image?query=modern%20school%20classroom%20with%20students%20using%20advanced%20multifunction%20printer%20copier%2C%20bright%20educational%20environment%2C%20teachers%20and%20students%20collaborating%2C%20clean%20white%20background%2C%20professional%20educational%20setting&width=400&height=300&seq=edu1&orientation=landscape'
    },
    {
      title: 'Managed Print Services',
      description: 'Complete print management solutions designed specifically for educational institutions.',
      icon: 'ri-settings-3-line',
      features: ['Cost control', 'Usage monitoring', 'Automatic supplies', 'Technical support'],
      image: 'https://readdy.ai/api/search-image?query=school%20administrator%20managing%20print%20services%20on%20computer%20dashboard%2C%20educational%20technology%2C%20modern%20office%20environment%2C%20clean%20professional%20setting%20with%20charts%20and%20data&width=400&height=300&seq=edu2&orientation=landscape'
    },
    {
      title: 'Student Printing Solutions',
      description: 'Secure, controlled printing systems that allow students to print safely and efficiently.',
      icon: 'ri-user-line',
      features: ['Student ID integration', 'Print quotas', 'Secure release', 'Mobile printing'],
      image: 'https://readdy.ai/api/search-image?query=diverse%20students%20using%20modern%20printing%20station%20in%20school%20library%2C%20secure%20printing%20system%2C%20educational%20technology%2C%20bright%20clean%20environment%2C%20collaborative%20learning%20space&width=400&height=300&seq=edu3&orientation=landscape'
    },
    {
      title: 'Administrative Solutions',
      description: 'High-volume printing and scanning solutions for school administrative offices.',
      icon: 'ri-building-line',
      features: ['High-speed printing', 'Document scanning', 'Workflow automation', 'Security features'],
      image: 'https://readdy.ai/api/search-image?query=school%20administrative%20office%20with%20modern%20multifunction%20printer%2C%20professional%20staff%20working%2C%20organized%20document%20management%2C%20clean%20office%20environment%2C%20educational%20administration&width=400&height=300&seq=edu4&orientation=landscape'
    }
  ];

  const benefits = [
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Cost Savings',
      description: 'Reduce printing costs by up to 30% with our educational pricing and efficient solutions.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Reliable Support',
      description: 'Dedicated educational support team with 4-hour response times during school hours.'
    },
    {
      icon: 'ri-leaf-line',
      title: 'Eco-Friendly',
      description: 'Sustainable printing solutions that help schools reduce their environmental impact.'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: 'Educational Focus',
      description: 'Solutions designed specifically for the unique needs of educational institutions.'
    }
  ];

  const schoolTypes = [
    {
      type: 'Primary Schools',
      description: 'Simple, reliable printing solutions for primary education environments.',
      features: ['Easy-to-use interfaces', 'Child-safe designs', 'Educational content printing', 'Teacher-friendly controls']
    },
    {
      type: 'Secondary Schools',
      description: 'Advanced printing solutions for secondary education with student access controls.',
      features: ['Student ID integration', 'Subject-specific printing', 'Exam security features', 'Mobile device support']
    },
    {
      type: 'Colleges & Universities',
      description: 'High-volume, sophisticated printing solutions for higher education institutions.',
      features: ['Campus-wide integration', 'Research document support', 'High-volume capacity', 'Advanced security']
    },
    {
      type: 'Special Needs Schools',
      description: 'Accessible printing solutions designed for special educational requirements.',
      features: ['Accessibility features', 'Large print capabilities', 'Simple interfaces', 'Specialized support']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 64, 175, 0.8)), url('https://readdy.ai/api/search-image?query=modern%20school%20classroom%20with%20advanced%20technology%2C%20students%20and%20teachers%20using%20educational%20equipment%2C%20bright%20collaborative%20learning%20environment%2C%20clean%20professional%20educational%20setting%2C%20inspiring%20academic%20atmosphere&width=1200&height=600&seq=eduhero&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Solutions for Schools & Education
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            Comprehensive printing and copying solutions designed specifically for educational institutions across London
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="#education-consultation"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Free Consultation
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

      {/* Free Copier Program Banner */}
      <section className="bg-green-600 py-6 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between text-white text-center sm:text-left">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-gift-line text-3xl"></i>
              </div>
              <div>
                <h3 className="font-bold text-lg">FREE COPIERS FOR QUALIFYING SCHOOLS</h3>
                <p className="text-green-100 text-sm">No upfront costs • Full maintenance included • Educational discounts</p>
              </div>
            </div>
            <a
              href="#education-consultation"
              className="bg-white text-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap"
            >
              Check Eligibility
            </a>
          </div>
        </div>
      </section>

      {/* Education Solutions */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Educational Printing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From free copier programs to advanced managed print services, we provide everything schools need for efficient document management
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {educationSolutions.map((solution, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col lg:flex-row items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  <div className="w-full lg:w-1/2">
                    <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className={`${solution.icon} text-2xl text-blue-600`}></i>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {solution.title}
                    </h3>
                    <p className="text-gray-600 mb-6">
                      {solution.description}
                    </p>
                    <div className="grid grid-cols-1 gap-3">
                      {solution.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-3">
                          <div className="w-4 h-4 flex items-center justify-center">
                            <i className="ri-check-line text-green-600"></i>
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2">
                    <img
                      src={solution.image}
                      alt={solution.title}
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
              Why Schools Choose Print<span className="text-orange-500">IQ</span> London
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by over 200 educational institutions across London
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <i className={`${benefit.icon} text-3xl text-blue-600`}></i>
                  </div>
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

      {/* School Types */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Solutions for Every Educational Institution
            </h2>
            <p className="text-xl text-gray-600">
              Tailored printing solutions for different types of schools and educational needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {schoolTypes.map((school, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all"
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
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-check-line text-blue-600"></i>
                      </div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Success Stories from London Schools
            </h2>
            <p className="text-xl text-gray-600">
              Real results from educational institutions we've helped
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="mb-6">
                <img
                  src="https://readdy.ai/api/search-image?query=happy%20primary%20school%20headteacher%20in%20modern%20school%20office%2C%20professional%20educational%20leader%2C%20bright%20clean%20environment%2C%20successful%20school%20administration%2C%20inspiring%20educational%20setting&width=300&height=200&seq=case1&orientation=landscape"
                  alt="Primary School Success"
                  className="w-full h-48 object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                St. Mary's Primary School
              </h3>
              <p className="text-gray-600 mb-4">
                "PrintIQ London provided us with free copiers and reduced our printing costs by 40%. The support team is always available when we need them."
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>• 300 students</span>
                <span>• 40% cost reduction</span>
                <span>• Free equipment</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="mb-6">
                <img
                  src="https://readdy.ai/api/search-image?query=secondary%20school%20IT%20manager%20with%20modern%20printing%20technology%2C%20educational%20technology%20specialist%2C%20professional%20school%20environment%2C%20advanced%20printing%20systems%2C%20clean%20modern%20office&width=300&height=200&seq=case2&orientation=landscape"
                  alt="Secondary School Success"
                  className="w-full h-48 object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                London Academy of Excellence
              </h3>
              <p className="text-gray-600 mb-4">
                "The managed print service has transformed how we handle documents. Students can now print securely from any device on campus."
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>• 1,200 students</span>
                <span>• Secure printing</span>
                <span>• Mobile integration</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 hover:shadow-lg transition-all">
              <div className="mb-6">
                <img
                  src="https://readdy.ai/api/search-image?query=university%20administrator%20in%20modern%20campus%20office%2C%20higher%20education%20professional%2C%20advanced%20document%20management%20systems%2C%20clean%20professional%20university%20environment%2C%20educational%20technology&width=300&height=200&seq=case3&orientation=landscape"
                  alt="University Success"
                  className="w-full h-48 object-cover object-top rounded-xl"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                University of East London
              </h3>
              <p className="text-gray-600 mb-4">
                "PrintIQ's campus-wide solution handles our high-volume printing needs efficiently while maintaining excellent print quality."
              </p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>• 17,000 students</span>
                <span>• High-volume</span>
                <span>• Campus-wide</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="education-consultation" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Free Educational Consultation
            </h2>
            <p className="text-xl text-blue-100">
              Let us assess your school's printing needs and recommend the best solutions
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-2xl"
            data-readdy-form
            id="education-consultation-form"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="school_name"
                value={formData.school_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="School/Institution Name"
              />
              <input
                type="text"
                name="contact_name"
                value={formData.contact_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Phone Number"
              />
              <select
                name="school_type"
                value={formData.school_type}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select School Type</option>
                <option value="Primary School">Primary School</option>
                <option value="Secondary School">Secondary School</option>
                <option value="College">College</option>
                <option value="University">University</option>
                <option value="Special Needs School">Special Needs School</option>
                <option value="Private School">Private School</option>
              </select>
              <select
                name="student_count"
                value={formData.student_count}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Number of Students</option>
                <option value="Under 100">Under 100</option>
                <option value="100-300">100-300</option>
                <option value="300-600">300-600</option>
                <option value="600-1000">600-1000</option>
                <option value="1000-2000">1000-2000</option>
                <option value="Over 2000">Over 2000</option>
              </select>
              <input
                type="text"
                name="current_equipment"
                value={formData.current_equipment}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Current Equipment (if any)"
              />
              <select
                name="budget_range"
                value={formData.budget_range}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Budget Range (Optional)</option>
                <option value="Under £500/month">Under £500/month</option>
                <option value="£500-£1000/month">£500-£1000/month</option>
                <option value="£1000-£2000/month">£1000-£2000/month</option>
                <option value="Over £2000/month">Over £2000/month</option>
                <option value="Free program only">Free program only</option>
              </select>
            </div>

            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
              placeholder="Tell us about your specific printing and copying requirements..."
            ></textarea>

            <select
              name="preferred_contact"
              value={formData.preferred_contact}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
            >
              <option value="">Preferred Contact Method</option>
              <option value="Phone">Phone Call</option>
              <option value="Email">Email</option>
              <option value="Site Visit">On-site Visit</option>
              <option value="Video Call">Video Call</option>
            </select>

            {submitStatus && (
              <div
                className={`mb-6 p-4 rounded-xl ${
                  submitStatus.includes('Thank you')
                    ? 'bg-green-101 text-green-800'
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
              {isSubmitting ? 'Submitting...' : 'Get Free Consultation'}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our educational printing solutions
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How does the free copier program work for schools?
              </h3>
              <p className="text-gray-600">
                Qualifying educational institutions can receive free multifunction copiers with no upfront costs. The program includes full maintenance, support, and educational discounts on supplies. Schools typically qualify based on their educational status and commitment to a service agreement.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What types of schools are eligible for educational discounts?
              </h3>
              <p className="text-gray-600">
                All registered educational institutions including primary schools, secondary schools, colleges, universities, and special needs schools are eligible for our educational pricing. We also work with academies, independent schools, and educational charities.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Can students print from their personal devices?
              </h3>
              <p className="text-gray-600">
                Yes, our solutions include mobile printing capabilities that allow students to print securely from smartphones, tablets, and laptops. We can integrate with student ID systems for controlled access and quota management.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                What support is available during school hours?
              </h3>
              <p className="text-gray-600">
                We provide dedicated educational support with guaranteed 4-hour response times during school hours. Our team understands the unique needs of educational environments and prioritizes minimal disruption to learning activities.
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                How can schools control printing costs and usage?
              </h3>
              <p className="text-gray-600">
                Our managed print services include comprehensive usage monitoring, print quotas for students and staff, automatic supply management, and detailed reporting. Schools can set department budgets and track usage patterns to optimize costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EducationServicesPage;
