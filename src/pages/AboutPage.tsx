import { useState } from 'react';
import { Link } from 'react-router-dom';
import guidanceImg from '../assets/WhatsApp Image15.jpeg';

export default function AboutPage({ lang = 'en' }: { lang?: 'en' | 'sw' }) {
  const content = {
    en: {
      title: "🌟 About Mashwishwi TV",
      subtitle: "Empowering individuals through practical knowledge in farming, technology, and income-generating skills since 2011.",
      journeyTitle: "Our Journey & Reach",
      journeyText1: "Mashwishwi TV is a fast-growing YouTube channel based in Tanzania, dedicated to empowering individuals through practical knowledge.",
      journeyText2: "Since its launch on October 12, 2011, Mashwishwi TV has built a strong digital presence, reaching over 65,000+ subscribers and 550,000+ views, becoming a trusted learning hub for modern lifestyle improvement.",
      whatWeDoTitle: "🎯 What We Do",
      whatWeDoText: "At Mashwishwi TV, we focus on delivering real, practical, and easy-to-apply knowledge in:",
      whatWeDoList: [
        "🐄 Modern livestock farming (cattle, poultry, and more)",
        "⚙️ Simple technologies to improve everyday life",
        "🔨 Hands-on skills and craftsmanship",
        "💼 Smart ways to generate income"
      ],
      whatWeDoFooter: "Our content is designed to help you take action—not just learn.",
      missionTitle: "🚀 Our Mission",
      missionText: "We aim to equip our audience with the skills and knowledge needed to:",
      missionList: [
        "Start small and sustainable businesses",
        "Increase personal and household income",
        "Improve quality of life through innovation and skills"
      ],
      missionFooter: "Knowledge + Action = Success",
      experienceTitle: "📊 Our Experience",
      founded: "Founded",
      contentCreation: "Content Creation",
      practicalTraining: "Practical Training",
      subscribers: "Subscribers",
      views: "Views",
      expansionTitle: "📺 Live Content & Digital Expansion",
      liveNews: "Live Streaming News",
      liveNewsText: "Covering community updates, agricultural insights, and trending topics in real-time.",
      sports: "Sports Streaming",
      sportsText: "Engaging viewers with live sports discussions, events, and community sporting action.",
      interactive: "Interactive Sessions",
      interactiveText: "Allowing real-time learning and direct engagement with our audience for better knowledge transfer.",
      expansionFooter: "This makes Mashwishwi TV not just a channel—but a digital media platform.",
      guidanceTitle: "🛠️ Installation & Guidance Services",
      guidanceExp: "3+ Years of Hands-on Experience",
      guidanceText: "For the past 3 years, Mashwishwi TV has actively provided professional support and training to ensure our audience doesn’t just watch—but actually implements and succeeds.",
      guidanceList: [
        { icon: "📡", title: "Installation Support", desc: "Farming systems, tools, and setups." },
        { icon: "🧑‍🏫", title: "Step-by-Step Guidance", desc: "For beginners and entrepreneurs." },
        { icon: "🏗️", title: "Practical Demos", desc: "Real-world application training." },
        { icon: "🤝", title: "Direct Consultation", desc: "Support through WhatsApp." }
      ],
      connectTitle: "🌍 Connect With Us",
      youtube: "YouTube Channel",
      whatsapp: "WhatsApp Support",
      location: "Tanzania",
      joinTitle: "💡 Join Our Journey",
      joinText: "Subscribe to Mashwishwi TV and become part of a growing community focused on learning practical skills, building sustainable income, and transforming lives through knowledge.",
      joinFooter: "🚀 Your success journey starts here!",
      ctaBtn: "Get Started Today",
      mapTitle: "Our Base in JKT, Temeke, Dar es Salaam"
    },
    sw: {
      title: "🌟 Kuhusu Mashwishwi TV",
      subtitle: "Kuwapa watu uwezo kupitia maarifa ya vitendo katika kilimo, teknolojia, na ujuzi wa kujipatia kipato tangu mwaka 2011.",
      journeyTitle: "Safari na Mafanikio Yetu",
      journeyText1: "Mashwishwi TV ni chaneli ya YouTube inayokua kwa kasi nchini Tanzania, iliyojitolea kuwawezesha watu kupitia maarifa ya vitendo.",
      journeyText2: "Tangu ilipoanzishwa Oktoba 12, 2011, Mashwishwi TV imejenga ushawishi mkubwa kidijitali, ikifikia zaidi ya wafuasi 65,000+ na kutazamwa mara 550,000+, na kuwa kitovu cha mafunzo kinachoaminika kwa ajili ya kuboresha maisha ya kisasa.",
      whatWeDoTitle: "🎯 Tunachofanya",
      whatWeDoText: "Katika Mashwishwi TV, tunajikita katika kutoa maarifa halisi, ya vitendo, na rahisi kutumia katika:",
      whatWeDoList: [
        "🐄 Ufugaji wa kisasa wa mifugo (ng'ombe, kuku, na zaidi)",
        "⚙️ Teknolojia rahisi za kuboresha maisha ya kila siku",
        "🔨 Ujuzi wa mikono na ufundi",
        "💼 Njia bora za kujipatia kipato"
      ],
      whatWeDoFooter: "Maudhui yetu yameundwa kukusaidia kuchukua hatua—si kujifunza tu.",
      missionTitle: "🚀 Dira Yetu",
      missionText: "Tunalenga kuwapa watazamaji wetu ujuzi na maarifa yanayohitajika ili:",
      missionList: [
        "Kuanzisha biashara ndogo na endelevu",
        "Kuongeza kipato cha mtu binafsi na kaya",
        "Kuboresha ubora wa maisha kupitia uvumbuzi na ujuzi"
      ],
      missionFooter: "Maarifa + Hatua = Mafanikio",
      experienceTitle: "📊 Uzoefu Wetu",
      founded: "Ilianzishwa",
      contentCreation: "Uandaaji wa Maudhui",
      practicalTraining: "Mafunzo ya Vitendo",
      subscribers: "Wafuasi",
      views: "Watazamaji",
      expansionTitle: "📺 Maudhui Mubashara na Upanuzi wa Kidijitali",
      liveNews: "Habari Mubashara",
      liveNewsText: "Kutoa taarifa za jamii, maarifa ya kilimo, na mada zinazovuma kwa wakati halisi.",
      sports: "Michezo Mubashara",
      sportsText: "Kushirikisha watazamaji na mijadala ya michezo, matukio, na michezo ya jamii.",
      interactive: "Vipindi vya Maingiliano",
      interactiveText: "Kuruhusu kujifunza kwa wakati halisi na kushirikiana moja kwa moja na watazamaji wetu.",
      expansionFooter: "Hii inaifanya Mashwishwi TV kuwa zaidi ya chaneli—ni jukwaa la vyombo vya habari vya kidijitali.",
      guidanceTitle: "🛠️ Huduma za Ufungaji na Mwongozo",
      guidanceExp: "Zaidi ya Miaka 3 ya Uzoefu wa Vitendo",
      guidanceText: "Kwa miaka 3 iliyopita, Mashwishwi TV imekuwa ikitoa msaada wa kitaalamu na mafunzo ili kuhakikisha watazamaji wetu hawatazami tu—bali wanatekeleza na kufanikiwa.",
      guidanceList: [
        { icon: "📡", title: "Msaada wa Ufungaji", desc: "Mifumo ya kilimo, zana, na mipangilio." },
        { icon: "🧑‍🏫", title: "Mwongozo wa Hatua kwa Hatua", desc: "Kwa wanaoanza na wajasiriamali." },
        { icon: "🏗️", title: "Mifano ya Vitendo", desc: "Mafunzo ya matumizi ya ulimwengu halisi." },
        { icon: "🤝", title: "Ushauri wa Moja kwa Moja", desc: "Msaada kupitia WhatsApp." }
      ],
      connectTitle: "🌍 Ungana Nasi",
      youtube: "Chaneli ya YouTube",
      whatsapp: "Msaada wa WhatsApp",
      location: "Tanzania",
      joinTitle: "💡 Jiunge na Safari Yetu",
      joinText: "Jiunge na Mashwishwi TV na uwe sehemu ya jamii inayokua inayolenga kujifunza ujuzi wa vitendo, kujenga kipato endelevu, na kubadilisha maisha kupitia maarifa.",
      joinFooter: "🚀 Safari yako ya mafanikio inaanzia hapa!",
      ctaBtn: "Anza Leo",
      mapTitle: "Kituo Chetu nchini JKT, Temeke, Dar es Salaam"
    }
  };
  const t = content[lang];

  return (
    <div className="about-page">
      {/* Hero */}
      <div className="about-hero fade-in" style={{ 
        marginTop: '0', 
        width: '100%', 
        minHeight: '55vh', 
        background: 'linear-gradient(135deg,rgba(74,16,233,0.85),rgba(45,10,78,0.92)), url(https://picsum.photos/seed/about-hero/1920/1080) center/cover no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4%'
      }}>
        <div>
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '1rem' }}>{t.title}</h1>
          <p style={{ fontSize: '1.1rem', color: '#ddd', maxWidth: '750px', lineHeight: '1.7', margin: '0 auto' }}>
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* Main Info Section */}
      <div className="about-story fade-in" style={{ padding: '6% 8%', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>
        <div className="about-story-text" style={{ flex: '1.5', minWidth: '300px' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--main-color)', marginBottom: '1.5rem' }}>{t.journeyTitle}</h2>
          <p style={{ fontSize: '1.1rem', color: '#333', lineHeight: '1.8', marginBottom: '1.2rem', fontWeight: '500' }}>
            {t.journeyText1}
          </p>
          <p style={{ fontSize: '1rem', color: '#555', lineHeight: '1.8', marginBottom: '1.2rem' }}>
            {t.journeyText2}
          </p>

          <div style={{ background: '#f8f8ff', padding: '2rem', borderRadius: '1rem', marginTop: '2rem', borderLeft: '5px solid var(--main-color)' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--main-color)', marginBottom: '1rem' }}>{t.whatWeDoTitle}</h3>
            <p style={{ marginBottom: '1rem' }}>{t.whatWeDoText}</p>
            <ul style={{ listStyle: 'none', padding: '0' }}>
              {t.whatWeDoList.map((item, i) => (
                <li key={i} style={{ marginBottom: '.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {item}
                </li>
              ))}
            </ul>
            <p style={{ marginTop: '1rem', fontStyle: 'italic', fontWeight: '600' }}>{t.whatWeDoFooter}</p>
          </div>
        </div>

        <div className="about-sidebar" style={{ flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ background: 'var(--main-color)', color: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 8px 24px rgba(74,16,233,0.2)' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t.missionTitle}</h3>
            <p style={{ opacity: '.9', lineHeight: '1.7' }}>{t.missionText}</p>
            <ul style={{ marginTop: '1rem', paddingLeft: '1.2rem' }}>
              {t.missionList.map((item, i) => (
                <li key={i} style={{ marginBottom: '.5rem' }}>{item}</li>
              ))}
            </ul>
            <p style={{ marginTop: '1.5rem', fontWeight: '700', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1rem' }}>
              {t.missionFooter}
            </p>
          </div>

          <div style={{ background: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', border: '1px solid #eee' }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--main-color)', marginBottom: '1rem' }}>{t.experienceTitle}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>📅 {t.founded}:</span> <strong>2011</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>⏳ {t.contentCreation}:</span> <strong>14+ Years</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>🛠️ {t.practicalTraining}:</span> <strong>3+ Years</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>👥 {t.subscribers}:</span> <strong>65.6K+</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>👁️ {t.views}:</span> <strong>550K+</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Expansion Section */}
      <div className="expansion-section fade-in" style={{ background: '#f0f0ff', padding: '6% 8%' }}>
        <div className="heading" style={{ marginBottom: '3rem' }}>
          <span>Growing Beyond Video</span>
          <h1>{t.expansionTitle}</h1>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#ff0000' }}>🔴</span> {t.liveNews}
            </h4>
            <p style={{ color: '#666', lineHeight: '1.6' }}>{t.liveNewsText}</p>
          </div>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.4rem' }}>⚽</span> {t.sports}
            </h4>
            <p style={{ color: '#666', lineHeight: '1.6' }}>{t.sportsText}</p>
          </div>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.4rem' }}>🎥</span> {t.interactive}
            </h4>
            <p style={{ color: '#666', lineHeight: '1.6' }}>{t.interactiveText}</p>
          </div>
        </div>
        <p style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '1.1rem', fontWeight: '600', color: 'var(--main-color)' }}>
          {t.expansionFooter}
        </p>
      </div>

      {/* Services Section */}
      <div className="services-detail fade-in" style={{ padding: '6% 8%', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--main-color)', marginBottom: '1.5rem' }}>{t.guidanceTitle}</h2>
          <p style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>{t.guidanceExp}</p>
          <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '1.5rem' }}>
            {t.guidanceText}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {t.guidanceList.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: '10px' }}>
                <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                <div><strong>{item.title}</strong><p style={{ fontSize: '.85rem', color: '#777' }}>{item.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
        <img src={guidanceImg} alt="Guidance Services" style={{ width: '100%', maxWidth: '500px', borderRadius: '1rem', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }} />
      </div>

      {/* Connect & CTA */}
      <div className="cta-section fade-in" style={{ background: 'var(--main-color)', color: '#fff', padding: '6% 8%', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>{t.connectTitle}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', margin: '2rem 0' }}>
          <a href="https://www.youtube.com/@Mashwishwi" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}>
            <i className='bx bxl-youtube' style={{ fontSize: '2.5rem' }}></i> {t.youtube}
          </a>
          <a href="https://wa.me/255684181577" target="_blank" rel="noopener" style={{ color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}>
            <i className='bx bxl-whatsapp' style={{ fontSize: '2.5rem' }}></i> {t.whatsapp}
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}>
            <i className='bx bxs-map' style={{ fontSize: '2.5rem' }}></i> {t.location}
          </div>
        </div>
        
        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '3rem', borderRadius: '1.5rem', maxWidth: '800px', margin: '3rem auto 0' }}>
          <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>{t.joinTitle}</h3>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2rem' }}>
            {t.joinText}
          </p>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '2rem' }}>{t.joinFooter}</p>
          <Link to="/contact" className="btn" style={{ background: '#fff', color: 'var(--main-color)', padding: '1rem 3rem', fontSize: '1.1rem' }}>{t.ctaBtn}</Link>
        </div>
      </div>

      {/* Location Map */}
      <div className="map-section fade-in" style={{ padding: '6% 8%' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--main-color)', marginBottom: '1.5rem', textAlign: 'center' }}><i className="bx bxs-location-plus"></i> {t.mapTitle}</h2>
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31725.28839254!2d39.25!3d-6.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c496666666667%3A0x6666666666666666!2sTemeke%2C%20Dar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2stz!4v1700000000000"
            style={{ width: '100%', height: '400px', border: 'none', borderRadius: '1rem', boxShadow: '0 4px 16px rgba(74,16,233,0.1)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
  );
}
