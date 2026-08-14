
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const SolutionsPage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'Business Print Solutions London - Custom Office Technology | SolvePrint';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Custom business print solutions for London companies. Tailored office technology packages, workflow optimization, cost reduction strategies. Free consultation.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'business print solutions london, office technology solutions, print workflow optimization, custom print packages');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Custom Business Print Solutions",
      "description": "Tailored print solutions and office technology packages for London businesses",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/solutions`,
      "provider": {
        "@type": "LocalBusiness",
        "name": "SolvePrint",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "London",
          "addressCountry": "GB"
        }
      },
      "serviceType": "Business Consulting",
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

  const businessSolutions = [
    {
      title: 'Small Offices (1-10 Users)',
      subtitle: 'Compact solutions for growing businesses',
      image: 'https://readdy.ai/api/search-image?query=Small%20modern%20London%20office%20with%205-8%20people%20working%20efficiently%2C%20compact%20Konica%20Minolta%20desktop%20printer%20in%20background%2C%20bright%20natural%20lighting%2C%20professional%20atmosphere%2C%20clean%20minimalist%20workspace%20design&width=600&height=400&seq=small-office&orientation=landscape',
      description: 'Perfect for startups, small businesses, and satellite offices. Our compact desktop solutions deliver professional quality without taking up valuable office space.',
      features: [
        'A4 Desktop Models',
        'Easy Installation & Setup',
        'Mobile Printing Support',
        'Energy Efficient Operation',
        'Compact Footprint',
        'Professional Quality'
      ],
      recommendedModels: [
        {
          name: 'bizhub C3110',
          type: 'A4 Colour Desktop',
          speed: '31 ppm'
        },
        {
          name: 'bizhub 4050',
          type: 'A4 Mono Desktop',
          speed: '40 ppm'
        }
      ]
    },
    {
      title: 'Medium Businesses (10-50 Users)',
      subtitle: 'Versatile A3 systems for growing teams',
      image: 'https://readdy.ai/api/search-image?query=Medium-sized%20London%20office%20with%2020-30%20professionals%20working%20collaboratively%2C%20Konica%20Minolta%20A3%20multifunction%20printer%20prominently%20featured%2C%20modern%20open-plan%20workspace%2C%20natural%20lighting%2C%20professional%20business%20environment&width=600&height=400&seq=medium-office&orientation=landscape',
      description: 'The sweet spot for most London businesses. A3 multifunction systems that handle everything from daily documents to professional marketing materials.',
      features: [
        'A3 Colour Multifunction',
        'Advanced Scanning Features',
        'Touch Screen Operation',
        'Cloud Connectivity',
        'Finishing Options Available',
        'Scalable Solutions'
      ],
      recommendedModels: [
        {
          name: 'bizhub C227',
          type: 'A3 Colour MFP',
          speed: '22 ppm'
        },
        {
          name: 'bizhub C251i',
          type: 'A3 Colour MFP',
          speed: '25 ppm'
        },
        {
          name: 'bizhub 308e',
          type: 'A3 Mono MFP',
          speed: '30 ppm'
        }
      ]
    },
    {
      title: 'Large Offices (50+ Users)',
      subtitle: 'Enterprise-grade solutions for demanding environments',
      image: 'https://readdy.ai/api/search-image?query=Large%20corporate%20London%20office%20with%2050%20employees%20in%20busy%20professional%20environment%2C%20high-volume%20Konica%20Minolta%20production%20printer%20system%2C%20modern%20corporate%20workspace%2C%20efficient%20workflow%2C%20professional%20business%20setting&width=600&height=400&seq=large-office&orientation=landscape',
      description: 'High-speed, high-volume systems designed for the most demanding business environments. Enterprise features with production-level reliability.',
      features: [
        'High-Speed Production',
        'Enterprise Security Features',
        'Advanced Finishing Options',
        'Workflow Integration',
        '24/7 Support Available',
        'Usage Analytics & Reporting'
      ],
      recommendedModels: [
        {
          name: 'bizhub C458',
          type: 'A3 Colour MFP',
          speed: '45 ppm'
        },
        {
          name: 'bizhub C659',
          type: 'A3 Colour MFP',
          speed: '65 ppm'
        },
        {
          name: 'bizhub 558e',
          type: 'A3 Mono MFP',
          speed: '55 ppm'
        }
      ]
    }
  ];

  const industrySpecific = [
    {
      industry: 'Legal Firms',
      icon: 'ri-scales-3-line',
      needs: ['High-volume document processing', 'Secure printing', 'Professional presentation'],
      solution: 'A3 monochrome systems with advanced security and finishing options'
    },
    {
      industry: 'Healthcare',
      icon: 'ri-heart-pulse-line',
      needs: ['Confidential document handling', 'Reliable operation', 'Compliance features'],
      solution: 'Secure multifunction systems with user authentication and audit trails'
    },
    {
      industry: 'Creative Agencies',
      icon: 'ri-palette-line',
      needs: ['High-quality colour output', 'Large format capability', 'Fast turnaround'],
      solution: 'Professional colour systems with accurate colour reproduction'
    },
    {
      industry: 'Financial Services',
      icon: 'ri-bank-line',
      needs: ['Security compliance', 'High reliability', 'Professional documents'],
      solution: 'Enterprise systems with advanced security and user management'
    },
    {
      industry: 'Education',
      icon: 'ri-graduation-cap-line',
      needs: ['Cost-effective operation', 'High volume capability', 'Easy maintenance'],
      solution: 'Efficient systems with low running costs and reliable performance'
    },
    {
      industry: 'Property & Construction',
      icon: 'ri-building-line',
      needs: ['A3 plan printing', 'Mobile printing', 'Durable operation'],
      solution: 'Robust A3 systems with mobile connectivity and large paper handling'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Mobile First */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Smart Solutions for Every Business
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Tailored Konica Minolta solutions for businesses of all sizes and industries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Recommendation
            </Link>
            <a
              href="tel:02071234567"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Call Expert
            </a>
          </div>
        </div>
      </section>

      {/* A4 vs A3 Explanation - Mobile Optimized */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">A4 vs A3: Which is Right?</h2>
            <p className="text-lg text-gray-600">Understanding the difference helps you choose the perfect solution</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-file-text-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 text-center">A4 Desktop Solutions</h3>
              <p className="text-gray-600 mb-6 text-center text-sm">
                Perfect for standard business documents, letters, and everyday printing needs.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Compact desktop footprint</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Lower monthly costs</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Ideal for 1-10 users</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Standard business documents</span>
                </li>
              </ul>
              <div className="text-center">
                <span className="text-lg font-semibold text-blue-600">Contact for pricing</span>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className="ri-file-copy-line text-2xl text-purple-600"></i>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 text-center">A3 Multifunction Systems</h3>
              <p className="text-gray-600 mb-6 text-center text-sm">
                Versatile systems that handle both A4 and A3 documents with advanced features.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Handles A4 and A3 documents</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Advanced scanning &amp; finishing</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Suitable for 10+ users</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-green-600 mr-3 mt-0.5"></i>
                  <span className="text-gray-700 text-sm">Professional presentations &amp; marketing</span>
                </li>
              </ul>
              <div className="text-center">
                <span className="text-lg font-semibold text-purple-600">Contact for pricing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Size Solutions - Mobile Cards */}
      {businessSolutions.map((solution, index) => (
        <section key={index} className={`py-16 px-4 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-6xl mx-auto">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{solution.title}</h2>
                <p className="text-lg text-gray-600 mb-6">{solution.subtitle}</p>
                <p className="text-gray-700 mb-8 text-sm">{solution.description}</p>
                
                <div className="grid grid-cols-1 gap-6 mb-8">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {solution.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-xs text-gray-600">
                          <i className="ri-check-line text-blue-600 mr-2"></i>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-2xl p-6 mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Recommended Models</h4>
                  <div className="space-y-3" data-product-shop>
                    {solution.recommendedModels.map((model, modelIndex) => (
                      <div key={modelIndex} className="flex justify-between items-center">
                        <div>
                          <span className="font-semibold text-gray-900 text-sm">{model.name}</span>
                          <span className="text-gray-600 ml-2 text-xs">({model.type})</span>
                          <div className="text-xs text-gray-500">{model.speed}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-blue-600 text-sm">Contact for pricing</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors text-center cursor-pointer whitespace-nowrap"
                  >
                    Get Custom Quote
                  </Link>
                  <Link
                    to="/sales"
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-colors text-center cursor-pointer whitespace-nowrap"
                  >
                    View All Models
                  </Link>
                </div>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover object-top rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Industry-Specific Solutions - Mobile Grid */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">Industry Solutions</h2>
            <p className="text-lg sm:text-xl text-blue-200">Tailored recommendations for key business sectors</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industrySpecific.map((industry, index) => (
              <div key={index} className="bg-blue-800 rounded-2xl p-6 hover:bg-blue-700 transition-colors">
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className={`${industry.icon} text-2xl text-blue-200`}></i>
                </div>
                <h3 className="text-lg font-bold mb-4 text-center">{industry.industry}</h3>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-blue-200 mb-3 text-sm">Key Needs:</h4>
                  <ul className="space-y-2">
                    {industry.needs.map((need, needIndex) => (
                      <li key={needIndex} className="flex items-start text-xs">
                        <i className="ri-arrow-right-s-line text-blue-300 mr-2 mt-0.5"></i>
                        {need}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="bg-blue-900 rounded-xl p-4">
                  <h4 className="font-semibold text-blue-200 mb-2 text-sm">Our Solution:</h4>
                  <p className="text-xs text-blue-100">{industry.solution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA - Mobile Optimized */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500 to-orange-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Not Sure Which Solution is Right?
          </h2>
          <p className="text-lg sm:text-xl text-orange-100 mb-8">
            Our experts will assess your needs and recommend the perfect solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link
              to="/contact"
              className="bg-white text-orange-500 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-orange-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Free Consultation
            </Link>
            <a
              href="tel:02071234567"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-orange-500 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              07743730963
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SolutionsPage;
