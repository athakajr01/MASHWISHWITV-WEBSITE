import { useState, ChangeEvent, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

export default function ContactPage({ lang = 'en' }: { lang?: 'en' | 'sw' }) {
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState({ message: '', type: '' });

  const content = {
    en: {
      heroTitle: "Contact Us",
      heroSubtitle: "Have a question, need a quote or want to book a security installation? Reach out — our team is ready to help.",
      infoTitle: "Get In Touch",
      phone: "Phone",
      email: "Email",
      address: "Address",
      addressText: "JKT, Temeke, Dar es Salaam, Tanzania",
      hours: "Business Hours",
      hoursText: "Monday – Friday: 8:00 AM – 6:00 PM, Saturday: 9:00 AM – 3:00 PM",
      formTitle: "Send Us a Message",
      labelName: "Full Name",
      labelEmail: "Email Address",
      labelPhone: "Phone Number",
      labelSubject: "Subject",
      labelMessage: "Message",
      placeholderName: "Your full name",
      placeholderEmail: "your@email.com",
      placeholderPhone: "+255 700 000 000",
      placeholderMessage: "Describe your inquiry or project...",
      selectSubject: "Select a subject",
      subjects: [
        "Broadcasting Inquiry",
        "CCTV Installation",
        "Electric Fencing",
        "Fire Detection Systems",
        "PA / Public Address Systems",
        "General Inquiry"
      ],
      btnEmail: "Send via Email",
      btnWhatsApp: "Send via WhatsApp",
      sending: "Sending...",
      mapTitle: "Our Location — JKT, Temeke, Dar es Salaam",
      validationError: "Please fill in all required fields.",
      whatsappError: "Please fill in all required fields before sending to WhatsApp.",
      emailjsError: "EmailJS credentials not configured. Please use \"Send via WhatsApp\" or configure your EmailJS keys in the code.",
      successMsg: "Your message was sent successfully via Email!",
      failMsg: "Failed to send email. Please try WhatsApp or check your EmailJS configuration."
    },
    sw: {
      heroTitle: "Wasiliana Nasi",
      heroSubtitle: "Una swali, unahitaji nukuu au unataka kufunga mfumo wa usalama? Wasiliana nasi — timu yetu iko tayari kusaidia.",
      infoTitle: "Wasiliana Nasi",
      phone: "Simu",
      email: "Barua Pepe",
      address: "Anwani",
      addressText: "JKT, Temeke, Dar es Salaam, Tanzania",
      hours: "Masaa ya Kazi",
      hoursText: "Jumatatu – Ijumaa: 2:00 Asubuhi – 12:00 Jioni, Jumamosi: 3:00 Asubuhi – 9:00 Alasiri",
      formTitle: "Tutumie Ujumbe",
      labelName: "Jina Kamili",
      labelEmail: "Barua Pepe",
      labelPhone: "Namba ya Simu",
      labelSubject: "Mada",
      labelMessage: "Ujumbe",
      placeholderName: "Jina lako kamili",
      placeholderEmail: "barua@pepe.com",
      placeholderPhone: "+255 700 000 000",
      placeholderMessage: "Elezea swali lako au mradi wako...",
      selectSubject: "Chagua mada",
      subjects: [
        "Uuliziaji wa Utangazaji",
        "Ufungaji wa CCTV",
        "Ufungaji wa Uzio wa Umeme",
        "Mifumo ya Ugunduzi wa Moto",
        "Mifumo ya PA / Matangazo ya Umma",
        "Uuliziaji wa Jumla"
      ],
      btnEmail: "Tuma kwa Barua Pepe",
      btnWhatsApp: "Tuma kwa WhatsApp",
      sending: "Inatuma...",
      mapTitle: "Kituo Chetu — JKT, Temeke, Dar es Salaam",
      validationError: "Tafadhali jaza sehemu zote zinazohitajika.",
      whatsappError: "Tafadhali jaza sehemu zote zinazohitajika kabla ya kutuma kwa WhatsApp.",
      emailjsError: "Vitambulisho vya EmailJS havijawekwa. Tafadhali tumia \"Tuma kwa WhatsApp\" au weka vitambulisho vyako kwenye kodi.",
      successMsg: "Ujumbe wako umetumwa kwa mafanikio kupitia Barua Pepe!",
      failMsg: "Imeshindwa kutuma barua pepe. Tafadhali jaribu WhatsApp au kagua mipangilio yako ya EmailJS."
    }
  };

  const t = content[lang];

  // EmailJS configuration from environment variables
  const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
  const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
  const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendToWhatsApp = () => {
    if (!formData.from_name || !formData.from_email || !formData.subject || !formData.message) {
      setFeedback({ message: t.whatsappError, type: 'error' });
      return;
    }

    const text = `*New Inquiry from MASHWISHWI TV Website*%0A%0A` +
                 `*Name:* ${formData.from_name}%0A` +
                 `*Email:* ${formData.from_email}%0A` +
                 `*Phone:* ${formData.phone || 'N/A'}%0A` +
                 `*Subject:* ${formData.subject}%0A` +
                 `*Message:* ${formData.message}`;
    
    const whatsappUrl = `https://wa.me/255684181577?text=${text}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback({ message: '', type: '' });

    if (!formData.from_name || !formData.from_email || !formData.subject || !formData.message) {
      setFeedback({ message: t.validationError, type: 'error' });
      return;
    }

    // If EmailJS keys are not configured, show a helpful message
    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      setFeedback({ 
        message: t.emailjsError, 
        type: 'error' 
      });
      return;
    }

    setIsSending(true);

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: formData.from_name,
        from_email: formData.from_email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        to_name: 'MASHWISHWI TV Admin'
      },
      EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setFeedback({ message: t.successMsg, type: 'success' });
      setFormData({ from_name: '', from_email: '', phone: '', subject: '', message: '' });
    })
    .catch((err) => {
      console.error('EmailJS Error:', err);
      setFeedback({ message: t.failMsg, type: 'error' });
    })
    .finally(() => {
      setIsSending(false);
    });
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <div className="contact-hero fade-in" style={{ 
        marginTop: '0', 
        width: '100%', 
        minHeight: '45vh', 
        background: 'linear-gradient(135deg,rgba(74,16,233,0.87),rgba(45,10,78,0.93)), url(https://picsum.photos/seed/contact-hero/1920/1080) center/cover no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4%'
      }}>
        <div>
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '.8rem' }}>{t.heroTitle}</h1>
          <p style={{ fontSize: '1.1rem', color: '#ddd', maxWidth: '580px', lineHeight: '1.7', margin: '0 auto' }}>{t.heroSubtitle}</p>
        </div>
      </div>

      {/* Contact Info + Form */}
      <div className="contact-section fade-in" style={{ padding: '6% 8%', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start' }}>
        
        {/* Info */}
        <div className="contact-info" style={{ flex: '1', minWidth: '280px', maxWidth: '400px' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--main-color)', marginBottom: '1.5rem' }}>{t.infoTitle}</h2>
          <div className="info-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.8rem' }}>
            <i className="bx bxs-phone" style={{ fontSize: '2rem', color: 'var(--main-color)', minWidth: '40px' }}></i>
            <div><h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '.3rem' }}>{t.phone}</h4><p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6' }}>+255 684 181 577</p></div>
          </div>
          <div className="info-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.8rem' }}>
            <i className="bx bxs-envelope" style={{ fontSize: '2rem', color: 'var(--main-color)', minWidth: '40px' }}></i>
            <div><h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '.3rem' }}>{t.email}</h4><p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6' }}>mashwishwitv1@gmail.com</p></div>
          </div>
          <div className="info-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.8rem' }}>
            <i className="bx bxs-location-plus" style={{ fontSize: '2rem', color: 'var(--main-color)', minWidth: '40px' }}></i>
            <div><h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '.3rem' }}>{t.address}</h4><p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6' }}>{t.addressText}</p></div>
          </div>
          <div className="info-item" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.8rem' }}>
            <i className="bx bx-time" style={{ fontSize: '2rem', color: 'var(--main-color)', minWidth: '40px' }}></i>
            <div><h4 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '.3rem' }}>{t.hours}</h4><p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6' }}>{t.hoursText}</p></div>
          </div>
          <div className="social-row" style={{ display: 'flex', gap: '.8rem', marginTop: '2rem' }}>
            <a href="https://wa.me/255684181577" target="_blank" rel="noopener" title="WhatsApp" style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--main-color)', color: '#fff', fontSize: '1.3rem', transition: '.3s' }}><i className='bx bxl-whatsapp'></i></a>
            <a href="https://www.youtube.com/@Mashwishwi" target="_blank" rel="noopener" title="YouTube" style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--main-color)', color: '#fff', fontSize: '1.3rem', transition: '.3s' }}><i className='bx bxl-youtube'></i></a>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form-wrap" style={{ flex: '2', minWidth: '300px', background: '#f8f8ff', borderRadius: '1.2rem', padding: '2.5rem', boxShadow: '0 4px 24px rgba(74,16,233,0.08)' }}>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--main-color)', marginBottom: '1.5rem' }}>{t.formTitle}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', flex: '1', minWidth: '220px', marginBottom: '1.2rem' }}>
                <label style={{ fontSize: '.95rem', fontWeight: '600', marginBottom: '.4rem', color: '#333' }}>{t.labelName}</label>
                <input type="text" name="from_name" value={formData.from_name} onChange={handleChange} placeholder={t.placeholderName} style={{ padding: '.85rem 1rem', border: '1.5px solid #ddd', borderRadius: '.6rem', fontSize: '1rem', outline: 'none', transition: '.3s', background: '#fff' }} required />
              </div>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', flex: '1', minWidth: '220px', marginBottom: '1.2rem' }}>
                <label style={{ fontSize: '.95rem', fontWeight: '600', marginBottom: '.4rem', color: '#333' }}>{t.labelEmail}</label>
                <input type="email" name="from_email" value={formData.from_email} onChange={handleChange} placeholder={t.placeholderEmail} style={{ padding: '.85rem 1rem', border: '1.5px solid #ddd', borderRadius: '.6rem', fontSize: '1rem', outline: 'none', transition: '.3s', background: '#fff' }} required />
              </div>
            </div>
            <div className="form-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', flex: '1', minWidth: '220px', marginBottom: '1.2rem' }}>
                <label style={{ fontSize: '.95rem', fontWeight: '600', marginBottom: '.4rem', color: '#333' }}>{t.labelPhone}</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder={t.placeholderPhone} style={{ padding: '.85rem 1rem', border: '1.5px solid #ddd', borderRadius: '.6rem', fontSize: '1rem', outline: 'none', transition: '.3s', background: '#fff' }} />
              </div>
              <div className="form-group" style={{ display: 'flex', flexDirection: 'column', flex: '1', minWidth: '220px', marginBottom: '1.2rem' }}>
                <label style={{ fontSize: '.95rem', fontWeight: '600', marginBottom: '.4rem', color: '#333' }}>{t.labelSubject}</label>
                <select name="subject" value={formData.subject} onChange={handleChange} style={{ padding: '.85rem 1rem', border: '1.5px solid #ddd', borderRadius: '.6rem', fontSize: '1rem', outline: 'none', transition: '.3s', background: '#fff' }} required>
                  <option value="">{t.selectSubject}</option>
                  {t.subjects.map((sub, i) => (
                    <option key={i} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-group" style={{ display: 'flex', flexDirection: 'column', minWidth: '100%', marginBottom: '1.2rem' }}>
              <label style={{ fontSize: '.95rem', fontWeight: '600', marginBottom: '.4rem', color: '#333' }}>{t.labelMessage}</label>
              <textarea name="message" value={formData.message} onChange={handleChange} placeholder={t.placeholderMessage} style={{ padding: '.85rem 1rem', border: '1.5px solid #ddd', borderRadius: '.6rem', fontSize: '1rem', outline: 'none', transition: '.3s', background: '#fff', resize: 'vertical', minHeight: '140px' }} required></textarea>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '.5rem' }}>
              <button type="submit" disabled={isSending} className="submit-btn" style={{ flex: '1', minWidth: '200px', background: 'var(--main-color)', color: '#fff', border: 'none', padding: '1rem', borderRadius: '.6rem', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', transition: '.3s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem', opacity: isSending ? 0.6 : 1 }}>
                {isSending ? <><i className="bx bx-loader-alt bx-spin"></i> {t.sending}</> : <><i className="bx bx-envelope"></i> {t.btnEmail}</>}
              </button>
              
              <button type="button" onClick={sendToWhatsApp} className="submit-btn" style={{ flex: '1', minWidth: '200px', background: '#25d366', color: '#fff', border: 'none', padding: '1rem', borderRadius: '.6rem', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', transition: '.3s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem' }}>
                <i className="bx bxl-whatsapp"></i> {t.btnWhatsApp}
              </button>
            </div>

            {feedback.message && (
              <div style={{ marginTop: '1rem', padding: '1rem', borderRadius: '.6rem', fontSize: '.9rem', textAlign: 'center', background: feedback.type === 'success' ? '#dcfce7' : '#fee2e2', color: feedback.type === 'success' ? '#166534' : '#991b1b' }}>
                {feedback.message}
              </div>
            )}
          </form>
        </div>

      </div>

      {/* Map */}
      <div className="map-wrap fade-in" style={{ padding: '0 8% 6%' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--main-color)', marginBottom: '1.5rem', textAlign: 'center' }}><i className="bx bxs-map"></i> {t.mapTitle}</h2>
        <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31725.28839254!2d39.25!3d-6.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c496666666667%3A0x6666666666666666!2sTemeke%2C%20Dar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2stz!4v1700000000000"
            style={{ width: '100%', height: '420px', border: 'none', borderRadius: '1rem', boxShadow: '0 4px 16px rgba(74,16,233,0.1)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </div>
    </div>
  );
}
