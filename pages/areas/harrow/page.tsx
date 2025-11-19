import { useState } from 'react';
import { Phone, Mail, MapPin, Users, Clock, CheckCircle, Star, ArrowRight, School, GraduationCap, BookOpen, Headphones, MessageCircle, Wrench } from 'lucide-react';

const HarrowPage = () => {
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
        alert('Thank you! We will contact you within 24 hours to discuss your school\'s print support needs.');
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
            🚨 Emergency School Printer Support in Harrow - Call <a href="tel:07743730963" className="underline font-bold">07743730963</a> for Same-Day Response
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20Harrow%20school%20building%20with%20students%20and%20teachers%2C%20bright%20educational%20environment%2C%20contemporary%20architecture%2C%20natural%20lighting%2C%20professional%20photography%20style%2C%20clean%20and%20welcoming%20atmosphere%2C%20London%20school%20setting&width=1200&height=600&seq=harrow-hero&orientation=landscape')`
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Harrow Academic Print Solutions & Support
              </h1>
              <p className="text-xl mb-8 text-purple-100">
                Comprehensive print support services for Harrow schools. From technical assistance to staff training, we ensure your printing infrastructure supports academic excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="#consultation" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Get Support Assessment
                </a>
                <a 
                  href="tel:07743730963" 
                  className="border-2 border-white text-white hover:bg-white hover:text-purple-900 px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Call: 07743730963
                </a>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Staff Training</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Education Pricing</span>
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
                  <div className="text-sm text-purple-200 mt-4">
                    *Special education rates for Harrow schools. Includes comprehensive support and training.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Academic Print Support
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From technical troubleshooting to staff development, our support services ensure your Harrow school's printing infrastructure operates flawlessly.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Headphones className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">24/7 Technical Support</h3>
              <p className="text-gray-600 mb-4">
                Round-the-clock technical assistance with priority response during school hours and exam periods.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Phone and email support</li>
                <li>• Remote diagnostics</li>
                <li>• Emergency response team</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Staff Training Programs</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive training for teachers and administrative staff on printer operation, troubleshooting, and best practices.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• On-site training sessions</li>
                <li>• User manuals and guides</li>
                <li>• Ongoing skill development</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Wrench className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Preventive Maintenance</h3>
              <p className="text-gray-600 mb-4">
                Regular maintenance schedules to prevent issues before they occur, ensuring maximum uptime during critical periods.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Scheduled maintenance visits</li>
                <li>• Performance optimization</li>
                <li>• Parts replacement program</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <MessageCircle className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Help Desk Services</h3>
              <p className="text-gray-600 mb-4">
                Dedicated help desk for quick resolution of printing issues, user questions, and system guidance.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Multi-channel support</li>
                <li>• Ticket tracking system</li>
                <li>• Knowledge base access</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Emergency Response</h3>
              <p className="text-gray-600 mb-4">
                Rapid response service for critical printing failures during exam periods and important school events.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• 2-hour emergency response</li>
                <li>• Backup equipment provision</li>
                <li>• Priority repair service</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <School className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Academic Integration</h3>
              <p className="text-gray-600 mb-4">
                Specialized support for academic workflows, exam printing, and curriculum-specific printing requirements.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Exam period support</li>
                <li>• Curriculum material printing</li>
                <li>• Academic calendar alignment</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Harrow Schools Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Harrow Schools Trust <span className="text-orange-500">IQ</span> Print Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Supporting academic excellence across Harrow with reliable, comprehensive print support services
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Education Specialists</h3>
                    <p className="text-gray-600">
                      Over 15 years serving Harrow schools, from primary academies to secondary colleges. We understand the unique challenges of educational printing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Proactive Support</h3>
                    <p className="text-gray-600">
                      We don't wait for problems to occur. Our proactive monitoring and maintenance approach prevents issues before they impact your school.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Academic Focus</h3>
                    <p className="text-gray-600">
                      Our support services are designed around the academic calendar, with enhanced support during exam periods and term starts.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Rapid Response</h3>
                    <p className="text-gray-600">
                      2-hour emergency response during school hours, with priority support during exam periods and critical educational deadlines.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Happy%20teachers%20and%20students%20using%20modern%20printers%20in%20a%20bright%20Harrow%20school%20environment%2C%20educational%20technology%2C%20professional%20school%20setting%2C%20diverse%20group%2C%20natural%20lighting%2C%20contemporary%20classroom%20atmosphere&width=600&height=400&seq=harrow-schools&orientation=landscape"
                alt="Harrow Schools Print Support"
                className="rounded-2xl shadow-2xl w-full object-cover object-top"
              />
              <div className="mt-8 bg-purple-50 rounded-xl p-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                </div>
                <p className="text-gray-700 italic mb-4">
                  "The support team is fantastic! They've trained our staff so well that we rarely have printing issues anymore."
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  Emma Roberts, Head Teacher<br />
                  <span className="text-gray-600">Harrow High School</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Packages */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Support Packages for Harrow Schools
            </h2>
            <p className="text-xl text-gray-600">
              Choose the support level that best fits your school's needs and requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential Support</h3>
                <p className="text-gray-600">Basic support package</p>
                <div className="text-3xl font-bold text-purple-600 mt-4">£49/month</div>
                <div className="text-sm text-gray-500">Per device</div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Business hours support</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">£0.003 B&W / £0.03 colour</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Basic staff training</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Email support</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">4-hour response time</span>
                </li>
              </ul>
              <a 
                href="#consultation" 
                className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold transition-colors text-center block whitespace-nowrap cursor-pointer"
              >
                Get Quote
              </a>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border-2 border-orange-500 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Most Popular</span>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Support</h3>
                <p className="text-gray-600">Comprehensive support</p>
                <div className="text-3xl font-bold text-orange-600 mt-4">£89/month</div>
                <div className="text-sm text-gray-500">Per device</div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">24/7 support hotline</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">£0.003 B&W / £0.03 colour</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Comprehensive training</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Preventive maintenance</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">2-hour response time</span>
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
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise Support</h3>
                <p className="text-gray-600">Full-service solution</p>
                <div className="text-3xl font-bold text-blue-600 mt-4">Custom</div>
                <div className="text-sm text-gray-500">Tailored pricing</div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Dedicated support team</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">£0.003 B&W / £0.03 colour</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">On-site technician</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">Custom training programs</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">1-hour response time</span>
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
                Local Support for Harrow Educational Community
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Based in North West London, we provide dedicated support to schools across Harrow, from Harrow-on-the-Hill to Wealdstone, ensuring rapid response times and local expertise.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Harrow Coverage Areas</h3>
                    <p className="text-gray-600">Harrow-on-the-Hill, Wealdstone, Stanmore, Pinner, Ruislip, Northwood, and surrounding areas</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Emergency School Support</h3>
                    <p className="text-gray-600">Dedicated emergency line for exam periods and critical educational deadlines</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Academic Calendar Support</h3>
                    <p className="text-gray-600">Enhanced support aligned with academic terms and exam periods</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:text-center">
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get Your Free Support Assessment</h3>
                <p className="text-gray-600 mb-6">
                  Discover how our comprehensive support services can improve your school's printing reliability.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">24/7 technical support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Comprehensive staff training</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Preventive maintenance</span>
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
                  Get Support Assessment
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consultation" className="py-16 bg-purple-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Contact Us / Get Started
            </h2>
            <p className="text-xl text-purple-100">
              Tell us about your school's support needs and we'll provide the perfect solution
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
                  placeholder="Tell us about your support needs, challenges, or specific requirements..."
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
                All Harrow Schools<br />
                2-Hour Response Time
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HarrowPage;
