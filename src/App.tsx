/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import logo from './assets/logo.jpeg';
import img2 from './assets/WhatsApp Image 2.jpeg';
import img4 from './assets/WhatsApp Image 4.jpeg';
import img6 from './assets/WhatsApp Image6.jpeg';
import img7 from './assets/WhatsApp Image 7.jpeg';
import img20 from './assets/WhatsApp Image 20.jpeg';
import img25 from './assets/WhatsApp Image 25.jpeg';

function Header({ lang, setLang }: { lang: 'en' | 'sw', setLang: (l: 'en' | 'sw') => void }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const nav = {
    en: { home: "Home", about: "About", service: "Service", contact: "Contact" },
    sw: { home: "Nyumbani", about: "Kuhusu", service: "Huduma", contact: "Mawasiliano" }
  };

  const t = nav[lang];

  return (
    <header className="header">
      <section className="flex">
        <Link to="/"><img src={logo} alt="MASHWISHWI TV Logo" width="80px" /></Link>
        <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={location.pathname === '/' ? 'active-nav' : ''}>{t.home}</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active-nav' : ''}>{t.about}</Link>
          <Link to="/service" className={location.pathname === '/service' ? 'active-nav' : ''}>{t.service}</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active-nav' : ''}>{t.contact}</Link>
        </nav>
        <div className="icons">
          <div 
            id="dark-toggle" 
            className={`bx ${isDarkMode ? 'bx-sun' : 'bx-moon'}`} 
            title="Toggle dark mode"
            onClick={() => setIsDarkMode(!isDarkMode)}
          ></div>
          <div className="translate-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button 
              onClick={() => setLang(lang === 'en' ? 'sw' : 'en')}
              style={{
                padding: '4px 10px',
                borderRadius: '15px',
                background: 'var(--main-color)',
                color: '#fff',
                border: 'none',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: '700'
              }}
            >{lang === 'en' ? 'SW' : 'EN'}</button>
            <div id="google_translate_element" style={{ display: 'none' }}></div>
          </div>
          <div 
            id="menu-btn" 
            className={`bx ${isMenuOpen ? 'bx-x' : 'bx-list-plus'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          ></div>
        </div>
      </section>
    </header>
  );
}

function Footer({ lang }: { lang: 'en' | 'sw' }) {
  const content = {
    en: {
      desc: "MASHWISHWI TV is a broadcasting and security systems company providing live TV services and professional security installations for homes, businesses and industries.",
      contactBtn: "Contact Us",
      quickLinks: "Quick Links",
      home: "Home",
      about: "About Us",
      services: "Services",
      contact: "Contact",
      ourServices: "Our Services",
      broadcasting: "Live Broadcasting",
      cctv: "CCTV Installation",
      fence: "Electric Fencing",
      fire: "Fire Detection Systems",
      pa: "PA Systems",
      contactUs: "Contact Us",
      address: "JKT, Temeke, Dar es Salaam, Tanzania",
      rights: "Copyright © 2025 by MASHWISHWI TV. All Rights Reserved",
      getInTouch: "Get In Touch"
    },
    sw: {
      desc: "MASHWISHWI TV ni kampuni ya utangazaji na mifumo ya usalama inayotoa huduma za TV mubashara na ufungaji wa usalama wa kitaalamu kwa nyumba, biashara na viwanda.",
      contactBtn: "Wasiliana Nasi",
      quickLinks: "Viungo vya Haraka",
      home: "Nyumbani",
      about: "Kuhusu Sisi",
      services: "Huduma",
      contact: "Mawasiliano",
      ourServices: "Huduma Zetu",
      broadcasting: "Utangazaji Mubashara",
      cctv: "Ufungaji wa CCTV",
      fence: "Ufungaji wa Uzio wa Umeme",
      fire: "Mifumo ya Kugundua Moto",
      pa: "Mifumo ya PA",
      contactUs: "Wasiliana Nasi",
      address: "JKT, Temeke, Dar es Salaam, Tanzania",
      rights: "Hakimiliki © 2025 na MASHWISHWI TV. Haki Zote Zimehifadhiwa",
      getInTouch: "Wasiliana Nasi"
    }
  };

  const t = content[lang];

  return (
    <footer className="fade-in">
      <div className="content">
        <div className="box">
          <img src={logo} alt="MASHWISHWI TV Logo" style={{ width: '120px', marginBottom: '1rem' }} />
          <p>{t.desc}</p>
          <Link to="/contact" className="btn" style={{ marginTop: '1rem', display: 'inline-block' }}>{t.contactBtn}</Link>
        </div>
        <div className="box">
          <h3>{t.quickLinks}</h3>
          <Link to="/"><i className="bx bx-chevron-right"></i>{t.home}</Link>
          <Link to="/about"><i className="bx bx-chevron-right"></i>{t.about}</Link>
          <Link to="/service"><i className="bx bx-chevron-right"></i>{t.services}</Link>
          <Link to="/contact"><i className="bx bx-chevron-right"></i>{t.contact}</Link>
        </div>
        <div className="box">
          <h3>{t.ourServices}</h3>
          <Link to="/service"><i className="bx bx-chevron-right"></i>{t.broadcasting}</Link>
          <Link to="/service"><i className="bx bx-chevron-right"></i>{t.cctv}</Link>
          <Link to="/service"><i className="bx bx-chevron-right"></i>{t.fence}</Link>
          <Link to="/service"><i className="bx bx-chevron-right"></i>{t.fire}</Link>
          <Link to="/service"><i className="bx bx-chevron-right"></i>{t.pa}</Link>
        </div>
        <div className="box">
          <h3>{t.contactUs}</h3>
          <p><i className="bx bxs-phone"></i>+255 684 181 577</p>
          <p><i className="bx bxs-envelope"></i>mashwishwitv1@gmail.com</p>
          <p><i className="bx bxs-location-plus"></i>{t.address}</p>
          <div className="icons">
            <a href="https://wa.me/255684181577" target="_blank" rel="noopener"><i className='bx bxl-whatsapp'></i></a>
            <a href="https://www.youtube.com/@Mashwishwi" target="_blank" rel="noopener"><i className='bx bxl-youtube'></i></a>
          </div>
        </div>
      </div>
      <div className="bottom">
        <p>{t.rights}</p>
        <Link to="/contact">{t.getInTouch}</Link>
      </div>
    </footer>
  );
}

function HomePage({ lang }: { lang: 'en' | 'sw' }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentCarousel, setCurrentCarousel] = useState(0);
  const [counts, setCounts] = useState({ installations: 0, experience: 0, clients: 0, cities: 0 });

  const content = {
    en: {
      bannerTitle: "MASHWISHWI TV",
      bannerDesc: "Your premier destination for live broadcasting, breaking news, sports and professional security system installations across Tanzania.",
      bannerBtn1: "Our services",
      bannerBtn2: "Contact Us",
      slides: [
        { img: img2, title: 'MASHWISHWI TV', p: 'Live Broadcasting & Advanced Security Systems', btn: 'Explore Services', link: '/service' },
        { img: img4, title: 'Watch Live News & Sports', p: 'Stay updated with the latest news, sports and TV programs', btn: 'Explore Services', link: '/service' },
        { img: img6, title: 'Advanced Security Solutions', p: 'CCTV, Electric Fence, Fire Systems and Industrial Security', btn: 'Explore Services', link: '/service' },
        { img: img7, title: 'Serving Tanzania & Beyond', p: 'Professional installations and reliable media services', btn: 'Get in Touch', link: '/contact' },
      ],
      carousels: [
        { img: 'https://picsum.photos/seed/live/1200/500', title: 'Live Broadcasting', p: 'Experience live news, sports and entertainment 24/7 on MASHWISHWI TV.' },
        { img: 'https://picsum.photos/seed/cctv-surv/1200/500', title: 'CCTV & Security', p: 'Professional CCTV installation and surveillance systems for your property.' },
        { img: 'https://picsum.photos/seed/fence-sec/1200/500', title: 'Electric Fencing', p: 'Secure your perimeter with our expert electric fence installation services.' },
      ],
      aboutSpan: "About Us",
      aboutTitle: "MASHWISHWI TV Broadcasting & Security System",
      aboutDesc1: "MASHWISHWI TV is a modern broadcasting and technology company providing live television services and professional security system installations for homes, businesses and industries across Tanzania.",
      aboutDesc2: "We specialize in media broadcasting, CCTV surveillance, electric fencing, fire detection systems, and industrial protection solutions — based in JKT, Temeke, Dar es Salaam.",
      aboutBtn1: "Know More",
      aboutBtn2: "Get in Touch",
      stat1: "Security Installations",
      stat2: "Years of Experience",
      stat3: "Happy Clients",
      stat4: "Cities Covered",
      offerSpan: "What We Offer",
      offerTitle: "Our Core Services",
      service1Title: "Broadcasting Services",
      service1Desc: "Live TV streaming, breaking news coverage, sports broadcasts and entertainment programming delivered to your screen.",
      service2Title: "Security Systems",
      service2Desc: "CCTV installation, electric fencing, fire detection systems, bollards and public address systems for homes and businesses.",
      viewServices: "View Services",
      exploreTitle: "Explore Our Services",
      exploreDesc: "From live TV to professional security installations — we have you covered.",
      exploreBtn: "See All Services",
      watchNow: "Watch Now",
      categorySpan: "Browse By Category",
      categoryTitle: "Our Service Categories",
      categories: [
        { icon: 'bx-tv', title: 'Live TV', sub: 'Streaming & Broadcasting' },
        { icon: 'bx-camera', title: 'CCTV', sub: 'Surveillance Systems' },
        { icon: 'bx-shield', title: 'Electric Fence', sub: 'Perimeter Security' },
        { icon: 'bx-alarm-exclamation', title: 'Fire Systems', sub: 'Detection & Alarms' },
        { icon: 'bx-volume-full', title: 'PA Systems', sub: 'Public Address' },
      ],
      offerTitle2: "Professional Security Installations for Your Home & Business",
      offerDesc2: "Get expert security installations including CCTV cameras, electric fencing, fire detection systems, bollards and public address systems. Protect what matters most.",
      offerBtn2: "Book a Free Consultation",
      newsletterTitle: "Subscribe to Our Newsletter",
      newsletterDesc: "Get all the latest information on Events, Broadcasts and Special Offers. Stay connected and be the first to know about our latest news.",
      newsletterPlaceholder: "Enter your email address...",
      newsletterBtn: "Subscribe",
      newsletterAlert: "Thank you for subscribing!"
    },
    sw: {
      bannerTitle: "MASHWISHWI TV",
      bannerDesc: "Mahali pako pa kwanza kwa utangazaji mubashara, habari za hivi punde, michezo na ufungaji wa mifumo ya usalama ya kitaalamu kote Tanzania.",
      bannerBtn1: "Huduma zetu",
      bannerBtn2: "Wasiliana Nasi",
      slides: [
        { img: img2, title: 'MASHWISHWI TV', p: 'Utangazaji Mubashara na Mifumo ya Usalama ya Juu', btn: 'Gundua Huduma', link: '/service' },
        { img: img4, title: 'Tazama Habari na Michezo Mubashara', p: 'Pata habari za hivi punde, michezo na vipindi vya TV', btn: 'Gundua Huduma', link: '/service' },
        { img: img6, title: 'Suluhisho za Usalama za Juu', p: 'CCTV, Uzio wa Umeme, Mifumo ya Moto na Usalama wa Viwandani', btn: 'Gundua Huduma', link: '/service' },
        { img: img7, title: 'Tunahudumia Tanzania na Zaidi', p: 'Ufungaji wa kitaalamu na huduma za kuaminika za vyombo vya habari', btn: 'Wasiliana Nasi', link: '/contact' },
      ],
      carousels: [
        { img: 'https://picsum.photos/seed/live/1200/500', title: 'Utangazaji Mubashara', p: 'Pata uzoefu wa habari, michezo na burudani mubashara 24/7 kwenye MASHWISHWI TV.' },
        { img: 'https://picsum.photos/seed/cctv-surv/1200/500', title: 'CCTV na Usalama', p: 'Ufungaji wa CCTV wa kitaalamu na mifumo ya ufuatiliaji kwa ajili ya mali yako.' },
        { img: 'https://picsum.photos/seed/fence-sec/1200/500', title: 'Ufungaji wa Uzio wa Umeme', p: 'Linda mpaka wako na huduma zetu za kitaalamu za ufungaji wa uzio wa umeme.' },
      ],
      aboutSpan: "Kuhusu Sisi",
      aboutTitle: "MASHWISHWI TV Utangazaji na Mifumo ya Usalama",
      aboutDesc1: "MASHWISHWI TV ni kampuni ya kisasa ya utangazaji na teknolojia inayotoa huduma za televisheni mubashara na ufungaji wa mifumo ya usalama ya kitaalamu kwa nyumba, biashara na viwanda kote Tanzania.",
      aboutDesc2: "Tunajikita katika utangazaji wa vyombo vya habari, ufuatiliaji wa CCTV, uzio wa umeme, mifumo ya kugundua moto, na suluhisho za ulinzi wa viwandani — tukiwa JKT, Temeke, Dar es Salaam.",
      aboutBtn1: "Jifunze Zaidi",
      aboutBtn2: "Wasiliana Nasi",
      stat1: "Ufungaji wa Usalama",
      stat2: "Miaka ya Uzoefu",
      stat3: "Wateja Wenye Furaha",
      stat4: "Miji Inayohudumiwa",
      offerSpan: "Tunachotoa",
      offerTitle: "Huduma Zetu za Msingi",
      service1Title: "Huduma za Utangazaji",
      service1Desc: "Utiririshaji wa TV mubashara, habari za hivi punde, matangazo ya michezo na vipindi vya burudani vinavyofika kwenye skrini yako.",
      service2Title: "Mifumo ya Usalama",
      service2Desc: "Ufungaji wa CCTV, uzio wa umeme, mifumo ya kugundua moto, vizuizi vya magari na mifumo ya matangazo ya umma kwa nyumba na biashara.",
      viewServices: "Angalia Huduma",
      exploreTitle: "Gundua Huduma Zetu",
      exploreDesc: "Kuanzia TV mubashara hadi ufungaji wa usalama wa kitaalamu — tumekuhudumia.",
      exploreBtn: "Angalia Huduma Zote",
      watchNow: "Tazama Sasa",
      categorySpan: "Tafuta kwa Jamii",
      categoryTitle: "Jamii za Huduma Zetu",
      categories: [
        { icon: 'bx-tv', title: 'TV Mubashara', sub: 'Utiririshaji na Utangazaji' },
        { icon: 'bx-camera', title: 'CCTV', sub: 'Mifumo ya Ufuatiliaji' },
        { icon: 'bx-shield', title: 'Uzio wa Umeme', sub: 'Usalama wa Mpaka' },
        { icon: 'bx-alarm-exclamation', title: 'Mifumo ya Moto', sub: 'Ugunduzi na Kengele' },
        { icon: 'bx-volume-full', title: 'Mifumo ya PA', sub: 'Matangazo ya Umma' },
      ],
      offerTitle2: "Ufungaji wa Usalama wa Kitaalamu kwa Nyumba na Biashara Yako",
      offerDesc2: "Pata ufungaji wa usalama wa kitaalamu ikiwa ni pamoja na kamera za CCTV, uzio wa umeme, mifumo ya kugundua moto, vizuizi vya magari na mifumo ya matangazo ya umma. Linda kile kilicho muhimu zaidi.",
      offerBtn2: "Weka Miadi ya Ushauri wa Bure",
      newsletterTitle: "Jiunge na Jarida Letu",
      newsletterDesc: "Pata taarifa zote za hivi punde kuhusu Matukio, Matangazo na Ofa Maalum. Endelea kuunganishwa na uwe wa kwanza kujua kuhusu habari zetu za hivi punde.",
      newsletterPlaceholder: "Weka barua pepe yako...",
      newsletterBtn: "Jiunge",
      newsletterAlert: "Asante kwa kujiunga!"
    }
  };

  const t = content[lang];

  const slides = t.slides;
  const carousels = t.carousels;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setCurrentCarousel((prev) => (prev + 1) % carousels.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, carousels.length]);

  useEffect(() => {
    const targets = { installations: 500, experience: 10, clients: 1200, cities: 8 };
    const interval = setInterval(() => {
      setCounts(prev => ({
        installations: Math.min(prev.installations + 10, targets.installations),
        experience: Math.min(prev.experience + 1, targets.experience),
        clients: Math.min(prev.clients + 20, targets.clients),
        cities: Math.min(prev.cities + 1, targets.cities),
      }));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      {/* Banner */}
      <div className="banner fade-in">
        <div className="detail">
          <h1>{t.bannerTitle}</h1>
          <p>{t.bannerDesc}</p>
          <span>
            <Link to="/service">{t.bannerBtn1}</Link>
            <i className="bx bx-right-arrow-alt"></i>
            <Link to="/contact">{t.bannerBtn2}</Link>
          </span>
        </div>
      </div>

      {/* Home Slider */}
      <div className="slider-container">
        <div className="container">
          {slides.map((slide, index) => (
            <div key={index} className={`slider-item ${currentSlide === index ? 'active' : ''}`}>
              <img src={slide.img} alt={slide.title} />
              <h1>{slide.title}</h1>
              <p>{slide.p}</p>
              <Link to={slide.link} className="btn">{slide.btn}</Link>
            </div>
          ))}
        </div>
        <div className="left-arrow" onClick={() => setCurrentSlide((currentSlide - 1 + slides.length) % slides.length)}><i className="bx bx-left-arrow-alt"></i></div>
        <div className="right-arrow" onClick={() => setCurrentSlide((currentSlide + 1) % slides.length)}><i className="bx bx-right-arrow-alt"></i></div>
      </div>

      {/* About Section */}
      <div className="about-us fade-in">
        <div className="box-container">
          <div className="img-box">
            <img src={img20} className="img" alt="MASHWISHWI TV Office" />
            <img src={img25} className="img1" alt="Security Installation" />
            <div className="play"><i className="bx bx-play"></i></div>
          </div>
          <div className="box">
            <div className="heading">
              <span>{t.aboutSpan}</span>
              <h1>{t.aboutTitle}</h1>
              <img src={logo} alt="MASHWISHWI TV Logo" />
              <p>{t.aboutDesc1}</p>
              <p>{t.aboutDesc2}</p>
              <Link to="/about" className="btn">{t.aboutBtn1}</Link>
              <Link to="/contact" className="btn" style={{ marginLeft: '1rem' }}>{t.aboutBtn2}</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Counter */}
      <div className="stats-section fade-in">
        <div className="stat-card">
          <i className="bx bx-shield-quarter"></i>
          <span className="stat-number">{counts.installations}+</span>
          <span className="stat-label">{t.stat1}</span>
        </div>
        <div className="stat-card">
          <i className="bx bx-calendar-check"></i>
          <span className="stat-number">{counts.experience}+</span>
          <span className="stat-label">{t.stat2}</span>
        </div>
        <div className="stat-card">
          <i className="bx bx-smile"></i>
          <span className="stat-number">{counts.clients}+</span>
          <span className="stat-label">{t.stat3}</span>
        </div>
        <div className="stat-card">
          <i className="bx bx-map"></i>
          <span className="stat-number">{counts.cities}+</span>
          <span className="stat-label">{t.stat4}</span>
        </div>
      </div>

      {/* Services Section */}
      <section className="features5 fade-in" id="services-home" style={{ padding: '8% 8%' }}>
        <div className="container">
          <div className="heading" style={{ marginBottom: '2rem' }}>
            <span>{t.offerSpan}</span>
            <h1>{t.offerTitle}</h1>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
            <div className="card" style={{ maxWidth: '380px', flex: '1 1 320px' }}>
              <div className="card-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', background: '#f8f8ff', borderRadius: '1rem', boxShadow: '0 4px 16px rgba(74,16,233,0.08)' }}>
                <div style={{ fontSize: '3.5rem', color: 'var(--main-color)' }}><i className="bx bx-broadcast"></i></div>
                <div>
                  <h5 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '.5rem' }}>{t.service1Title}</h5>
                  <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6' }}>{t.service1Desc}</p>
                  <Link to="/service" className="btn" style={{ marginTop: '1rem', display: 'inline-block' }}>{t.viewServices}</Link>
                </div>
              </div>
            </div>
            <div className="card" style={{ maxWidth: '380px', flex: '1 1 320px' }}>
              <div className="card-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem', background: '#f8f8ff', borderRadius: '1rem', boxShadow: '0 4px 16px rgba(74,16,233,0.08)' }}>
                <div style={{ fontSize: '3.5rem', color: 'var(--main-color)' }}><i className="bx bx-shield-quarter"></i></div>
                <div>
                  <h5 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '.5rem' }}>{t.service2Title}</h5>
                  <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6' }}>{t.service2Desc}</p>
                  <Link to="/service" className="btn" style={{ marginTop: '1rem', display: 'inline-block' }}>{t.viewServices}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="explore-services" className="fade-in" style={{ padding: '3% 6%', textAlign: 'center' }}>
        <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '.5rem' }}>{t.exploreTitle}</h3>
        <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '1.5rem' }}>{t.exploreDesc}</p>
        <Link to="/service" className="btn" style={{ fontSize: '1rem' }}>{t.exploreBtn}</Link>
      </section>

      {/* Movie Carousel */}
      <div className="fade-in" style={{ display: 'flex', justifyContent: 'center', padding: '2% 4%' }}>
        <div className="carousel-container">
          {carousels.map((item, index) => (
            <div key={index} className={`carousel-slide ${currentCarousel === index ? 'active' : ''}`}>
              <img src={item.img} alt={item.title} />
              <div className="movie-details">
                <h1>{item.title}</h1>
                <p>{item.p}</p>
                <button className="btn-watch" onClick={() => window.location.href='/service'}>{t.watchNow}</button>
              </div>
            </div>
          ))}
          <button className="carousel-btn prev-btn" onClick={() => setCurrentCarousel((currentCarousel - 1 + carousels.length) % carousels.length)}>&#10094;</button>
          <button className="carousel-btn next-btn" onClick={() => setCurrentCarousel((currentCarousel + 1) % carousels.length)}>&#10095;</button>
          <div className="carousel-dots">
            {carousels.map((_, index) => (
              <span key={index} className={`dot ${currentCarousel === index ? 'active-dot' : ''}`} onClick={() => setCurrentCarousel(index)}></span>
            ))}
          </div>
        </div>
      </div>

      {/* Service Categories */}
      <section className="categories fade-in">
        <div className="heading">
          <span>{t.categorySpan}</span>
          <h1>{t.categoryTitle}</h1>
        </div>
        <div className="box-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '2rem', justifyContent: 'center' }}>
          {t.categories.map((cat, i) => (
            <div key={i} className="box" style={{ minWidth: '200px', textAlign: 'center', padding: '2rem', background: '#f0f0ff', borderRadius: '1rem', cursor: 'pointer' }} onClick={() => window.location.href='/service'}>
              <i className={`bx ${cat.icon}`} style={{ fontSize: '3rem', color: 'var(--main-color)' }}></i>
              <h3 style={{ marginTop: '.5rem' }}>{cat.title}</h3>
              <span style={{ fontSize: '13px', color: '#777' }}>{cat.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Offer / CTA Section */}
      <div className="offer-1 fade-in">
        <div className="detail">
          <h1>{t.offerTitle2}</h1>
          <p>{t.offerDesc2}</p>
          <div className="container">
            <div className="countdown" style={{ color: '#fff' }}>
              <ul>
                <li><span>12</span> days</li>
                <li><span>08</span> hours</li>
                <li><span>45</span> minutes</li>
                <li><span>30</span> seconds</li>
              </ul>
            </div>
          </div>
          <Link to="/contact" className="btn">{t.offerBtn2}</Link>
        </div>
      </div>

      {/* Newsletter */}
      <div className="newsletter fade-in">
        <div className="box-detail">
          <h1 style={{ color: '#fff' }}>{t.newsletterTitle}</h1>
          <p>{t.newsletterDesc}</p>
          <div className="input-field">
            <input type="email" placeholder={t.newsletterPlaceholder} className="box" />
            <button className="btn" onClick={() => alert(t.newsletterAlert)}>{t.newsletterBtn}</button>
          </div>
          <div className="icons" style={{ marginTop: '1.5rem' }}>
            <a href="https://wa.me/255684181577" target="_blank" rel="noopener"><i className='bx bxl-whatsapp'></i></a>
            <a href="https://www.youtube.com/@Mashwishwi" target="_blank" rel="noopener"><i className='bx bxl-youtube'></i></a>
          </div>
        </div>
      </div>

      {/* Client / Partner Logos */}
      <div className="client fade-in">
        <div className="img-box"><img src="https://picsum.photos/seed/p1/100/60" alt="Partner 1" /></div>
        <div className="img-box"><img src="https://picsum.photos/seed/p2/100/60" alt="Partner 2" /></div>
        <div className="img-box"><img src="https://picsum.photos/seed/p3/100/60" alt="Partner 3" /></div>
        <div className="img-box"><img src="https://picsum.photos/seed/p4/100/60" alt="Partner 4" /></div>
        <div className="img-box"><img src="https://picsum.photos/seed/logo/100/60" alt="MASHWISHWI TV" /></div>
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'sw'>('en');

  return (
    <Router>
      <Header lang={lang} setLang={setLang} />
      <main>
        <Routes>
          <Route path="/" element={<HomePage lang={lang} />} />
          <Route path="/about" element={<AboutPage lang={lang} />} />
          <Route path="/service" element={<ServicePage lang={lang} />} />
          <Route path="/contact" element={<ContactPage lang={lang} />} />
        </Routes>
      </main>
      <Footer lang={lang} />
      <a href="https://wa.me/255684181577" className="whatsapp-float" target="_blank" rel="noopener" title="Chat on WhatsApp">
        <i className='bx bxl-whatsapp'></i>
      </a>
    </Router>
  );
}


