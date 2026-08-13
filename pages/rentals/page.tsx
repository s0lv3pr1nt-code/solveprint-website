import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const RentalsPage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'Photocopier Rental & Leasing London - Flexible Terms | SolvePrint';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Flexible photocopier rental and leasing in London. All-inclusive packages with maintenance. Short and long-term options available. Get quote today.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier rental london, printer leasing, copier hire, office equipment rental');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Photocopier Rental and Leasing Services",
      "description": "Flexible photocopier rental and leasing solutions for London businesses",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/rentals`,
      "provider": {
        "@type": "LocalBusiness",
        "name": "SolvePrint",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "London",
          "addressCountry": "GB"
        }
      },
      "serviceType": "Equipment Rental",
      "areaServed": {
        "@type": "City",
        "name": "London"
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    staff_count: '',
    monthly_volume: '',
    requirements: ''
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
        setSubmitStatus('Thank you! We\'ll contact you within 24 hours with a personalised quote.');
        setFormData({ name: '', company: '', email: '', phone: '', staff_count: '', monthly_volume: '', requirements: '' });
      } else {
        setSubmitStatus('Something went wrong. Please try again or call us directly.');
      }
    } catch (error) {
      setSubmitStatus('Something went wrong. Please try again or call us directly.');
    }
    
    setIsSubmitting(false);
  };

  const rentalFeatures = [
    {
      icon: 'ri-calendar-check-line',
      title: 'Flexible Terms',
      description: 'Short-term rentals from 1 month to long-term agreements'
    },
    {
      icon: 'ri-truck-line',
      title: 'Fast Delivery',
      description: 'Same-day delivery across London for urgent requirements'
    },
    {
      icon: 'ri-tools-line',
      title: 'Full Maintenance',
      description: 'All repairs, servicing and consumables included'
    },
    {
      icon: 'ri-phone-line',
      title: '24/7 Support',
      description: 'Round-the-clock technical support when you need it'
    },
    {
      icon: 'ri-refresh-line',
      title: 'Equipment Upgrades',
      description: 'Switch to newer models during your rental period'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'No Hidden Costs',
      description: 'Transparent pricing with everything included upfront'
    }
  ];

  const equipmentTypes = [
    {
      title: 'Desktop Printers',
      image: 'https://readdy.ai/api/search-image?query=modern%20compact%20office%20desktop%20printer%20on%20white%20desk%20in%20bright%20professional%20office%20environment%2C%20clean%20minimalist%20design%2C%20high%20quality%20business%20equipment%2C%20natural%20lighting&width=400&height=300&seq=desktop1&orientation=landscape',
      features: ['A4 Color & Mono', 'Up to 40ppm', 'Network Ready', 'Mobile Printing'],
      ideal: 'Small offices, 1-10 users'
    },
    {
      title: 'Multifunction Devices',
      image: 'https://readdy.ai/api/search-image?query=large%20professional%20multifunction%20printer%20copier%20scanner%20in%20modern%20office%20setting%2C%20sleek%20white%20and%20black%20design%2C%20corporate%20environment%2C%20professional%20lighting&width=400&height=300&seq=mfp1&orientation=landscape',
      features: ['Print, Copy, Scan, Fax', 'A3 & A4 Capable', 'High Volume', 'Advanced Features'],
      ideal: 'Medium to large offices, 10+ users'
    },
    {
      title: 'Production Printers',
      image: 'https://readdy.ai/api/search-image?query=high-end%20production%20printer%20in%20professional%20print%20room%2C%20industrial%20grade%20equipment%2C%20clean%20white%20background%2C%20commercial%20printing%20environment&width=400&height=300&seq=production1&orientation=landscape',
      features: ['High Speed Printing', 'Professional Finishing', 'Large Paper Capacity', 'Color Management'],
      ideal: 'Print shops, high-volume businesses'
    }
  ];

  const rentalProcess = [
    {
      step: '01',
      title: 'Consultation',
      description: 'We assess your printing needs and recommend suitable equipment'
    },
    {
      step: '02',
      title: 'Quote',
      description: 'Receive a detailed rental quote with transparent pricing'
    },
    {
      step: '03',
      title: 'Delivery',
      description: 'Fast delivery and professional installation at your premises'
    },
    {
      step: '04',
      title: 'Support',
      description: 'Ongoing maintenance and support throughout your rental'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20 px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 64, 175, 0.8), rgba(37, 99, 235, 0.8)), url('https://readdy.ai/api/search-image?query=modern%20professional%20office%20environment%20with%20multiple%20printers%20and%20office%20equipment%2C%20clean%20corporate%20setting%2C%20bright%20natural%20lighting%2C%20business%20technology%20workspace&width=1200&height=600&seq=hero1&orientation=landscape')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Flexible Printer Rentals for London Businesses
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 leading-relaxed">
              From short-term projects to long-term solutions. Get the equipment you need with full support included.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md">
              <a
                href="#rental-enquiry"
                className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Get Rental Quote
              </a>
              <a
                href="tel:02071234567"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
              >
                Call: 07743730963
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rental Features */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Why Choose Our Rental Service?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive rental solutions designed for London businesses who need flexibility and reliability
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentalFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${feature.icon} text-2xl text-blue-600`}></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Types */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Available Equipment</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our extensive range of Konica Minolta equipment for any business requirement
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {equipmentTypes.map((equipment, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={equipment.image} 
                    alt={equipment.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{equipment.title}</h3>
                  <p className="text-blue-600 font-semibold mb-4">Ideal for: {equipment.ideal}</p>
                  <ul className="space-y-2 mb-6">
                    {equipment.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-4 h-4 flex items-center justify-center mr-3">
                          <i className="ri-check-line text-blue-600"></i>
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#rental-enquiry"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap inline-block text-center"
                  >
                    Rent This Equipment
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Process */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Simple Rental Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get your equipment up and running in just 4 easy steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rentalProcess.map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{process.title}</h3>
                <p className="text-gray-600 leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-blue-50 rounded-3xl p-12">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-double-quotes-l text-2xl text-white"></i>
              </div>
            </div>
            <blockquote className="text-2xl sm:text-3xl font-medium text-gray-900 mb-8 leading-relaxed">
              "SolvePrint saved our project when our main printer failed. Same-day delivery and setup meant we didn't miss our deadline."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-user-line text-white text-xl"></i>
                </div>
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Sarah Thompson</div>
                <div className="text-gray-600">Operations Manager, TechStart Ltd</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rental Enquiry Form */}
      <section id="rental-enquiry" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Get Your Rental Quote Today
            </h2>
            <p className="text-xl text-blue-100">
              Tell us your requirements and we'll provide a tailored rental solution
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl" data-readdy-form id="rental-enquiry-form">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Your Name"
              />
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Company Name"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Email Address"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder="Phone Number"
              />
              <select
                name="staff_count"
                value={formData.staff_count}
                onChange={handleInputChange}
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Number of Staff</option>
                <option value="1-5">1-5 staff</option>
                <option value="6-15">6-15 staff</option>
                <option value="16-30">16-30 staff</option>
                <option value="31-50">31-50 staff</option>
                <option value="50+">50+ staff</option>
              </select>
              <select
                name="monthly_volume"
                value={formData.monthly_volume}
                onChange={handleInputChange}
                className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm pr-8"
              >
                <option value="">Expected Monthly Volume</option>
                <option value="0-1000">0-1,000 pages</option>
                <option value="1000-3000">1,000-3,000 pages</option>
                <option value="3000-5000">3,000-5,000 pages</option>
                <option value="5000-10000">5,000-10,000 pages</option>
                <option value="10000+">10,000+ pages</option>
              </select>
            </div>
            
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleInputChange}
              rows={4}
              maxLength={500}
              className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm mb-6"
              placeholder="Tell us about your rental requirements, duration needed, and any specific features..."
            ></textarea>
            
            {submitStatus && (
              <div className={`mb-6 p-4 rounded-xl text-sm ${submitStatus.includes('Thank you') ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}`}>
                {submitStatus}
              </div>
            )}
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSubmitting ? 'Sending Request...' : 'Get My Rental Quote'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default RentalsPage;
