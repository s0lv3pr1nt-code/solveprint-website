
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';

const SalesPage = () => {
  // SEO Meta Tags
  useEffect(() => {
    document.title = 'Photocopier Sales London - Konica Minolta Equipment | SolvePrint';
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Buy new Konica Minolta photocopiers and printers in London. Professional sales team, competitive prices, full installation service. Call for quote today.');
    }
    
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'photocopier sales london, konica minolta sales, printer sales, office equipment purchase');
    }

    // Add JSON-LD structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Product",
      "name": "Konica Minolta Photocopiers and Printers",
      "description": "Professional photocopiers and multifunction printers for London businesses",
      "url": `${import.meta.env.VITE_SITE_URL || 'https://solveprint.co.uk'}/sales`,
      "brand": {
        "@type": "Brand",
        "name": "Konica Minolta"
      },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "GBP",
        "availability": "https://schema.org/InStock",
        "seller": {
          "@type": "Organization",
          "name": "SolvePrint"
        }
      },
      "category": "Office Equipment"
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const productCategories = [
    {
      title: 'A3 Colour Multifunction',
      description: 'Professional colour printing, copying, scanning and fax',
      products: [
        {
          name: 'bizhub C227',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C227%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20control%20panel%20and%20paper%20trays%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c227-official&orientation=landscape',
          speed: '22 ppm',
          features: ['Touch Screen', 'Mobile Printing', 'Scan to Email']
        },
        {
          name: 'bizhub C251i',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C251i%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20large%20touchscreen%20panel%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c251i-official&orientation=landscape',
          speed: '25 ppm',
          features: ['10" Touch Panel', 'Cloud Connect', 'Advanced Security']
        },
        {
          name: 'bizhub C458',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C458%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20advanced%20control%20panel%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c458-official&orientation=landscape',
          speed: '45 ppm',
          features: ['High Volume', 'Finishing Options', 'Workflow Integration']
        },
        {
          name: 'bizhub C659',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C659%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20large%20display%20panel%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c659-official&orientation=landscape',
          speed: '65 ppm',
          features: ['Production Quality', 'Advanced Finishing', 'Enterprise Security']
        },
        {
          name: 'bizhub C308',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C308%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20compact%20design%20and%20control%20interface%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c308-official&orientation=landscape',
          speed: '30 ppm',
          features: ['Compact Design', 'Energy Efficient', 'User-Friendly Interface']
        },
        {
          name: 'bizhub C368',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C368%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20touchscreen%20interface%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c368-official&orientation=landscape',
          speed: '36 ppm',
          features: ['Mid-Range Performance', 'Flexible Paper Handling', 'Mobile Connectivity']
        },
        {
          name: 'bizhub C558',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C558%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20advanced%20display%20and%20paper%20handling%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c558-official&orientation=landscape',
          speed: '55 ppm',
          features: ['High Performance', 'Advanced Scanning', 'Professional Finishing']
        },
        {
          name: 'bizhub C754e',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C754e%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20large%20control%20panel%20and%20high%20capacity%20trays%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c754e-official&orientation=landscape',
          speed: '75 ppm',
          features: ['Production Speed', 'Large Capacity', 'Advanced Workflow']
        },
        {
          name: 'bizhub C287',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C287%20official%20product%20photo%2C%20white%20and%20black%20A3%20colour%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20touchscreen%20interface%20and%20paper%20trays%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c287-official&orientation=landscape',
          speed: '28 ppm',
          features: ['Versatile Performance', 'Cost Effective', 'Reliable Operation']
        }
      ]
    },
    {
      title: 'A3 Multifunction Printers Copiers',
      description: 'High-speed black and white printing with exceptional quality',
      products: [
        {
          name: 'bizhub 308e',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20308e%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20control%20panel%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=308e-official&orientation=landscape',
          speed: '30 ppm',
          features: ['Compact Design', 'Energy Efficient', 'Easy Operation']
        },
        {
          name: 'bizhub 458e',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20458e%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20touchscreen%20and%20paper%20handling%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=458e-official&orientation=landscape',
          speed: '45 ppm',
          features: ['High Speed', 'Large Capacity', 'Advanced Scanning']
        },
        {
          name: 'bizhub 558e',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20558e%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20large%20display%20panel%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=558e-official&orientation=landscape',
          speed: '55 ppm',
          features: ['Enterprise Grade', 'Finishing Options', 'Workflow Solutions']
        },
        {
          name: 'bizhub 368e',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20368e%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20control%20interface%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=368e-official&orientation=landscape',
          speed: '36 ppm',
          features: ['Mid-Range Performance', 'Reliable Operation', 'Cost Effective']
        },
        {
          name: 'bizhub 658e',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20658e%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20advanced%20panel%20and%20high%20capacity%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=658e-official&orientation=landscape',
          speed: '65 ppm',
          features: ['High Volume', 'Production Quality', 'Advanced Features']
        },
        {
          name: 'bizhub 758',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20758%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20large%20touchscreen%20and%20paper%20capacity%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=758-official&orientation=landscape',
          speed: '75 ppm',
          features: ['Production Speed', 'Large Paper Capacity', 'Professional Finishing']
        },
        {
          name: 'bizhub 287',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20287%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20user%20interface%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=287-official&orientation=landscape',
          speed: '28 ppm',
          features: ['Versatile Performance', 'User Friendly', 'Efficient Operation']
        },
        {
          name: 'bizhub 227',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20227%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20simple%20controls%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=227-official&orientation=landscape',
          speed: '22 ppm',
          features: ['Compact Size', 'Easy Setup', 'Reliable Performance']
        },
        {
          name: 'bizhub 808',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20808%20official%20product%20photo%2C%20white%20and%20black%20A3%20monochrome%20multifunction%20printer%20copier%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20advanced%20display%20and%20enterprise%20features%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=808-official&orientation=landscape',
          speed: '80 ppm',
          features: ['Enterprise Level', 'Maximum Productivity', 'Advanced Security']
        }
      ]
    },
    {
      title: 'A4 Desktop Solutions',
      description: 'Compact desktop printers perfect for small offices',
      products: [
        {
          name: 'bizhub C3110',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C3110%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20colour%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20compact%20design%20and%20control%20panel%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c3110-official&orientation=landscape',
          speed: '31 ppm',
          features: ['Desktop Size', 'Colour Printing', 'Network Ready']
        },
        {
          name: 'bizhub 4050',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%204050%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20monochrome%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20compact%20design%20and%20simple%20interface%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=4050-official&orientation=landscape',
          speed: '40 ppm',
          features: ['High Speed', 'Duplex Printing', 'Mobile Support']
        },
        {
          name: 'bizhub C3350',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C3350%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20colour%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20touch%20panel%20and%20compact%20design%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c3350-official&orientation=landscape',
          speed: '35 ppm',
          features: ['Advanced Features', 'Touch Panel', 'Wireless Connectivity']
        },
        {
          name: 'bizhub 4750',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%204750%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20monochrome%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20control%20interface%20and%20paper%20capacity%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=4750-official&orientation=landscape',
          speed: '47 ppm',
          features: ['High Performance', 'Large Paper Capacity', 'Energy Efficient']
        },
        {
          name: 'bizhub C4050i',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C4050i%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20colour%20multifunction%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20touchscreen%20and%20intelligent%20features%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c4050i-official&orientation=landscape',
          speed: '40 ppm',
          features: ['Intelligent Features', 'Multifunction Capability', 'Cloud Integration']
        },
        {
          name: 'bizhub 3320',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%203320%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20monochrome%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20basic%20controls%20and%20compact%20design%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=3320-official&orientation=landscape',
          speed: '33 ppm',
          features: ['Entry Level', 'Cost Effective', 'Simple Operation']
        },
        {
          name: 'bizhub C3851',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%20C3851%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20colour%20multifunction%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20large%20touchscreen%20and%20premium%20features%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=c3851-official&orientation=landscape',
          speed: '38 ppm',
          features: ['Premium Features', 'Large Touch Screen', 'Advanced Security']
        },
        {
          name: 'bizhub 4020',
          image: 'https://readdy.ai/api/search-image?query=Konica%20Minolta%20bizhub%204020%20official%20product%20photo%2C%20white%20and%20black%20A4%20desktop%20monochrome%20printer%2C%20professional%20studio%20lighting%2C%20clean%20white%20background%2C%20front%20angle%20view%20showing%20user-friendly%20interface%20and%20reliable%20design%2C%20official%20Konica%20Minolta%20branding%20visible&width=300&height=250&seq=4020-official&orientation=landscape',
          speed: '40 ppm',
          features: ['Reliable Performance', 'Compact Design', 'Easy Maintenance']
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section - Mobile First */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Konica Minolta Equipment Sales
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Professional multifunction printers and copiers for modern businesses
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Quote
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

      {/* Trust Indicators - Mobile Optimized */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-shield-check-line text-xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">Official Partner</h3>
              <p className="text-gray-600 text-xs">Certified specialists</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-truck-line text-xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">Free Setup</h3>
              <p className="text-gray-600 text-xs">Installation included</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-award-line text-xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">5-Year Warranty</h3>
              <p className="text-gray-600 text-xs">Full coverage</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-3">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-customer-service-2-line text-xl text-blue-600"></i>
                </div>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">Local Support</h3>
              <p className="text-gray-600 text-xs">London team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories - Mobile Cards */}
      {productCategories.map((category, categoryIndex) => (
        <section key={categoryIndex} className={`py-16 px-4 ${categoryIndex % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{category.title}</h2>
              <p className="text-lg text-gray-600">{category.description}</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-product-shop>
              {category.products.map((product, productIndex) => (
                <div key={productIndex} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center mb-4">
                      <div className="w-4 h-4 flex items-center justify-center mr-2">
                        <i className="ri-speed-line text-blue-600"></i>
                      </div>
                      <span className="text-gray-600 font-medium text-sm">{product.speed}</span>
                    </div>
                    <ul className="space-y-2 mb-6">
                      {product.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-xs text-gray-600">
                          <div className="w-4 h-4 flex items-center justify-center mr-2">
                            <i className="ri-check-line text-blue-600"></i>
                          </div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-medium transition-colors cursor-pointer whitespace-nowrap text-center block"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Contact CTA - Mobile Optimized */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Find Your Perfect Solution
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-8">
            Speak to our experts for personalized recommendations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link
              to="/contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap text-center"
            >
              Get Quote
            </Link>
            <a
              href="tel:07743730963"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all cursor-pointer whitespace-nowrap text-center"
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

export default SalesPage;
