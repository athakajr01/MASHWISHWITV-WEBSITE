import { useState, useEffect, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Wrench, AlertTriangle, Info, PlayCircle, X, BookOpen, Fingerprint, BellRing } from 'lucide-react';
import emailjs from '@emailjs/browser';
import packagingImg from '../assets/WhatsApp Image15.jpeg';
import feedImg from '../assets/WhatsApp Image14.jpeg';
import pidImg from '../assets/WhatsApp Image .16.jpeg';
import cctvImg from '../assets/cctv camera.jpeg';
import fenceImg from '../assets/WhatsApp Image 2026-03.jpeg';
import fireImg from '../assets/WhatsApp Image 2026-03-16 at 15.20.13.jpeg';
import bollardImg from '../assets/WhatsApp Image 2026-03-16 at 15.20.14.jpeg';
import radioImg from '../assets/WhatsApp Image 4.jpeg';
import pagaImg from '../assets/WhatsApp Image6.jpeg';
import instructionImg from '../assets/instruction.jpeg';

export default function ServicePage({ lang = 'en' }: { lang?: 'en' | 'sw' }) {
  const [videoFilter, setVideoFilter] = useState('all');
  const [videos, setVideos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [selectedService, setSelectedService] = useState('');
  const [isQuickRequestOpen, setIsQuickRequestOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const onlineTVVideos = [
    { id: 'iLV-K3QAAEk', title: 'Live News: Morning Briefing', category: 'news', tags: ['news', 'broadcast'] },
    { id: 'uJeiCP_E510', title: 'Live News: Evening Report', category: 'news', tags: ['news', 'broadcast'] },
    { id: 'AX-Fh2EUvHo', title: 'CCTV Installation Guide', category: 'installation', tags: ['installation', 'security'] },
    { id: 'JdHGH8dYrWM', title: 'Security Systems Overview', category: 'security', tags: ['security', 'overview'] },
    { id: 'iLV-K3QAAEk', title: 'Electric Fence Setup', category: 'installation', tags: ['installation', 'fence'] },
    { id: 'uJeiCP_E510', title: 'Cyber Security Tips', category: 'security', tags: ['security', 'tips'] },
    { id: 'AX-Fh2EUvHo', title: 'Fire Alarm Maintenance', category: 'installation', tags: ['installation', 'fire'] },
    { id: 'JdHGH8dYrWM', title: 'Smart Home Security', category: 'security', tags: ['security', 'smart'] },
    { id: 'uJeiCP_E510', title: 'General Channel Update', category: 'other', tags: ['general'] },
    { id: 'iLV-K3QAAEk', title: 'Behind the Scenes', category: 'other', tags: ['bts'] },
  ];

  const CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID || 'UCHVmfATbmziZM6QHcQpr0Sw';
  const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

  useEffect(() => {
    let timeoutId: any;

    const fetchVideos = async () => {
      // Safety timeout to ensure loading state is cleared even if fetch hangs
      timeoutId = setTimeout(() => {
        setLoading((prevLoading) => {
          if (prevLoading) {
            console.warn('YouTube fetch safety timeout reached.');
            setVideos((prevVideos) => prevVideos.length === 0 ? onlineTVVideos : prevVideos);
            return false;
          }
          return prevLoading;
        });
      }, 15000);

      if (!API_KEY) {
        console.warn('YouTube API Key is missing. Using fallback data.');
        setVideos(onlineTVVideos);
        setLoading(false);
        return;
      }

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=50&type=video`,
          { signal: controller.signal }
        );
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`YouTube API responded with status: ${response.status}`);
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {
          const fetchedVideos = data.items.map((item: any) => {
            const title = item.snippet.title.toLowerCase();
            const description = (item.snippet.description || '').toLowerCase();
            const combinedText = `${title} ${description}`;
            
            let category = 'other';
            if (combinedText.includes('news') || combinedText.includes('habari') || combinedText.includes('livestream') || combinedText.includes('news update') || combinedText.includes('broadcast technology')) {
              category = 'news';
            } else if (combinedText.includes('installation') || combinedText.includes('ufungaji') || combinedText.includes('setup') || combinedText.includes('installation process')) {
              category = 'installation';
            } else if (combinedText.includes('security') || combinedText.includes('usalama') || combinedText.includes('protection') || combinedText.includes('security protocol')) {
              category = 'security';
            }

            return {
              id: item.id.videoId,
              title: item.snippet.title,
              category: category,
              thumbnail: item.snippet.thumbnails?.high?.url || ''
            };
          });

          if (fetchedVideos.length > 0) {
            setVideos(fetchedVideos);
          } else {
            console.warn('No videos matched the categories. Using fallback data.');
            setVideos(onlineTVVideos);
          }
        } else {
          console.warn('No videos found in the channel. Using fallback data.');
          setVideos(onlineTVVideos);
        }
      } catch (error) {
        console.error('Error fetching YouTube videos:', error);
        setVideos(onlineTVVideos);
      } finally {
        setLoading(false);
        if (timeoutId) clearTimeout(timeoutId);
      }
    };

    fetchVideos();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [API_KEY]);

  const content = {
    en: {
      heroTitle: "Our Services",
      heroSubtitle: "Explore our diverse range of services, from digital media and industrial products to world-class security solutions.",
      section1Title: "Digital Media",
      section1Heading: "📺 Online TV & Broadcasting",
      section1Text: "Stay connected with the latest news, sports action, and premium entertainment directly from Mashwishwi TV.",
      section2Title: "Our Products",
      section2Heading: "🏗️ Home Made Industrial Products",
      section2Text: "Quality products manufactured with precision to serve the agricultural and packaging sectors.",
      watchDemo: "Watch Product Demo",
      section3Title: "Advanced Protection",
      section3Heading: "🛡️ Professional Security Systems",
      section3Text: "We provide end-to-end security solutions using the latest technology to safeguard your assets, people, and property.",
      auditTitle: "Need a Custom Security Audit?",
      auditText: "Our experts are ready to evaluate your property and design a tailored security plan that fits your specific needs.",
      auditBtn: "Get a Free Quote",
      ctaText: "Have questions about our services? We're here to help.",
      whatsappBtn: "Chat on WhatsApp",
      contactBtn: "Contact Us Directly",
      quickRequestTitle: "Quick Service Request",
      quickRequestSubtitle: "Request a quote or book a service in seconds. Our team will get back to you shortly.",
      formName: "Full Name",
      formEmail: "Email Address",
      formPhone: "Phone Number",
      formService: "Select Service",
      formMessage: "Additional Details (Optional)",
      formSubmit: "Send Request",
      formSuccess: "Thank you! Your request has been sent successfully. We will contact you soon.",
      requestQuote: "Request Quote",
      industrial: [
        { 
          title: 'Vifungashio (Packaging Solutions)', 
          text: 'High-quality packaging materials designed for durability and branding. We provide custom solutions for various industrial and retail needs.'
        },
        { 
          title: 'Animal & Poultry Feed', 
          text: 'Nutritious and balanced food for hens and other livestock. Our feed is formulated to ensure healthy growth and high productivity.'
        }
      ],
      security: [
        { 
          title: 'PID (Perimeter Intrusion Detection)', 
          text: 'Our PID systems use advanced fiber-optic or electronic sensors to detect any unauthorized attempt to cross your boundary. It provides early warning alerts before an intruder even reaches your building. The system can distinguish between environmental factors (like wind or animals) and actual human intrusion.',
          installation: 'The installation process begins with a comprehensive site survey to identify vulnerable points. We then mount high-sensitivity sensors along the perimeter, install specialized weather-resistant wiring to a central control unit, and perform rigorous system calibration to minimize false alarms while ensuring 100% detection rate.',
          guidance: 'Regularly test the sensitivity settings during different weather conditions. Ensure that vegetation near the perimeter is trimmed to avoid interference with sensors. Integrate with PTZ cameras for automatic tracking of detected intrusions.',
          safety: 'Sensors are weather-proofed and operate on low-voltage DC power, ensuring no risk of electrical shock to humans or pets. All systems comply with international electrical safety standards and include surge protection for lightning strikes.',
          importance: 'Essential for large estates, airports, and industrial sites where early detection is the first line of defense. It gives security teams critical time to react before a breach occurs, significantly reducing the risk of property damage or theft.'
        },
        { 
          title: 'CCTV Camera Systems', 
          text: 'Full HD and 4K surveillance solutions with night vision, AI-driven motion detection, and remote mobile viewing. We install IP and Analog systems tailored for homes, offices, and large industrial sites.',
          installation: 'We perform strategic placement of cameras to eliminate blind spots and ensure maximum coverage. Our team handles all high-grade cabling, NVR/DVR configuration, and secure mobile app integration. We also provide a full walkthrough on how to manage recordings and use remote viewing features.',
          guidance: 'Clean camera lenses monthly to maintain image clarity. Regularly check storage health and backup critical footage. Use strong, unique passwords for remote access accounts.',
          safety: 'Secure encrypted connections prevent unauthorized access to your video feeds. All hardware is weather-rated (IP66/IP67) to prevent electrical shorts and ensure longevity in harsh environments. Power supplies are fused to protect against electrical fires.',
          importance: 'Acts as a powerful deterrent and provides critical evidence in the event of an incident. Essential for insurance compliance, remote management of staff, and providing peace of mind through real-time monitoring.'
        },
        { 
          title: 'Electric Fencing', 
          text: 'High-voltage perimeter protection that acts as both a physical barrier and a powerful deterrent. Fully compliant with safety standards and integrated with alarm monitors.',
          installation: 'Installation involves mounting high-tensile stainless steel wires, heavy-duty insulators, and high-performance energizers. We ensure the fence is properly grounded with multiple earth spikes and connected to an alarm system that triggers during tampering or wire cutting.',
          guidance: 'Keep the fence line clear of overhanging branches or tall grass to prevent false alarms. Check the voltage levels weekly using a specialized fence tester. Ensure all warning signs are visible and securely attached.',
          safety: 'Equipped with safety-certified energizers that deliver a non-lethal but extremely painful high-voltage pulse. Warning signs are placed at regular intervals as per legal requirements to prevent accidental contact.',
          importance: 'Provides a physical barrier that is extremely difficult to breach without triggering an alarm. It is the most effective perimeter deterrent available, stopping intruders before they enter the property.'
        },
        { 
          title: 'Fire Alarm Systems', 
          text: 'Comprehensive fire detection including smoke, heat, and flame sensors. Our systems are designed for rapid response to protect lives and minimize property damage.',
          installation: 'Sensors are strategically placed in high-risk areas (kitchens, server rooms, bedrooms) and connected to a central fire panel. We install manual call points, high-decibel sounders, and strobe lights for the hearing impaired. The system is then tested for full zone coverage.',
          guidance: 'Conduct monthly fire drill tests. Replace batteries in wireless sensors every 12 months. Ensure all staff or residents know the location of manual call points and evacuation routes.',
          safety: 'Regular testing protocols and dual battery backups ensure the system works even during total power outages. All components are fire-rated and comply with national fire safety codes (NFPA/EN54).',
          importance: 'Early detection of fire is critical for saving lives and reducing property loss. It is a mandatory legal requirement for many commercial buildings and significantly lowers insurance premiums.'
        },
        { 
          title: 'Bollards & Bowries', 
          text: 'Heavy-duty physical security barriers to control vehicle access. Ideal for protecting storefronts, government buildings, and high-security zones from ramming or unauthorized entry.',
          installation: 'We perform deep-foundation excavation and reinforced concrete pouring for fixed bollards. For retractable systems, we install hydraulic or pneumatic mechanisms with drainage systems to prevent water buildup. Impact testing is conducted to ensure they meet the required crash ratings.',
          guidance: 'Regularly lubricate the moving parts of retractable bollards. Ensure reflective strips are clean for nighttime visibility. Test automatic systems weekly to ensure smooth operation.',
          safety: 'High-visibility reflective strips and integrated LED lighting ensure visibility to drivers. Retractable systems include safety induction loops and pressure sensors to prevent the bollard from rising while a vehicle is over it.',
          importance: 'Prevents vehicle-borne attacks and unauthorized parking in restricted areas. Provides a clear physical boundary for vehicle traffic and protects pedestrians from accidental vehicle incursions.'
        },
        { 
          title: 'Radio Communication', 
          text: 'Professional two-way radio systems (VHF/UHF) for seamless coordination between security teams and operational staff. Our digital radios offer clear voice quality and GPS tracking.',
          installation: 'Setup involves installing base station antennas at optimal heights, repeaters for extended range in large facilities, and programming handheld units with secure, encrypted channels. We provide comprehensive training on radio etiquette and emergency signaling.',
          guidance: 'Establish clear radio protocols and call signs. Keep batteries charged and have spares ready for long shifts. Perform daily "radio checks" to ensure all units are operational.',
          safety: 'Reliable communication is a safety requirement for security personnel. Emergency "Man Down" and "Lone Worker" features can be integrated to automatically alert the control room if a guard is in distress.',
          importance: 'Ensures instant coordination during emergencies when mobile networks might fail or become congested. Vital for large-scale event management, industrial sites, and remote security operations.'
        },
        { 
          title: 'PAGA (Public Address & General Alarm)', 
          text: 'Critical communication systems for large-scale facilities. PAGA ensures that emergency alerts and general announcements are heard clearly across all zones.',
          installation: 'Installation of high-output weather-proof speakers, amplifiers, and control desks. We perform acoustic mapping and testing to ensure clear audibility in every corner of the facility, even in high-noise environments.',
          guidance: 'Test the emergency alarm tones weekly. Ensure the microphone is kept in a dust-free environment. Regularly update pre-recorded evacuation messages to reflect current procedures.',
          safety: 'Integrated with fire and gas detection systems to automatically broadcast evacuation instructions. Priority override ensures emergency messages are always heard over background music or general announcements.',
          importance: 'Vital for mass notification and orderly evacuation during large-scale emergencies. It is a life-saving system in industrial environments where clear communication can prevent panic.'
        },
        { 
          title: 'Access Control Systems', 
          text: 'Manage and monitor entry to your premises using biometrics, RFID cards, or keypad codes. Perfect for restricted areas and employee time tracking.',
          installation: 'Mounting of electronic locks (maglocks or strikes), readers, and controllers. We integrate the hardware with central management software, existing doors, and gates. We also set up the database for user management and access levels.',
          guidance: 'Regularly audit the user database and remove access for former employees. Use multi-factor authentication for high-security areas. Keep the software updated to the latest security patches.',
          safety: 'Fail-safe mechanisms ensure doors unlock automatically during fire alarms or power failures to allow for safe egress. Encrypted communication between readers and controllers prevents data skimming or hacking.',
          importance: 'Eliminates the risk of lost or duplicated keys. Provides a detailed audit trail of who entered which area and at what time, enhancing internal security and accountability.'
        },
        { 
          title: 'Intruder Alarm Systems', 
          text: 'Detect unauthorized entry into your building using motion sensors, door/window contacts, and vibration detectors.',
          installation: 'Strategic placement of PIR (Passive Infrared) sensors and magnetic contacts on all entry points. Installation of control panels, keypads, and internal/external high-decibel sirens. We also set up GSM or IP modules for remote alerts to your phone.',
          guidance: 'Arm the system every time the premises are vacant. Test the sirens and communication link to the monitoring center monthly. Ensure all users have unique arm/disarm codes.',
          safety: 'High-capacity battery backups keep the system active during power cuts. Anti-tamper switches trigger an immediate alarm if any component is opened or removed, even when the system is disarmed.',
          importance: 'Provides immediate notification of a break-in, scaring off intruders and alerting security personnel or owners. Essential for home and business protection against burglary and vandalism.'
        }
      ]
    },
    sw: {
      heroTitle: "Huduma Zetu",
      heroSubtitle: "Gundua huduma zetu mbalimbali, kuanzia vyombo vya habari vya kidijitali na bidhaa za viwandani hadi mifumo ya usalama ya kiwango cha juu.",
      section1Title: "Vyombo vya Habari vya Kidijitali",
      section1Heading: "📺 TV ya Mtandaoni na Utangazaji",
      section1Text: "Endelea kupata habari za hivi punde, matukio ya michezo, na burudani bora moja kwa moja kutoka Mashwishwi TV.",
      section2Title: "Bidhaa Zetu",
      section2Heading: "🏗️ Bidhaa za Viwandani za Nyumbani",
      section2Text: "Bidhaa bora zinazotengenezwa kwa usahihi ili kuhudumia sekta za kilimo na vifungashio.",
      watchDemo: "Tazama Maonyesho ya Bidhaa",
      section3Title: "Ulinzi wa Hali ya Juu",
      section3Heading: "🛡️ Mifumo ya Usalama ya Kitaalamu",
      section3Text: "Tunatoa suluhisho kamili za usalama kwa kutumia teknolojia ya kisasa ili kulinda mali zako, watu, na majengo.",
      auditTitle: "Unahitaji Ukaguzi wa Usalama?",
      auditText: "Wataalamu wetu wako tayari kukagua eneo lako na kubuni mpango wa usalama uliolengwa kukidhi mahitaji yako maalum.",
      auditBtn: "Pata Nukuu ya Bure",
      ctaText: "Una maswali kuhusu huduma zetu? Tuko hapa kukusaidia.",
      whatsappBtn: "Chat kupitia WhatsApp",
      contactBtn: "Wasiliana Nasi Moja kwa Moja",
      quickRequestTitle: "Ombi la Haraka la Huduma",
      quickRequestSubtitle: "Omba nukuu au weka nafasi ya huduma kwa haraka. Timu yetu itakujibu hivi karibuni.",
      formName: "Jina Kamili",
      formEmail: "Barua Pepe",
      formPhone: "Namba ya Simu",
      formService: "Chagua Huduma",
      formMessage: "Maelezo ya Ziada (Hiari)",
      formSubmit: "Tuma Ombi",
      formSuccess: "Ahsante! Ombi lako limetumwa kwa mafanikio. Tutawasiliana nawe hivi karibuni.",
      requestQuote: "Omba Nukuu",
      industrial: [
        { 
          title: 'Vifungashio', 
          text: 'Vifaa vya ufungaji vya hali ya juu vilivyoundwa kwa ajili ya uimara na utambulisho wa chapa. Tunatoa suluhisho maalum kwa mahitaji mbalimbali ya viwanda na rejareja.'
        },
        { 
          title: 'Chakula cha Mifugo na Kuku', 
          text: 'Chakula chenye lishe na uwiano kwa ajili ya kuku na mifugo mingine. Chakula chetu kimeandaliwa kuhakikisha ukuaji wa afya na tija kubwa.'
        }
      ],
      security: [
        { 
          title: 'PID (Ugunduzi wa Uingiliaji wa Mipaka)', 
          text: 'Mifumo yetu ya PID hutumia nyuzi za macho au vitambuzi vya kielektroniki kugundua jaribio lolote lisiloidhinishwa la kuvuka mpaka wako. Inatoa tahadhari mapema kabla ya mvamizi kufika kwenye jengo lako. Mfumo unaweza kutofautisha kati ya mambo ya mazingira (kama upepo au wanyama) na uingiliaji halisi wa binadamu.',
          installation: 'Mchakato wa ufungaji huanza na utafiti wa kina wa eneo ili kubaini maeneo yaliyo hatarini. Kisha tunaweka vitambuzi vyenye unyeti mkubwa kando ya mpaka, tunafunga nyaya maalum zinazohimili hali ya hewa kwenye jopo kuu la kudhibiti, na kufanya urekebishaji wa mfumo ili kupunguza kengele za uongo huku tukihakikisha ufanisi wa 100%.',
          guidance: 'Pima unyeti wa vitambuzi mara kwa mara wakati wa hali tofauti za hewa. Hakikisha mimea karibu na mpaka imepunguzwa ili kutoingiliana na vitambuzi. Unganisha na kamera za PTZ kwa ajili ya ufuatiliaji wa moja kwa moja wa uingiliaji uliogunduliwa.',
          safety: 'Vitambuzi havipitishi maji na vinatumia umeme wa voltage ya chini (DC), kuhakikisha hakuna hatari ya mshtuko wa umeme kwa binadamu au wanyama wa kipenzi. Mifumo yote inatii viwango vya kimataifa vya usalama wa umeme na inajumuisha ulinzi dhidi ya radi.',
          importance: 'Ni muhimu kwa maeneo makubwa, viwanja vya ndege, na viwanda ambapo ugunduzi wa mapema ni mstari wa kwanza wa ulinzi. Inatoa timu za usalama muda wa kutosha wa kuchukua hatua kabla ya uvunjaji kutokea, hivyo kupunguza hatari ya uharibifu wa mali au wizi.'
        },
        { 
          title: 'Mifumo ya Kamera za CCTV', 
          text: 'Suluhisho za ufuatiliaji wa Full HD and 4K zenye uwezo wa kuona usiku, ugunduzi wa mwendo unaoendeshwa na AI, na kutazama kwa mbali kupitia simu. Tunafunga mifumo ya IP na Analog iliyoundwa kwa ajili ya nyumba, ofisi, na maeneo makubwa ya viwanda.',
          installation: 'Tunafanya uwekaji wa kimkakati wa kamera ili kuondoa maeneo yasiyoonekana na kuhakikisha ufunikaji wa juu zaidi. Timu yetu inashughulikia nyaya zote na kuunganisha kwa usalama na programu ya simu. Pia tunatoa mafunzo kamili ya jinsi ya kudhibiti rekodi na kutumia vipengele vya kutazama kwa mbali.',
          guidance: 'Safisha lenzi za kamera kila mwezi ili kudumisha picha safi. Kagua afya ya uhifadhi (storage) na weka nakala za video muhimu. Tumia nywila (passwords) imara na za kipekee kwa ajili ya ufikiaji wa mbali.',
          safety: 'Viunganisho vilivyosimbwa kwa usalama huzuia ufikiaji usioidhinishwa wa video zako. Vifaa vyote vinahimili hali ya hewa (IP66/IP67) ili kuzuia hitilafu za umeme na kuhakikisha uimara katika mazingira magumu. Vyanzo vya umeme vina ulinzi wa fuse kuzuia moto wa umeme.',
          importance: 'Inafanya kazi kama kizuizi kikubwa na hutoa ushahidi muhimu iwapo tukio litatokea. Ni muhimu kwa kufuata masharti ya bima, usimamizi wa wafanyakazi kwa mbali, na kutoa amani ya akili kupitia ufuatiliaji wa wakati halisi.'
        },
        { 
          title: 'Ufungaji wa Uzio wa Umeme', 
          text: 'Ulinzi wa mpaka wa voltage ya juu ambao hufanya kazi kama kizuizi cha kimwili na kizuizi kikubwa. Inatii viwango vya usalama na imeunganishwa na ving\'ora vya kengele.',
          installation: 'Ufungaji unahusisha kuweka nyaya za chuma zisizopata kutu (stainless steel), vihami vizito, na vifaa vya kutoa umeme (energizers) vyenye nguvu kubwa. Tunahakikisha uzio umewekewa mfumo wa ardhini kwa kutumia nondo nyingi na kuunganishwa na mfumo wa kengele unaolia wakati wa kuchezewa au kukatwa kwa nyaya.',
          guidance: 'Weka mstari wa uzio ukiwa safi bila matawi ya miti au nyasi ndefu ili kuzuia kengele za uongo. Kagua kiwango cha umeme kila wiki kwa kutumia mita maalum ya uzio. Hakikisha alama zote za onyo zinaonekana na zimefungwa vizuri.',
          safety: 'Inatumia vifaa vya kutoa umeme vilivyoidhinishwa ambavyo hutoa mshtuko usioua lakini wenye maumivu makali sana. Alama za onyo huwekwa katika vipindi vya kawaida kulingana na mahitaji ya kisheria ili kuzuia kuguswa kwa bahati mbaya.',
          importance: 'Hutoa kizuizi cha kimwili ambacho ni vigumu sana kuvunja bila kuanzisha kengele. Ni kizuizi cha mpaka chenye ufanisi zaidi kinachopatikana, kikizuia wavamizi kabla hawajaingia ndani ya mali.'
        },
        { 
          title: 'Mifumo ya Kengele ya Moto', 
          text: 'Ugunduzi kamili wa moto ikiwa ni pamoja na vitambuzi vya moshi, joto, na mwali. Mifumo yetu imeundwa kwa ajili ya majibu ya haraka ili kulinda maisha na kupunguza uharibifu wa mali.',
          installation: 'Vitambuzi huwekwa kimkakati katika maeneo yenye hatari kubwa (jikoni, vyumba vya seva, vyumba vya kulala) na kuunganishwa kwenye jopo kuu la moto. Tunafunga sehemu za kupigia kengele kwa mkono (manual call points), ving\'ora vya sauti kubwa, na taa za dharura. Mfumo hupimwa kuhakikisha maeneo yote yamefunikwa.',
          guidance: 'Fanya mazoezi ya dharura ya moto kila mwezi. Badilisha betri kwenye vitambuzi vya wireless kila baada ya miezi 12. Hakikisha wafanyakazi au wakazi wote wanajua mahali zilipo sehemu za kupigia kengele na njia za uokoaji.',
          safety: 'Itifaki za upimaji wa mara kwa mara na betri mbili za ziada huhakikisha mfumo unafanya kazi hata wakati wa kukatika kabisa kwa umeme. Vipengele vyote vinahimili moto na vinatii kanuni za kitaifa za usalama wa moto.',
          importance: 'Ugunduzi wa mapema wa moto ni muhimu kwa kuokoa maisha na kupunguza upotezaji wa mali. Ni hitaji la kisheria kwa majengo mengi ya biashara na hupunguza gharama za bima.'
        },
        { 
          title: 'Vizuizi vya Magari (Bollards & Bowries)', 
          text: 'Vizuizi vizito vya usalama wa kimwili ili kudhibiti ufikiaji wa magari. Ni bora kwa kulinda maduka, majengo ya serikali, na maeneo ya usalama wa juu dhidi ya kugongwa au uingiliaji usioidhinishwa.',
          installation: 'Tunafanya uchimbaji wa msingi mrefu na kumwaga zege iliyoimarishwa kwa vizuizi vya kudumu. Kwa mifumo inayoweza kurudi ndani, tunafunga mifumo ya haidroliki au nyumatiki yenye mifumo ya mifereji ya maji kuzuia maji yasituame. Vipimo vya athari hufanywa kuhakikisha vinahimili nguvu inayohitajika.',
          guidance: 'Paka mafuta sehemu zinazocheza za vizuizi vinavyorudi ndani mara kwa mara. Hakikisha alama zinazoakisi mwanga ni safi kwa ajili ya kuonekana usiku. Pima mifumo ya kiotomatiki kila wiki kuhakikisha inafanya kazi vizuri.',
          safety: 'Vipande vinavyoakisi mwanga na taa za LED huhakikisha vinaonekana kwa madereva. Mifumo inayoweza kurudi ndani inajumuisha vitambuzi vya usalama kuzuia kizuizi kisipande wakati gari lipo juu yake.',
          importance: 'Huzuia mashambulizi ya magari na maegesho yasiyoidhinishwa katika maeneo yaliyozuiliwa. Hutoa mpaka wa wazi kwa trafiki ya magari na kulinda watembea kwa miguu dhidi ya uvamizi wa magari wa bahati mbaya.'
        },
        { 
          title: 'Mawasiliano ya Redio', 
          text: 'Mifumo ya kitaalamu ya redio ya njia mbili (VHF/UHF) kwa ajili ya uratibu usio na mshono kati ya timu za usalama na wafanyakazi wa operesheni. Redio zetu za kidijitali hutoa sauti safi na ufuatiliaji wa GPS.',
          installation: 'Usanidi unahusisha kufunga antena za kituo cha msingi katika urefu bora, vikuza mawimbi (repeaters) kwa ajili ya maeneo makubwa, na kupanga redio za mkononi zenye njia salama na zilizosimbwa. Tunatoa mafunzo kamili ya maadili ya redio na ishara za dharura.',
          guidance: 'Weka itifaki za wazi za mawasiliano na majina ya utambulisho (call signs). Hakikisha betri zimejaa chaji na uwe na za ziada kwa zamu ndefu za kazi. Fanya "ukaguzi wa redio" kila siku kuhakikisha zote zinafanya kazi.',
          safety: 'Mawasiliano ya kuaminika ni hitaji la usalama kwa wafanyakazi. Vipengele vya dharura kama "Man Down" and "Lone Worker" vinaweza kuunganishwa ili kutoa tahadhari moja kwa moja kwenye chumba cha udhibiti ikiwa mlinzi yuko hatarini.',
          importance: 'Inahakikisha uratibu wa papo hapo wakati wa dharura wakati mitandao ya simu inaweza kushindwa au kuzidiwa. Ni muhimu kwa usimamizi wa matukio makubwa, maeneo ya viwanda, na operesheni za usalama za mbali.'
        },
        { 
          title: 'PAGA (Anwani ya Umma na Kengele ya Jumla)', 
          text: 'Mifumo muhimu ya mawasiliano kwa ajili ya vifaa vya kiwango kikubwa. PAGA inahakikisha kuwa tahadhari za dharura na matangazo ya jumla zinasikika wazi katika maeneo yote.',
          installation: 'Ufungaji wa spika zenye nguvu kubwa zinazohimili hali ya hewa, vikuza sauti, na meza za kudhibiti. Tunafanya ramani ya sauti na vipimo kuhakikisha inasikika wazi katika kila kona ya jengo, hata katika mazingira yenye kelele nyingi.',
          guidance: 'Pima milio ya kengele ya dharura kila wiki. Hakikisha maikrofoni imehifadhiwa mahali pasipo na vumbi. Sasisha mara kwa mara ujumbe wa uokoaji uliorekodiwa ili kuendana na taratibu za sasa.',
          safety: 'Imeunganishwa na mifumo ya ugunduzi wa moto na gesi ili kutangaza maelekezo ya uokoaji moja kwa moja. Kipengele cha kipaumbele (priority override) kinahakikisha ujumbe wa dharura unasikika juu ya muziki au matangazo mengine.',
          importance: 'Ni muhimu kwa kutoa taarifa kwa umati na uokoaji wa utaratibu wakati wa dharura za kiwango kikubwa. Ni mfumo wa kuokoa maisha katika mazingira ya viwanda ambapo mawasiliano ya wazi yanaweza kuzuia taharuki.'
        },
        { 
          title: 'Mifumo ya Udhibiti wa Ufikiaji', 
          text: 'Dhibiti na ufuatilie uingiaji wa majengo yako kwa kutumia biometrisia, kadi za RFID, au namba za siri. Ni bora kwa maeneo yaliyozuiliwa na ufuatiliaji wa muda wa wafanyakazi.',
          installation: 'Ufungaji wa kufuli za kielektroniki (maglocks), wasomaji wa kadi, and vidhibiti. Tunahusisha vifaa hivi na programu ya usimamizi, milango iliyopo, na mageti. Pia tunaandaa kanzidata kwa ajili ya usimamizi wa watumiaji na viwango vya ufikiaji.',
          guidance: 'Kagua orodha ya watumiaji mara kwa mara and ondoa ufikiaji kwa wafanyakazi walioacha kazi. Tumia uthibitishaji wa hatua mbili kwa maeneo wenye usalama wa juu. Sasisha programu mara kwa mara.',
          safety: 'Mifumo ya usalama inahakikisha milango inafunguka moja kwa moja wakati wa kengele ya moto au kukatika kwa umeme ili kuruhusu uokoaji salama. Mawasiliano yaliyosimbwa huzuia udukuzi wa data.',
          importance: 'Inaondoa hatari ya kupoteza au kunakiliwa kwa funguo. Inatoa kumbukumbu kamili ya nani aliingia wapi na kwa muda gani, ikiongeza usalama wa ndani na uwajibikaji.'
        },
        { 
          title: 'Mifumo ya Kengele ya Mvamizi', 
          text: 'Gundua uingiliaji usioidhinishwa katika jengo lako kwa kutumia vitambuzi vya mwendo, miguso ya milango/madirisha, na vitambuzi vya mitetemo.',
          installation: 'Uwekaji wa kimkakati wa vitambuzi vya PIR (Passive Infrared) na miguso ya sumaku kwenye milango yote. Ufungaji wa paneli za kudhibiti, ving\'ora vya sauti kubwa vya ndani na nje. Pia tunaweka moduli za GSM au IP kwa ajili ya kupata tahadhari kwenye simu yako.',
          guidance: 'Washa mfumo kila wakati jengo linapokuwa tupu. Pima ving\'ora na mawasiliano na kituo cha ufuatiliaji kila mwezi. Hakikisha kila mtumiaji ana namba yake ya siri ya kipekee.',
          safety: 'Betri za ziada huweka mfumo ukiwa hai wakati wa kukatika kwa umeme. Swichi za kuzuia uchezewaji hutoa kengele ya papo hapo ikiwa sehemu yoyote itafunguliwa au kuondolewa.',
          importance: 'Inatoa taarifa ya papo hapo ya uvunjaji, ikitisha wavamizi na kuwataarifu walinzi au wamiliki. Ni muhimu kwa ulinzi wa nyumba na biashara dhidi ya wizi na uharibifu.'
        }
      ]
    }
  };

  const t = content[lang];

  const industrialProducts = [
    { 
      title: t.industrial[0].title, 
      text: t.industrial[0].text,
      img: packagingImg,
      videoId: 'uJeiCP_E510' // Placeholder video ID
    },
    { 
      title: t.industrial[1].title, 
      text: t.industrial[1].text,
      img: feedImg,
      videoId: 'iLV-K3QAAEk' // Placeholder video ID
    }
  ];

  const securitySystems = t.security.map((sys: any, index: number) => {
    const icons = [pidImg, cctvImg, fenceImg, fireImg, bollardImg, radioImg, pagaImg, instructionImg, pidImg];
    const lucideIcons = [Fingerprint, PlayCircle, BellRing, AlertTriangle, ShieldCheck, PlayCircle, BellRing, BookOpen, AlertTriangle];
    
    return {
      id: `sys-${index}`,
      title: sys.title,
      text: sys.text,
      installation: sys.installation,
      guidance: sys.guidance,
      safety: sys.safety,
      importance: sys.importance,
      img: icons[index] || pidImg,
      Icon: lucideIcons[index] || ShieldCheck
    };
  });

  const handleQuickRequest = (serviceName: string) => {
    setSelectedService(serviceName);
    setIsQuickRequestOpen(true);
    setFormStatus('idle');
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const target = e.target as HTMLFormElement;
    const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
    const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
    const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

    if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
      alert(lang === 'en' ? 'EmailJS not configured. Please use the Contact Page for WhatsApp or configure keys.' : 'EmailJS haijawekwa. Tafadhali tumia ukurasa wa Mawasiliano kwa WhatsApp au weka vitambulisho.');
      return;
    }

    setFormStatus('sending');

    const formData = new FormData(target);
    const data = {
      from_name: formData.get('name'),
      from_email: formData.get('email'),
      phone: formData.get('phone'),
      subject: `Quick Request: ${selectedService}`,
      message: formData.get('message'),
      to_name: 'MASHWISHWI TV Admin'
    };

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      data,
      EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setFormStatus('success');
      setTimeout(() => {
        setIsQuickRequestOpen(false);
        setFormStatus('idle');
      }, 3000);
    })
    .catch((err) => {
      console.error('EmailJS Error:', err);
      alert('Failed to send request. Please try again or use WhatsApp.');
      setFormStatus('idle');
    });
  };

  const servicesList = [
    ...t.security.map((s: any) => s.title),
    ...t.industrial.map((i: any) => i.title),
    lang === 'sw' ? 'Mengineyo' : 'Other'
  ];

  const filteredVideos = videoFilter === 'all' 
    ? videos 
    : videos.filter(video => {
        if (videoFilter === 'security') {
          return video.category === 'security' || video.category === 'installation';
        }
        return video.category === videoFilter;
      });

  return (
    <div className="service-page">
      {/* Quick Request Modal */}
      {isQuickRequestOpen && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '20px'
          }}
          onClick={() => setIsQuickRequestOpen(false)}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '500px',
              background: '#fff',
              borderRadius: '1.5rem',
              padding: '2.5rem',
              position: 'relative',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsQuickRequestOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: '#f0f0f0',
                border: 'none',
                borderRadius: '50%',
                width: '35px',
                height: '35px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#333'
              }}
            >
              <X size={20} />
            </button>

            <h2 style={{ fontSize: '1.8rem', color: 'var(--main-color)', marginBottom: '0.8rem' }}>{t.quickRequestTitle}</h2>
            <p style={{ color: '#666', marginBottom: '2rem', fontSize: '0.95rem' }}>{t.quickRequestSubtitle}</p>

            {formStatus === 'success' ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '1.5rem', borderRadius: '1rem', marginBottom: '1.5rem' }}>
                  <ShieldCheck size={48} style={{ margin: '0 auto 1rem' }} />
                  <p style={{ fontWeight: '600' }}>{t.formSuccess}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.5rem' }}>{t.formName}</label>
                  <input required name="name" type="text" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.8rem', border: '1px solid #ddd', fontSize: '1rem' }} placeholder="John Doe" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.5rem' }}>{t.formEmail}</label>
                    <input required name="email" type="email" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.8rem', border: '1px solid #ddd', fontSize: '1rem' }} placeholder="john@example.com" />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.5rem' }}>{t.formPhone}</label>
                    <input required name="phone" type="tel" style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.8rem', border: '1px solid #ddd', fontSize: '1rem' }} placeholder="+255..." />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.5rem' }}>{t.formService}</label>
                  <select 
                    name="service"
                    value={selectedService} 
                    onChange={(e) => setSelectedService(e.target.value)}
                    style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.8rem', border: '1px solid #ddd', fontSize: '1rem', background: '#fff' }}
                  >
                    {servicesList.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: '#444', marginBottom: '0.5rem' }}>{t.formMessage}</label>
                  <textarea name="message" rows={3} style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '0.8rem', border: '1px solid #ddd', fontSize: '1rem', resize: 'none' }}></textarea>
                </div>
                <button 
                  disabled={formStatus === 'sending'}
                  type="submit" 
                  className="btn" 
                  style={{ marginTop: '0.5rem', width: '100%', padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem' }}
                >
                  {formStatus === 'sending' ? (
                    <div className="loader" style={{ width: '20px', height: '20px', border: '2px solid #fff', borderTop: '2px solid transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                  ) : <Wrench size={20} />}
                  {t.formSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Video Modal */}
      {selectedVideo && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '20px'
          }}
          onClick={() => setSelectedVideo(null)}
        >
          <div 
            style={{
              width: '100%',
              maxWidth: '1000px',
              position: 'relative',
              background: '#000',
              borderRadius: '1rem',
              overflow: 'hidden'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedVideo(null)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'rgba(255,255,255,0.2)',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#fff',
                zIndex: 10
              }}
            >
              <X size={24} />
            </button>
            <iframe 
              src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
              title={selectedVideo.title}
              style={{ width: '100%', aspectRatio: '16/9', border: 'none' }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <div style={{ padding: '1.5rem', background: '#111', color: '#fff' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>{selectedVideo.title}</h3>
            </div>
          </div>
        </div>
      )}

      {/* Hero */}
      <div className="service-hero fade-in" style={{ 
        marginTop: '0', 
        width: '100%', 
        minHeight: '45vh', 
        background: 'linear-gradient(135deg,rgba(74,16,233,0.87),rgba(45,10,78,0.93)), url(https://picsum.photos/seed/service-hero/1920/1080) center/cover no-repeat',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '4%'
      }}>
        <div>
          <h1 style={{ fontSize: '3rem', color: '#fff', marginBottom: '.8rem' }}>{t.heroTitle}</h1>
          <p style={{ fontSize: '1.1rem', color: '#ddd', maxWidth: '620px', lineHeight: '1.7', margin: '0 auto' }}>{t.heroSubtitle}</p>
        </div>
      </div>

      {/* SECTION 1: Online TV */}
      <section className="yt-section fade-in" style={{ background: '#f8f8ff', padding: '6% 8%' }}>
          <div className="heading">
              <span>{t.section1Title}</span>
              <h1>{t.section1Heading}</h1>
              <p style={{ maxWidth: '700px', margin: '1rem auto', color: '#666' }}>{t.section1Text}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginBottom: '2.5rem' }}>
            {['all', 'news', 'installation', 'security'].map(cat => (
              <button
                key={cat}
                onClick={() => setVideoFilter(cat)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '30px',
                  border: '1.5px solid var(--main-color)',
                  background: videoFilter === cat ? 'var(--main-color)' : 'transparent',
                  color: videoFilter === cat ? '#fff' : 'var(--main-color)',
                  fontWeight: '700',
                  textTransform: 'capitalize',
                  cursor: 'pointer',
                  transition: '.3s'
                }}
              >
                {lang === 'sw' ? (cat === 'all' ? 'Zote' : cat === 'news' ? 'Habari' : cat === 'installation' ? 'Ufungaji' : 'Usalama') : cat}
              </button>
            ))}
          </div>

          <div className="yt-grid">
              {loading ? (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem' }}>
                  <div className="loader" style={{ border: '4px solid #f3f3f3', borderTop: '4px solid var(--main-color)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 2s linear infinite', margin: '0 auto 1rem' }}></div>
                  <p>{lang === 'sw' ? 'Inapakia video...' : 'Loading videos...'}</p>
                  <style>{`
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `}</style>
                </div>
              ) : filteredVideos.length > 0 ? (
                filteredVideos.map((video, index) => (
                  <div 
                    key={`${video.id}-${index}`} 
                    className="yt-card" 
                    style={{ 
                      background: '#fff', 
                      borderRadius: '1rem', 
                      overflow: 'hidden', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                      cursor: 'pointer',
                      position: 'relative',
                      transition: 'transform .3s'
                    }}
                    onClick={() => setSelectedVideo(video)}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                      <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                        <img 
                          src={video.thumbnail || `https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} 
                          alt={video.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          referrerPolicy="no-referrer"
                        />
                        <div style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: 0, 
                          width: '100%', 
                          height: '100%', 
                          background: 'rgba(0,0,0,0.3)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center',
                          transition: '.3s'
                        }}>
                          <PlayCircle size={60} color="#fff" style={{ opacity: 0.9 }} />
                        </div>
                      </div>
                      <div style={{ padding: '1.2rem' }}>
                        <p style={{ margin: '0', fontWeight: '700', fontSize: '1.1rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{video.title}</p>
                        <span style={{ display: 'inline-block', marginTop: '8px', fontSize: '12px', background: 'var(--main-color)', color: '#fff', padding: '2px 10px', borderRadius: '12px', textTransform: 'uppercase' }}>{video.category}</span>
                      </div>
                  </div>
                ))
              ) : (
                <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem 2rem', background: '#fff', borderRadius: '1rem', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                  <Info size={48} color="var(--main-color)" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#333' }}>
                    {lang === 'sw' ? 'Samahani, Hakuna Video' : 'Sorry, No Videos Found'}
                  </h3>
                  <p style={{ color: '#666', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
                    {lang === 'sw' 
                      ? `Hatujapata video zozote katika kategoria ya "${videoFilter === 'news' ? 'Habari' : videoFilter === 'installation' ? 'Ufungaji' : 'Usalama'}" kwa sasa. Tafadhali jaribu kategoria nyingine.` 
                      : `We couldn't find any videos in the "${videoFilter}" category at the moment. Please try exploring our other categories.`}
                  </p>
                </div>
              )}
          </div>
      </section>

      {/* SECTION 2: Home Made Industrial Products */}
      <section className="industrial-section fade-in" style={{ padding: '6% 8%' }}>
        <div className="heading">
          <span>{t.section2Title}</span>
          <h1>{t.section2Heading}</h1>
          <p style={{ maxWidth: '700px', margin: '1rem auto', color: '#666' }}>{t.section2Text}</p>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem', marginTop: '3rem' }}>
          {industrialProducts.map((product, index) => (
            <div key={index} style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '3rem', 
              alignItems: 'center',
              flexDirection: index % 2 === 0 ? 'row' : 'row-reverse'
            }}>
              <div style={{ flex: '1', minWidth: '300px' }}>
                <h3 style={{ fontSize: '1.8rem', color: 'var(--main-color)', marginBottom: '1rem' }}>{product.title}</h3>
                <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.8', marginBottom: '2rem' }}>{product.text}</p>
                
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                  <button 
                    onClick={() => handleQuickRequest(product.title)}
                    className="btn" 
                    style={{ padding: '0.8rem 1.5rem', fontSize: '0.9rem' }}
                  >
                    {t.requestQuote}
                  </button>
                  <button 
                    onClick={() => setSelectedVideo({ id: product.videoId, title: product.title })}
                    className="btn" 
                    style={{ padding: '0.8rem 1.5rem', fontSize: '0.9rem', background: 'transparent', border: '1px solid var(--main-color)', color: 'var(--main-color)' }}
                  >
                    {t.watchDemo}
                  </button>
                </div>
                
                <div 
                  style={{ 
                    background: '#f0f0ff', 
                    padding: '1.5rem', 
                    borderRadius: '1rem',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onClick={() => setSelectedVideo({ id: product.videoId, title: product.title })}
                >
                  <h4 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: '700' }}>{t.watchDemo}</h4>
                  <div style={{ position: 'relative', aspectRatio: '16/9', borderRadius: '.5rem', overflow: 'hidden' }}>
                    <img 
                      src={`https://img.youtube.com/vi/${product.videoId}/maxresdefault.jpg`} 
                      alt={product.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      referrerPolicy="no-referrer"
                    />
                    <div style={{ 
                      position: 'absolute', 
                      top: 0, 
                      left: 0, 
                      width: '100%', 
                      height: '100%', 
                      background: 'rgba(0,0,0,0.4)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center'
                    }}>
                      <PlayCircle size={50} color="#fff" />
                    </div>
                  </div>
                </div>
              </div>
              <img src={product.img} alt={product.title} style={{ flex: '1', minWidth: '300px', maxWidth: '500px', borderRadius: '1.5rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Security Systems */}
      <section className="security-detail-section fade-in" style={{ background: '#1a1a2e', color: '#fff', padding: '6% 8%' }}>
        <div className="heading">
          <span style={{ color: '#aaa' }}>{t.section3Title}</span>
          <h1 style={{ color: '#fff' }}>{t.section3Heading}</h1>
          <p style={{ maxWidth: '800px', margin: '1rem auto', color: '#bbb' }}>{t.section3Text}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', marginTop: '4rem' }}>
          {securitySystems.map((sys) => (
            <div key={sys.id} style={{ 
              background: 'rgba(255,255,255,0.05)', 
              borderRadius: '1.5rem', 
              overflow: 'hidden', 
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'transform .3s',
              cursor: 'default'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img src={sys.img} alt={sys.title} style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '1rem', color: '#4a10e9' }}>{sys.title}</h3>
                <p style={{ fontSize: '.95rem', color: '#ccc', lineHeight: '1.7', marginBottom: '1.5rem' }}>{sys.text}</p>
                
                <button 
                  onClick={() => handleQuickRequest(sys.title)}
                  className="btn" 
                  style={{ 
                    width: '100%', 
                    marginBottom: '1.5rem', 
                    padding: '0.8rem', 
                    fontSize: '0.9rem', 
                    background: 'transparent', 
                    border: '1px solid #4a10e9',
                    color: '#fff'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#4a10e9';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {t.requestQuote}
                </button>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Wrench size={20} style={{ color: '#4a10e9', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: '#4a10e9', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                        {lang === 'sw' ? 'Ufungaji' : 'Installation'}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#bbb', lineHeight: '1.5' }}>{sys.installation}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <BookOpen size={20} style={{ color: '#4a10e9', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: '#4a10e9', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                        {lang === 'sw' ? 'Mwongozo wa Kitaalamu' : 'Expert Guidance'}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#bbb', lineHeight: '1.5' }}>{sys.guidance}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <AlertTriangle size={20} style={{ color: '#4a10e9', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: '#4a10e9', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                        {lang === 'sw' ? 'Hatua za Usalama' : 'Safety Measures'}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#bbb', lineHeight: '1.5' }}>{sys.safety}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <ShieldCheck size={20} style={{ color: '#4a10e9', flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: '#4a10e9', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                        {lang === 'sw' ? 'Umuhimu' : 'Importance'}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#bbb', lineHeight: '1.5' }}>{sys.importance}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ 
          marginTop: '5rem', 
          textAlign: 'center', 
          background: `linear-gradient(rgba(26, 26, 46, 0.8), rgba(26, 26, 46, 0.8)), url(${instructionImg}) center/cover no-repeat`, 
          padding: '5rem 3rem',
          borderRadius: '2rem',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{t.auditTitle}</h2>
          <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem' }}>{t.auditText}</p>
          <Link to="/contact" className="btn" style={{ background: '#fff', color: 'var(--main-color)', padding: '1.2rem 3rem', fontSize: '1.1rem', borderRadius: '30px' }}>{t.auditBtn}</Link>
        </div>
      </section>

      {/* CTA Footer */}
      <div style={{ padding: '4% 8%', textAlign: 'center', background: '#fff' }}>
        <p style={{ fontSize: '1.2rem', color: '#555' }}>{t.ctaText}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem' }}>
          <a href="https://wa.me/255684181577" target="_blank" rel="noopener" className="btn" style={{ background: '#25d366', borderColor: '#25d366' }}>
            <i className="bx bxl-whatsapp"></i> {t.whatsappBtn}
          </a>
          <Link to="/contact" className="btn">{t.contactBtn}</Link>
        </div>
      </div>
    </div>
  );
}
