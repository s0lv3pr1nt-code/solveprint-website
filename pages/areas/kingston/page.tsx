import { useState } from 'react';
import { Phone, Mail, MapPin, Calculator, TrendingDown, DollarSign, CheckCircle, Star, ArrowRight, School, GraduationCap, BookOpen, PieChart, BarChart3, Target } from 'lucide-react';

const KingstonPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    school: '',
    service: '',
    message: ''
  });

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
        alert('Thank you! We will contact you within 24 hours to discuss your school\'s print cost control needs.');
        setFormData({ name: '', email: '', phone: '', school: '', service: '', message: '' });
      } else {
        alert('There was an issue submitting your request. Please try again or call us directly.');
      }
    } catch (error) {
      alert('There was an issue submitting your request. Please try again or call us directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Emergency Support Banner */}
      <div className="bg-red-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-medium">
            🚨 Emergency School Printer Support in Kingston - Call <a href="tel:07743730963" className="underline font-bold">07743730963</a> for Same-Day Response
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20Kingston%20upon%20Thames%20school%20building%20with%20students%20and%20teachers%2C%20bright%20educational%20environment%2C%20contemporary%20architecture%2C%20natural%20lighting%2C%20professional%20photography%20style%2C%20clean%20and%20welcoming%20atmosphere%2C%20London%20school%20setting&width=1200&height=600&seq=kingston-hero&orientation=landscape')`
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Kingston School Print Cost Control Solutions
              </h1>
              <p className="text-xl mb-8 text-emerald-100">
                Reduce printing costs by up to 40% with smart cost control solutions for Kingston schools. Monitor usage, set budgets, and optimize printing efficiency across your institution.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="#consultation" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Get Cost Analysis
                </a>
                <a 
                  href="tel:07743730963" 
                  className="border-2 border-white text-white hover:bg-white hover:text-emerald-900 px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Call: 07743730963
                </a>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>40% Cost Reduction</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Real-time Monitoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Budget Controls</span>
                </div>
              </div>
            </div>
            <div className="lg:text-right">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-4 text-orange-400">Education Pricing</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Black & White Printing:</span>
                    <span className="text-2xl font-bold text-green-400">£0.003</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Colour Printing:</span>
                    <span className="text-2xl font-bold text-green-400">£0.03</span>
                  </div>
                  <div className="text-sm text-emerald-200 mt-4">
                    *Special education rates for Kingston schools. Includes cost monitoring and control features.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Control Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advanced Print Cost Control for Schools
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Take control of your printing costs with intelligent monitoring, budgeting, and optimization tools designed specifically for educational environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <PieChart className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Real-time Cost Monitoring</h3>
              <p className="text-gray-600 mb-4">
                Track printing costs in real-time across all departments and users. Identify high-usage areas and optimize spending patterns.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Live cost dashboards</li>
                <li>• Department breakdowns</li>
                <li>• Usage trend analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Budget Management</h3>
              <p className="text-gray-600 mb-4">
                Set department budgets, user limits, and automatic alerts when approaching spending thresholds.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Department budgets</li>
                <li>• User spending limits</li>
                <li>• Automatic alerts</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Usage Analytics</h3>
              <p className="text-gray-600 mb-4">
                Detailed analytics and reporting to understand printing patterns and identify cost-saving opportunities.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Detailed usage reports</li>
                <li>• Cost optimization insights</li>
                <li>• Trend forecasting</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Cost Allocation</h3>
              <p className="text-gray-600 mb-4">
                Automatically allocate printing costs to specific departments, projects, or budget codes for accurate accounting.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Department charging</li>
                <li>• Project cost tracking</li>
                <li>• Budget code integration</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <TrendingDown className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Waste Reduction</h3>
              <p className="text-gray-600 mb-4">
                Identify and eliminate printing waste through intelligent rules, duplex enforcement, and print preview requirements.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Automatic duplex printing</li>
                <li>• Print preview enforcement</li>
                <li>• Waste elimination rules</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <Calculator className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">ROI Tracking</h3>
              <p className="text-gray-600 mb-4">
                Track return on investment from cost control measures and demonstrate savings to school leadership.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Savings calculations</li>
                <li>• ROI reporting</li>
                <li>• Performance metrics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Kingston Schools Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Kingston Schools Trust <span className="text-orange-500">IQ</span> Print Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Supporting budget optimization across Kingston with intelligent cost control solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Education Budget Experts</h3>
                    <p className="text-gray-600">
                      Over 15 years helping Kingston schools optimize their printing budgets. We understand the financial pressures facing educational institutions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calculator className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Proven Cost Savings</h3>
                    <p className="text-gray-600">
                      Our cost control solutions typically reduce printing expenses by 30-40%, freeing up budget for educational priorities.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Educational Focus</h3>
                    <p className="text-gray-600">
                      Our solutions are designed around educational workflows, ensuring cost control doesn't compromise learning outcomes.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Transparent Reporting</h3>
                    <p className="text-gray-600">
                      Clear, detailed reporting helps school leaders make informed decisions about printing resources and budgets.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Happy%20teachers%20and%20students%20using%20modern%20cost-effective%20printers%20in%20a%20bright%20Kingston%20school%20environment%2C%20educational%20technology%2C%20professional%20school%20setting%2C%20diverse%20group%2C%20natural%20lighting%2C%20contemporary%20classroom%20atmosphere&width=600&height=400&seq=kingston-schools&orientation=landscape"
                alt="Kingston Schools Cost Control"
                className="rounded-2xl shadow-2xl w-full object-cover object-top"
              />
              <div className="mt-8 bg-emerald-50 rounded-xl p-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                </div>
                <p className="text-gray-700 italic mb-4">
                  "We've reduced our printing costs by 35% while improving efficiency. The cost control dashboard is fantastic!"
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  Michael Johnson, Finance Director<br />
                  <span className="text-gray-600">Kingston Academy</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Control Packages */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Cost Control Solutions for Kingston Schools
            </h2>
            <p className="text-xl text-gray-600">
              Choose the cost control package that best fits your school's budget management needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic Control</h3>
                <p className="text-gray-600">Essential cost monitoring</p>
                <div className="text-3xl font-bold text-emerald-600 mt-4">£39/month</div>
                <div className="text-sm text-gray-500">Per device</div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Basic usage monitoring</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">£0.003 B&W / £0.03 colour</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Monthly cost reports</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">User tracking</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Basic alerts</span>
                </li>
              </ul>
              <a 
                href="#consultation" 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors text-center block whitespace-nowrap cursor-pointer"
              >
                Get Quote
              </a>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-orange-500 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Most Popular</span>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Advanced Control</h3>
                <p className="text-gray-600">Comprehensive cost management</p>
                <div className="text-3xl font-bold text-orange-600 mt-4">£79/month</div>
                <div className="text-sm text-gray-500">Per device</div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Real-time cost monitoring</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">£0.003 B&W / £0.03 colour</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Budget management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Department allocation</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Waste reduction tools</span>
                </li>
              </ul>
              <a 
                href="#consultation" 
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors text-center block whitespace-nowrap cursor-pointer"
              >
                Get Quote
              </a>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise Control</h3>
                <p className="text-gray-600">Complete cost optimization</p>
                <div className="text-3xl font-bold text-blue-600 mt-4">Custom</div>
                <div className="text-sm text-gray-500">Tailored solutions</div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Advanced analytics</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">£0.003 B&W / £0.03 colour</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Multi-site management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Custom reporting</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">ROI optimization</span>
                </li>
              </ul>
              <a 
                href="#consultation" 
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors text-center block whitespace-nowrap cursor-pointer"
              >
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local Presence */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Local Support for Kingston Educational Community
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Based in South West London, we provide dedicated cost control support to schools across Kingston upon Thames, from New Malden to Surbiton, ensuring optimal budget management.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Kingston Coverage Areas</h3>
                    <p className="text-gray-600">Kingston upon Thames, New Malden, Surbiton, Tolworth, Chessington, Hook, and surrounding areas</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Budget Consultation</h3>
                    <p className="text-gray-600">Free budget analysis and cost optimization consultation for all Kingston schools</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Calculator className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Savings Guarantee</h3>
                    <p className="text-gray-600">We guarantee measurable cost savings within the first term of implementation</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:text-center">
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get Your Free Cost Analysis</h3>
                <p className="text-gray-600 mb-6">
                  Discover how much your Kingston school could save with intelligent cost control solutions.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Free budget analysis</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Cost reduction projections</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">ROI calculations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Education pricing guaranteed</span>
                  </div>
                </div>
                <a 
                  href="#consultation" 
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors mt-6 whitespace-nowrap cursor-pointer"
                >
                  Get Cost Analysis
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consultation" className="py-16 bg-emerald-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Contact Us / Get Started
            </h2>
            <p className="text-xl text-emerald-100">
              Tell us about your school's cost control needs and we'll provide the perfect solution
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 text-gray-900" data-readdy-form id="universal-contact-form">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  id="company_name"
                  name="company_name"
                  value={formData.company_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  placeholder="Your school name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  placeholder="your.email@school.co.uk"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  placeholder="07743730963"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="inquiry_type" className="block text-sm font-medium text-gray-700 mb-2">
                  Inquiry Type *
                </label>
                <select
                  id="inquiry_type"
                  name="inquiry_type"
                  value={formData.inquiry_type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                >
                  <option value="">Select Inquiry Type</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Request a Quote / Pricing">Request a Quote / Pricing</option>
                  <option value="Photocopier Repair / Support">Photocopier Repair / Support</option>
                  <option value="Leasing or Rental Question">Leasing or Rental Question</option>
                  <option value="Schools & Education Services">Schools & Education Services</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm resize-none"
                  placeholder="Tell us about your cost control needs, budget challenges, or specific requirements..."
                />
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.message.length}/500 characters
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-4 rounded-lg font-semibold transition-colors text-lg whitespace-nowrap cursor-pointer"
              >
                Send My Enquiry
              </button>
              <p className="text-sm text-gray-500 mt-4">
                We'll contact you within 24 hours to discuss your requirements
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <Phone className="w-8 h-8 text-orange-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Emergency Support</h3>
              <p className="text-gray-300">
                <a href="tel:07743730963" className="hover:text-orange-400 transition-colors">
                  07743730963
                </a>
              </p>
            </div>
            <div>
              <Mail className="w-8 h-8 text-orange-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Email Support</h3>
              <p className="text-gray-300">
                <a href="mailto:schools@iqprintsolutions.co.uk" className="hover:text-orange-400 transition-colors">
                  schools@iqprintsolutions.co.uk
                </a>
              </p>
            </div>
            <div>
              <MapPin className="w-8 h-8 text-orange-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Service Area</h3>
              <p className="text-gray-300">
                All Kingston Schools<br />
                Cost Analysis Available
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default KingstonPage;
