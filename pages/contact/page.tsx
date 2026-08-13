import { useState, useEffect } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const ContactPage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'Contact SolvePrint London - Get Quote | Photocopier Sales & Repair Services';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Contact SolvePrint London for photocopier sales, rental, repair services. Call 07743730963 for free quote. 4-hour response time across London. Expert consultation available.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'contact solveprint, london photocopier quote, printer repair contact, office equipment consultation');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact SolvePrint London",
      "description": "Contact SolvePrint London for photocopier sales, rental, repair services",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/contact`,
      "mainEntity": {
        "@type": "LocalBusiness",
        "name": "SolvePrint",
        "telephone": "07743730963",
        "email": "info@solveprint.co.uk",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "123 Business Park Way",
          "addressLocality": "London",
          "postalCode": "SW1A 1AA",
          "addressCountry": "GB"
        },
        "openingHours": "Mo-Fr 08:30-17:30"
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const [formData, setFormData] = useState({
    full_name: '',
    company_name: '',
    email: '',
    phone: '',
    inquiry_type: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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

      const response = await fetch('https://readdy.ai/api/form/d407q6e57099chcag320', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('Thank you! We\'ll contact you within 24 hours to discuss your requirements.');
        setFormData({ full_name: '', company_name: '', email: '', phone: '', inquiry_type: '', message: '' });
      } else {
        setSubmitStatus('Something went wrong. Please try again or call us directly.');
      }
    } catch (error) {
      setSubmitStatus('Something went wrong. Please try again or call us directly.');
    }
    
    setIsSubmitting(false);
  };

  const contactMethods = [
    {
      icon: '📞',
      title: 'Call Us',
      description: 'Speak to our London experts',
      contact: '07743730963',
      action: 'tel:07743730963',
      available: 'Mon-Fri 8:30am-5:30pm'
    },
    {
      icon: '✉️',
      title: 'Email Us',
      description: 'Send us your requirements',
      contact: 'info@solveprint.co.uk',
      action: 'mailto:info@solveprint.co.uk',
      available: 'Mon-Fri 8:30am-5:30pm'
    }
  ];

  const services = [
    {
      title: 'Sales Consultation',
      description: 'Expert advice on the perfect Konica Minolta solution',
      icon: '🛒'
    },
    {
      title: 'Rental Quotes',
      description: 'All-inclusive rental plans with transparent pricing',
      icon: '📅'
    },
    {
      title: 'Service & Repairs',
      description: '4-hour response time across London for urgent repairs',
      icon: '🔧'
    },
    {
      title: 'SolvePrint Analysis',
      description: 'Free assessment of your current printing costs',
      icon: '📊'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Mobile First */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Contact SolvePrint London
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Ready to discover smarter printing solutions? Our London experts are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <a
              href="tel:07743730963"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Call: 07743730963
            </a>
            <a
              href="#contact-form"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Send Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Contact Methods - Mobile Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
            <p className="text-lg text-gray-600">Choose the best way to reach our London team</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl">{method.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{method.description}</p>
                <a href={method.action} className="font-bold hover:underline cursor-pointer">
                  {method.contact}
                </a>
                <p className="text-xs text-gray-500">{method.available}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services We Offer - Mobile Cards */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">How Can We Help?</h2>
            <p className="text-lg text-gray-600">Our comprehensive services for London businesses</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl">{service.icon}</span>
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-xs">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Universal Contact Form - Mobile Optimized */}
      <section id="contact-form" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Contact Us / Get Started
            </h2>
            <p className="text-lg text-gray-600">
              Tell us about your business and we'll recommend the perfect solution
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-2xl p-6 sm:p-8 shadow-xl" data-readdy-form id="universal-contact-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Full Name"
              />
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Phone Number (Optional)"
              />
            </div>
            
            <select
              name="inquiry_type"
              value={formData.inquiry_type}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8 mb-4"
            >
              <option value="">Select Inquiry Type</option>
              <option value="General Inquiry">General Inquiry</option>
              <option value="Request a Quote / Pricing">Request a Quote / Pricing</option>
              <option value="Photocopier Repair / Support">Photocopier Repair / Support</option>
              <option value="Leasing or Rental Question">Leasing or Rental Question</option>
              <option value="Schools & Education Services">Schools & Education Services</option>
            </select>
            
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={5}
              maxLength={500}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-6"
              placeholder="Tell us about your printing needs, budget, timeline, or any specific requirements..."
            ></textarea>
            
            {submitStatus && (
              <div className={`mb-6 p-4 rounded-xl text-sm ${submitStatus.includes('Thank you') ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}`}>
                {submitStatus}
              </div>
            )}
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-7... transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Sending...' : 'Send My Enquiry'}
            </button>
          </form>
        </div>
      </section>

      {/* Location & Map - Mobile Optimized */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Our UK Service Areas</h2>
              <p className="text-lg text-gray-600 mb-8">
                We provide photocopier services across major UK cities and regions. Contact us to see if we cover your area.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <span className="text-blue-600 mr-4 mt-1">📍</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">SolvePrint UK</p>
                    <p className="text-gray-600 text-sm">Nationwide Service Coverage</p>
                    <p className="text-gray-600 text-sm">London, Birmingham, Manchester & More</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <span className="text-blue-600 mr-4">🕒</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Service Hours</p>
                    <p className="text-gray-600 text-sm">Monday - Friday: 8:30am - 5:30pm</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <span className="text-blue-600 mr-4">🚛</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Service Areas</p>
                    <p className="text-gray-600 text-sm">London, Birmingham, Manchester, Bristol, Edinburgh, Liverpool, Sheffield, Glasgow, Leeds</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <a
                  href="tel:07743730963"
                  className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
                >
                  Call Now: 07743730963
                </a>
              </div>
            </div>
            
            <div>
              <div className="w-full h-64 sm:h-80 lg:h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9932234.135788806!2d-13.686040365234375!3d54.559322587890625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x25a3b1142c791a9%3A0xc4f8a0433288257a!2sUnited%20Kingdom!5e0!3m2!1sen!2sus!4v1635959542123!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SolvePrint UK Service Areas"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact - Mobile Banner */}
      <section className="py-12 px-4 bg-red-600 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-xl sm:text-2xl font-bold mb-4">Need Emergency Service?</h3>
          <p className="text-red-100 mb-6 text-sm sm:text-base">
            Printer broken? Can't wait? Call our emergency line for immediate assistance.
          </p>
          <a
            href="tel:02071234567"
            className="bg-white text-red-600 px-8 py-3 rounded-xl font-semibold text-lg hover:bg-red-50 transition-all cursor-pointer whitespace-nowrap inline-block"
          >
            Emergency: 07743730963
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
