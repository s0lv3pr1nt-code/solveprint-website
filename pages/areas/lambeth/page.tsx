import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Shield, Users, Wrench, CheckCircle, Star, ArrowRight, AlertTriangle } from 'lucide-react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

export default function LambethPage() {
  const [formData, setFormData] = useState({
    schoolName: '',
    contactName: '',
    email: '',
    phone: '',
    studentCount: '',
    currentIssues: '',
    serviceType: '',
    urgency: '',
    preferredContact: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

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
        setSubmitStatus('success');
        setFormData({
          schoolName: '',
          contactName: '',
          email: '',
          phone: '',
          studentCount: '',
          currentIssues: '',
          serviceType: '',
          urgency: '',
          preferredContact: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <div className="min-h-screen bg-white">
        <Header />
        
        {/* Emergency Support Banner */}
        <div className="bg-red-600 text-white py-2">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-medium">
              <AlertTriangle className="h-4 w-4" />
              <span>Emergency School Support: Call 07743730963 - Same Day Response Available</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-20"
          style={{
            backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.9), rgba(30, 58, 138, 0.8)), url('https://readdy.ai/api/search-image?query=Modern%20school%20office%20with%20professional%20photocopier%20being%20serviced%20by%20expert%20technician%2C%20bright%20educational%20environment%20with%20learning%20materials%20and%20books%2C%20clean%20organized%20workspace%2C%20professional%20maintenance%20service%20in%20academic%20setting&width=1920&height=1080&seq=lambeth-hero&orientation=landscape')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Photocopier Service for <span className="text-orange-400">Lambeth</span> Schools
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100">
                Expert maintenance, repair & support services for educational institutions across Lambeth
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8 border border-white/20">
                <div className="text-2xl font-bold text-orange-400 mb-2">Education Pricing</div>
                <div className="text-lg">
                  <span className="font-semibold">£0.003</span> per B&amp;W copy • <span className="font-semibold">£0.03</span> per colour copy
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Book Service Visit
                </a>
                <a href="tel:07743730963" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-colors border border-white/30 whitespace-nowrap">
                  Emergency: 07743730963
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Service Coverage */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Comprehensive Service Coverage Across <span className="text-orange-500">Lambeth</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Professional photocopier maintenance and repair services for schools throughout Lambeth borough
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Brixton &amp; Streatham</h3>
                <p className="text-gray-600 text-sm">Primary &amp; secondary schools, academies</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Clapham &amp; Stockwell</h3>
                <p className="text-gray-600 text-sm">Independent schools, colleges</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Vauxhall &amp; Kennington</h3>
                <p className="text-gray-600 text-sm">Special needs schools, nurseries</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Waterloo &amp; South Bank</h3>
                <p className="text-gray-600 text-sm">Universities, training centers</p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Lambeth Schools Choose <span className="text-orange-500">IQ</span> Photocopiers
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized service solutions designed for the unique needs of educational institutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Same-Day Response</h3>
                <p className="text-gray-600 mb-4">
                  Emergency repairs within 4 hours during school hours. We understand education can't wait.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Priority during exam periods</li>
                  <li>• Term-time emergency support</li>
                  <li>• Holiday maintenance scheduling</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Education Specialists</h3>
                <p className="text-gray-600 mb-4">
                  Technicians trained specifically for school environments and educational workflows.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• DBS-checked engineers</li>
                  <li>• School-hours service visits</li>
                  <li>• Staff training included</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Preventive Maintenance</h3>
                <p className="text-gray-600 mb-4">
                  Scheduled maintenance to prevent breakdowns during critical school periods.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Quarterly health checks</li>
                  <li>• Parts replacement program</li>
                  <li>• Performance optimization</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">All-Brand Service</h3>
                <p className="text-gray-600 mb-4">
                  Expert service for all photocopier brands and models in your school.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Canon, Xerox, HP, Ricoh</li>
                  <li>• Legacy system support</li>
                  <li>• Genuine parts guarantee</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Budget-Friendly</h3>
                <p className="text-gray-600 mb-4">
                  Transparent pricing with education discounts and flexible payment terms.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• No hidden charges</li>
                  <li>• Annual service contracts</li>
                  <li>• Budget planning support</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-teal-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Phone className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">24/7 Support Line</h3>
                <p className="text-gray-600 mb-4">
                  Always available when you need us most, including during exam periods.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Remote diagnostics</li>
                  <li>• Telephone troubleshooting</li>
                  <li>• Emergency dispatch</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Service Packages */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Service Packages for <span className="text-orange-500">Lambeth</span> Schools
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive maintenance and support packages designed for educational budgets
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential Service</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-2">£89<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-gray-600">Perfect for small primary schools</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Quarterly maintenance visits</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Same-day emergency response</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Basic parts included</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Phone support 9-5</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Staff training session</span>
                  </li>
                </ul>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Choose Essential
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-orange-500 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Most Popular</span>
                </div>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Professional Service</h3>
                  <div className="text-3xl font-bold text-orange-600 mb-2">£149<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-gray-600">Ideal for secondary schools</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Monthly maintenance visits</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">4-hour emergency response</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">All parts &amp; consumables</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">24/7 phone support</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Quarterly staff training</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Performance reporting</span>
                  </li>
                </ul>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Choose Professional
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Premium Service</h3>
                  <div className="text-3xl font-bold text-purple-600 mb-2">£249<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-gray-600">For large schools &amp; colleges</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Weekly maintenance checks</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">2-hour emergency response</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Premium parts &amp; upgrades</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Dedicated account manager</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Monthly staff training</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Equipment replacement program</span>
                  </li>
                </ul>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Choose Premium
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                What Lambeth Schools Say About <span className="text-orange-500">IQ</span> Photocopiers
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "IQ Photocopiers saved our exam period when our main copier broke down. They had a replacement running within 2 hours. Exceptional service!"
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">Sarah Mitchell</div>
                  <div className="text-gray-600">Head Teacher, Brixton Primary School</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "The education pricing has helped us stay within budget while maintaining excellent print quality. Their technicians are always professional and efficient."
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">David Thompson</div>
                  <div className="text-gray-600">Business Manager, Streatham Academy</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "Preventive maintenance has eliminated unexpected breakdowns. Our staff love the training sessions - they're now confident handling basic issues themselves."
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">Emma Roberts</div>
                  <div className="text-gray-600">IT Coordinator, Clapham College</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section id="contact" className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Book Your Service Visit for <span className="text-orange-500">Lambeth</span> Schools
                </h2>
                <p className="text-xl text-gray-600">
                  Get expert photocopier service and maintenance for your educational institution
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Contact Information</h3>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Phone className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Emergency Service</div>
                        <div className="text-gray-600">07743730963</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Mail className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Email Support</div>
                        <div className="text-gray-600">lambeth@iqphotocopiers.co.uk</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Clock className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Service Hours</div>
                        <div className="text-gray-600">Mon-Fri: 8:00 AM - 6:00 PM</div>
                        <div className="text-gray-600">Emergency: 24/7</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-2">Education Pricing Guarantee</h4>
                    <p className="text-blue-800 text-sm">
                      All Lambeth schools benefit from our special education rates: £0.003 per B&amp;W copy and £0.03 per colour copy. 
                      No hidden fees, transparent pricing for educational budgets.
                    </p>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                  <form onSubmit={handleSubmit} data-readdy-form id="universal-contact-form">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="full_name"
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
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
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                          placeholder="Your school name"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                          placeholder="your.email@school.edu"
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
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                          placeholder="020 XXXX XXXX"
                        />
                      </div>
                    </div>

                    <div className="mb-6">
                      <label htmlFor="inquiry_type" className="block text-sm font-medium text-gray-700 mb-2">
                        Inquiry Type *
                      </label>
                      <select
                        id="inquiry_type"
                        name="inquiry_type"
                        value={formData.inquiry_type}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                      >
                        <option value="">Select Inquiry Type</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Request a Quote / Pricing">Request a Quote / Pricing</option>
                        <option value="Photocopier Repair / Support">Photocopier Repair / Support</option>
                        <option value="Leasing or Rental Question">Leasing or Rental Question</option>
                        <option value="Schools &amp; Education Services">Schools &amp; Education Services</option>
                      </select>
                    </div>

                    <div className="mb-6">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        maxLength={500}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm"
                        placeholder="Tell us about your service needs, current issues, equipment models, or specific requirements..."
                      />
                      <div className="text-xs text-gray-500 mt-1">
                        {formData.message.length}/500 characters
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          Send My Enquiry
                          <ArrowRight className="h-5 w-5" />
                        </>
                      )}
                    </button>

                    {submitStatus === 'success' && (
                      <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-green-800 text-sm">
                          Thank you! We'll contact you within 24 hours to discuss your requirements.
                        </p>
                      </div>
                    )}

                    {submitStatus === 'error' && (
                      <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800 text-sm">
                          There was an error submitting your request. Please try again or call us directly.
                        </p>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
