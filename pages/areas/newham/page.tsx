import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, TrendingUp, Users, BarChart3, CheckCircle, Star, ArrowRight, AlertTriangle, Printer } from 'lucide-react';
import Header from '../../../components/feature/Header';
import Footer from '../../../components/feature/Footer';

export default function NewhamPage() {
  const [formData, setFormData] = useState({
    schoolName: '',
    contactName: '',
    email: '',
    phone: '',
    studentCount: '',
    monthlyVolume: '',
    currentChallenges: '',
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
          monthlyVolume: '',
          currentChallenges: '',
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
      {/* Simple in-page SEO block (removed Helmet for safety) */}
      
      <div className="min-h-screen bg-white">
        <Header />
        
        {/* Emergency Support Banner */}
        <div className="bg-red-600 text-white py-2">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-medium">
              <AlertTriangle className="h-4 w-4" />
              <span>High Volume Emergency Support: Call 020 7946 0319 - Industrial Equipment Available</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 text-white py-20"
          style={{
            backgroundImage: `linear-gradient(rgba(88, 28, 135, 0.9), rgba(88, 28, 135, 0.8)), url('https://readdy.ai/api/search-image?query=Modern%20high-capacity%20industrial%20photocopier%20in%20large%20school%20printing%20room%2C%20multiple%20printing%20stations%20with%20high%20volume%20output%2C%20busy%20educational%20environment%20with%20efficient%20workflow%20systems%2C%20professional%20printing%20operation%20with%20stacks%20of%20documents&width=1920&height=1080&seq=newham-hero&orientation=landscape')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}>
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                High Volume Printing for <span className="text-orange-400">Newham</span> Schools
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-purple-100">
                Industrial-grade printing solutions for large educational institutions with demanding requirements
              </p>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8 border border-white/20">
                <div className="text-2xl font-bold text-orange-400 mb-2">Volume Education Pricing</div>
                <div className="text-lg">
                  <span className="font-semibold">£0.003</span> per B&W copy • <span className="font-semibold">£0.03</span> per colour copy
                </div>
                <div className="text-sm text-purple-200 mt-2">Special rates for 50,000+ monthly volumes</div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#contact" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Get Volume Assessment
                </a>
                <a href="tel:02079460319" className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg font-semibold transition-colors border border-white/30 whitespace-nowrap">
                  Emergency: 020 7946 0319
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
                High Volume Solutions Across <span className="text-orange-500">Newham</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized printing infrastructure for large schools, colleges, and educational complexes
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Stratford & Olympic Park</h3>
                <p className="text-gray-600 text-sm">Large secondary schools, university campuses</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">East Ham & Beckton</h3>
                <p className="text-gray-600 text-sm">Multi-academy trusts, college complexes</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Forest Gate & Plaistow</h3>
                <p className="text-gray-600 text-sm">Large primary schools, education centers</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Canning Town & Custom House</h3>
                <p className="text-gray-600 text-sm">Technical colleges, training institutes</p>
              </div>
            </div>
          </div>
        </section>

        {/* Volume Capabilities */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Industrial-Grade Printing for <span className="text-orange-500">High Volume</span> Requirements
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Purpose-built solutions for schools with demanding printing needs and large student populations
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Ultra-High Capacity</h3>
                <p className="text-gray-600 mb-4">
                  Industrial photocopiers capable of 100,000+ pages per month with minimal downtime.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 150+ pages per minute</li>
                  <li>• 24/7 operation capability</li>
                  <li>• Automatic finishing options</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Multi-User Management</h3>
                <p className="text-gray-600 mb-4">
                  Advanced user authentication and department-based cost allocation systems.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Department cost tracking</li>
                  <li>• Student ID card integration</li>
                  <li>• Usage quota management</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Real-Time Analytics</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive reporting and analytics for volume optimization and cost control.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Live usage monitoring</li>
                  <li>• Predictive maintenance alerts</li>
                  <li>• Cost per department reports</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Printer className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Multiple Format Support</h3>
                <p className="text-gray-600 mb-4">
                  Handle everything from A4 documents to A0 posters and specialized educational materials.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• A4 to A0 paper sizes</li>
                  <li>• Booklet production</li>
                  <li>• Lamination capabilities</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Peak Period Support</h3>
                <p className="text-gray-600 mb-4">
                  Specialized support during exam periods, enrollment, and high-demand academic cycles.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Exam period priority</li>
                  <li>• Temporary capacity boost</li>
                  <li>• Extended service hours</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="bg-teal-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Redundancy Planning</h3>
                <p className="text-gray-600 mb-4">
                  Multiple machine setups and backup systems to ensure continuous operation.
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Backup equipment on-site</li>
                  <li>• Load balancing systems</li>
                  <li>• Emergency replacement units</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Volume Packages */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                High Volume Packages for <span className="text-orange-500">Newham</span> Schools
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Scalable solutions designed for large educational institutions with demanding printing requirements
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Standard Volume</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-2">£399<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-gray-600">Up to 50,000 pages/month</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">2 high-capacity machines</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Monthly maintenance visits</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Basic user management</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">4-hour response time</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Standard finishing options</span>
                  </li>
                </ul>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Choose Standard
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-orange-500 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">Most Popular</span>
                </div>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">High Volume</h3>
                  <div className="text-3xl font-bold text-orange-600 mb-2">£699<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-gray-600">Up to 100,000 pages/month</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">4 industrial-grade machines</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Weekly maintenance checks</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Advanced user management</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">2-hour response time</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Professional finishing suite</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Real-time analytics dashboard</span>
                  </li>
                </ul>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Choose High Volume
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise Volume</h3>
                  <div className="text-3xl font-bold text-purple-600 mb-2">£1,299<span className="text-lg text-gray-600">/month</span></div>
                  <p className="text-gray-600">200,000+ pages/month</p>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">8+ production-grade machines</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Daily monitoring & support</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Enterprise user management</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">1-hour response guarantee</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Complete finishing center</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">Dedicated account manager</span>
                  </li>
                </ul>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                  Choose Enterprise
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
                What Newham Schools Say About <span className="text-orange-500">IQ</span> High Volume Solutions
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
                  "Our printing volume increased 300% after becoming a multi-academy trust. IQ's industrial solutions handle our 80,000 monthly pages effortlessly."
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">Michael Chen</div>
                  <div className="text-gray-600">Operations Director, Stratford Academy Trust</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "The real-time analytics help us track department costs precisely. We've reduced printing waste by 40% while improving service quality."
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">Sarah Williams</div>
                  <div className="text-gray-600">Finance Manager, East Ham College</div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-100">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "During our GCSE exam period, we printed 25,000 papers in one week. The redundancy systems ensured zero downtime - absolutely critical for us."
                </p>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">James Rodriguez</div>
                  <div className="text-gray-600">Head of Operations, Forest Gate Secondary</div>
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
                  Get Your Volume Assessment for <span className="text-orange-500">Newham</span> Schools
                </h2>
                <p className="text-xl text-gray-600">
                  Discover how our high volume solutions can transform your school's printing infrastructure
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
                        <div className="font-semibold text-gray-900">Volume Solutions Hotline</div>
                        <div className="text-gray-600">020 7946 0319</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Mail className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Volume Solutions Team</div>
                        <div className="text-gray-600">newham@iqphotocopiers.co.uk</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center">
                        <Clock className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Assessment Hours</div>
                        <div className="text-gray-600">Mon-Fri: 8:00 AM - 6:00 PM</div>
                        <div className="text-gray-600">Emergency: 24/7</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-900 mb-2">High Volume Education Pricing</h4>
                    <p className="text-purple-800 text-sm">
                      All Newham schools benefit from our volume education rates: £0.003 per B&W copy and £0.03 per colour copy. 
                      Additional discounts available for 50,000+ monthly volumes.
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
                          placeholder="Your institution name"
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
                        <option value="Schools & Education Services">Schools & Education Services</option>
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
                        placeholder="Tell us about your high volume printing needs, current challenges, peak periods, or specific requirements..."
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
