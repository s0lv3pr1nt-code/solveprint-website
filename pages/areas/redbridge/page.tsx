import { useState } from 'react';
import { Phone, Mail, MapPin, Shield, Lock, Users, FileText, Clock, CheckCircle, Star, ArrowRight, Printer, School, GraduationCap, BookOpen } from 'lucide-react';

const RedbridgePage = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    company_name: '',
    email: '',
    phone: '',
    inquiry_type: '',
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
        alert('Thank you! We will contact you within 24 hours to discuss your school\'s printing needs.');
        setFormData({ full_name: '', company_name: '', email: '', phone: '', inquiry_type: '', message: '' });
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
            🚨 Emergency School Printer Support in Redbridge - Call <a href="tel:07743730963" className="underline font-bold">07743730963</a> for Same-Day Response
          </p>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-20">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20school%20building%20in%20Redbridge%20London%20with%20students%20walking%20outside%2C%20bright%20educational%20environment%2C%20contemporary%20architecture%2C%20natural%20lighting%2C%20professional%20photography%20style%2C%20clean%20and%20welcoming%20atmosphere&width=1200&height=600&seq=redbridge-hero&orientation=landscape')`
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Secure Print Solutions for <span className="text-orange-400">Redbridge</span> Schools
              </h1>
              <p className="text-xl mb-8 text-blue-100">
                Protecting student data and educational documents with advanced security features. Trusted by over 150 schools across Redbridge for secure, cost-effective printing solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a 
                  href="#consultation" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Get Free Security Assessment
                </a>
                <a 
                  href="tel:07743730963" 
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  Call: 07743730963
                </a>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-green-400" />
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-5 h-5 text-green-400" />
                  <span>Secure Print Release</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>DfE Approved</span>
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
                  <div className="text-sm text-blue-200 mt-4">
                    *Special education rates for Redbridge schools. Includes secure print release and user authentication.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Advanced Security for Educational Environments
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Protecting sensitive student information and educational documents with enterprise‑grade security features designed specifically for schools.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Secure Print Release</h3>
              <p className="text-gray-600 mb-4">
                Documents only print when authenticated users are present at the device, preventing sensitive information from being left unattended.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• PIN code authentication</li>
                <li>• ID card integration</li>
                <li>• Biometric options available</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <Lock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Data Encryption</h3>
              <p className="text-gray-600 mb-4">
                All print jobs are encrypted in transit and at rest, ensuring student records and exam papers remain completely secure.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• 256-bit AES encryption</li>
                <li>• Secure network protocols</li>
                <li>• GDPR compliance built‑in</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">User Access Control</h3>
              <p className="text-gray-600 mb-4">
                Granular permissions ensure only authorized staff can access specific functions and sensitive documents.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Role‑based permissions</li>
                <li>• Department restrictions</li>
                <li>• Audit trail logging</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <FileText className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Document Tracking</h3>
              <p className="text-gray-600 mb-4">
                Complete visibility of who printed what, when, and where - essential for safeguarding compliance.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Real‑time monitoring</li>
                <li>• Detailed reporting</li>
                <li>• Compliance dashboards</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Time‑Based Controls</h3>
              <p className="text-gray-600 mb-4">
                Restrict printing access to school hours and specific time periods to prevent unauthorized usage.
              </p>
              <ul className="text-sm text-gray-5
                space-y-2">
                <li>• Scheduled access windows</li>
                <li>• Holiday restrictions</li>
                <li>• Emergency override options</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <School className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Multi‑Site Management</h3>
              <p className="text-gray-600 mb-4">
                Centrally manage security policies across multiple school locations in Redbridge from a single dashboard.
              </p>
              <ul className="text-sm text-gray-500 space-y-2">
                <li>• Unified administration</li>
                <li>• Policy synchronization</li>
                <li>• Cross‑site reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Redbridge Schools Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Redbridge Schools Trust <span className="text-orange-500">IQ</span> Print Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Supporting educational excellence across Redbridge with secure, reliable printing infrastructure
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Education Specialists</h3>
                    <p className="text-gray-600">
                      Over 15 years serving Redbridge schools, from primary academies to secondary colleges. We understand the unique challenges of educational printing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Safeguarding Compliant</h3>
                    <p className="text-gray-600">
                      All our solutions meet DfE safeguarding requirements and GDPR standards, with regular compliance audits and staff DBS checks.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Curriculum Support</h3>
                    <p className="text-gray-600">
                      From exam papers to learning resources, our secure printing supports every aspect of the educational journey in Redbridge schools.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Term‑Time Response</h3>
                    <p className="text-gray-600">
                      4‑hour response during school hours, with emergency support available for exam periods and critical educational deadlines.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Happy%20teachers%20and%20students%20using%20modern%20secure%20printers%20in%20a%20bright%20Redbridge%20school%20environment%2C%20educational%20technology%2C%20professional%20school%20setting%2C%20diverse%20group%2C%20natural%20lighting%2C%20contemporary%20classroom%20atmosphere&width=600&height=400&seq=redbridge-schools&orientation=landscape"
                alt="Redbridge Schools Secure Printing"
                className="rounded-2xl shadow-2xl w-full object-cover object-top"
              />
              <div className="mt-8 bg-blue-50 rounded-xl p-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                </div>
                <p className="text-gray-700 italic mb-4">
                  "The secure print release has transformed how we handle confidential documents. No more sensitive papers left on printers!"
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  Sarah Mitchell, IT Manager<br />
                  <span className="text-gray-600">Redbridge Primary Academy</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services for Schools */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Complete Print Solutions for Redbridge Schools
            </h2>
            <p className="text-xl text-gray-600">
              From secure document handling to cost‑effective printing, we support every educational need
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Printer className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Leasing</h3>
              <p className="text-gray-600 text-sm mb-4">
                Flexible lease agreements with built‑in security features for educational environments.
              </p>
              <div className="text-2xl font-bold text-orange-500 mb-2">£0.003</div>
              <div className="text-sm text-gray-500">per B&W page</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Security Audits</h3>
              <p className="text-gray-600 text-sm mb-4">
                Regular security assessments to ensure ongoing compliance and data protection.
              </p>
              <div className="text-2xl font-bold text-orange-500 mb-2">£0.03</div>
              <div className="text-sm text-gray-500">per colour page</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Staff Training</h3>
              <p className="text-gray-600 text-sm mb-4">
                Comprehensive training on secure printing practices and system usage for all staff.
              </p>
              <div className="text-lg font-semibold text-green-600 mb-2">Included</div>
              <div className="text-sm text-gray-500">with all packages</div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm mb-4">
                Round‑the‑clock technical support with priority response during exam periods.
              </p>
              <div className="text-lg font-semibold text-green-600 mb-2">4 Hour</div>
              <div className="text-sm text-gray-500">response time</div>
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
                Local Support for Redbridge Educational Community
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Based in East London, we provide dedicated support to schools across Redbridge, from Ilford to Woodford, ensuring rapid response times and local expertise.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-orange-500 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Redbridge Coverage Areas</h3>
                    <p className="text-gray-600">Ilford, Woodford, Wanstead, Gants Hill, Barkingside, Clayhall, Fairlop, Hainault, and surrounding areas</p>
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
                    <h3 className="font-semibold text-gray-900 mb-1">Term‑Time Priority</h3>
                    <p className="text-gray-600">Enhanced support during school terms with 4‑hour response guarantee</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:text-center">
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get Your Free Security Assessment</h3>
                <p className="text-gray-600 mb-6">
                  Discover how secure printing can protect your school's sensitive information while reducing costs.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Comprehensive security audit</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Cost analysis and savings report</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">Customized security recommendations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-700">No obligation consultation</span>
                  </div>
                </div>
                <a 
                  href="#consultation" 
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors mt-6 whitespace-nowrap cursor-pointer"
                >
                  Book Free Assessment
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section id="consultation" className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Contact Us / Get Started
            </h2>
            <p className="text-xl text-blue-100">
              Tell us about your school's security needs and we'll provide the perfect solution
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
                  placeholder="Tell us about your printing needs, security concerns, or specific requirements..."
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
                All Redbridge Schools<br />
                4-Hour Response Time
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RedbridgePage;
