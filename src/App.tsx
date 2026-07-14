import { useState, useTransition, FormEvent } from 'react';
import { 
  Compass, 
  MapPin, 
  Clock, 
  CreditCard, 
  Anchor, 
  CheckCircle, 
  Waves, 
  ChevronRight, 
  PhoneCall, 
  Calendar, 
  Users, 
  Mail, 
  MessageSquare, 
  Maximize2, 
  X, 
  Check, 
  Sparkles, 
  Menu,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { translations, Language } from './translations';

// Import generated images & videos
import heroImg from './assets/images/BATEAU.jpg';

// Excursion photos
import photoDolphins from './assets/images/PHOTO2.jpg';
import photoSnorkeling from './assets/images/PHOTO3.webp';
import photoTurtles from './assets/images/PHOTO1.webp';
import photoBeach from './assets/images/PHOTO6.webp';

// Gallery media assets
import galleryVid1 from './assets/images/VIDEO1.mp4';
import galleryPhoto4 from './assets/images/PHOTO4.webp';
import galleryVid4 from './assets/images/VIDEO4.mp4';
import galleryPhoto1 from './assets/images/PHOTO1.jpeg';
import galleryPhoto2 from './assets/images/PHOTO2.webp';
import galleryVid3 from './assets/images/VIDEO3.mp4';
import galleryVid2 from './assets/images/VIDEO2.mp4';

export default function App() {
  const [lang, setLang] = useState<Language>('FR');
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'gallery' | 'contact'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<{ src: string; type: 'image' | 'video'; caption: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Booking Form State
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '4',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const t = translations[lang];

  // Map generated images to the translations
  const journeySteps = t.presentation.steps.map((step, index) => {
    const images = [photoDolphins, photoSnorkeling, photoTurtles, photoBeach];
    return {
      ...step,
      image: images[index]
    };
  });

  const galleryMedia = [
    {
      type: 'video' as const,
      src: galleryVid1,
      caption: lang === 'FR' 
        ? "Observation spectaculaire de dauphins sauvages nageant près de la Pointe aux Canonniers" 
        : "Spectacular sighting of wild dolphins swimming near Pointe aux Canonniers"
    },
    {
      type: 'image' as const,
      src: galleryPhoto4,
      caption: lang === 'FR' 
        ? "Un moment de pur bonheur partagé à bord de notre bateau privé" 
        : "A pure moment of happiness shared aboard our private boat"
    },
    {
      type: 'video' as const,
      src: galleryVid4,
      caption: lang === 'FR' 
        ? "Baignade féérique avec les tortues marines dans leur milieu naturel" 
        : "Magical swim with sea turtles in their natural habitat"
    },
    {
      type: 'image' as const,
      src: galleryPhoto1,
      caption: lang === 'FR' 
        ? "Notre bateau rapide de prestige ancré dans le lagon turquoise" 
        : "Our premium speed boat anchored in the turquoise lagoon"
    },
    {
      type: 'image' as const,
      src: galleryPhoto2,
      caption: lang === 'FR' 
        ? "Un dauphin joueur glissant gracieusement sous la surface de l'eau" 
        : "A playful dolphin gliding gracefully beneath the water surface"
    },
    {
      type: 'video' as const,
      src: galleryVid3,
      caption: lang === 'FR' 
        ? "Snorkeling d'exception et exploration de la barrière de corail préservée" 
        : "Exceptional snorkeling and exploration of the preserved coral reef"
    },
    {
      type: 'video' as const,
      src: galleryVid2,
      caption: lang === 'FR' 
        ? "Sensations fortes et vitesse à bord de notre embarcation de prestige" 
        : "Thrills and speed aboard our premium private vessel"
    }
  ];

  const handleLangChange = (newLang: Language) => {
    startTransition(() => {
      setLang(newLang);
    });
  };

  const handleTabChange = (tab: 'home' | 'about' | 'gallery' | 'contact') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.date) return;
    setFormSubmitted(true);
    
    // Automatically open the WhatsApp conversation in a new tab
    window.open(generateWhatsAppUrl(), '_blank');
  };

  const generateWhatsAppUrl = () => {
    const baseText = lang === 'FR' 
      ? `Bonjour Dolphin & Turtle Watch ! Je souhaite faire une réservation privée :`
      : `Hello Dolphin & Turtle Watch! I would like to book a private excursion:`;
    
    const details = `
- *${t.contact.form.name}*: ${formData.name}
- *${t.contact.form.date}*: ${formData.date}
- *${t.contact.form.time}*: ${formData.time || 'Non spécifié / Flexible'}
- *${t.contact.form.guests}*: ${formData.guests} ${t.contact.form.guestsOption}
- *${t.contact.form.message}*: ${formData.message || 'Aucune'}`;

    const text = encodeURIComponent(baseText + details);
    return `https://wa.me/23055059321?text=${text}`;
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#2C3E50] flex flex-col selection:bg-[#006666]/10 selection:text-[#004D4D] font-sans antialiased">
      
      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#F5F5F0]/90 backdrop-blur-md border-b border-black/5 transition-all">
        <div className="max-w-7xl mx-auto px-3 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <button 
            id="nav-logo-btn"
            onClick={() => handleTabChange('home')}
            className="flex items-center gap-1.5 sm:gap-3 text-left group cursor-pointer"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#006666] rounded-full flex items-center justify-center transition-all group-hover:bg-[#004D4D] shrink-0">
              <Anchor className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <span className="block font-serif font-bold text-base sm:text-xl text-[#004D4D] tracking-tight leading-none">
                Dolphin & Turtle Watch
              </span>
              <span className="block font-sans text-[7.5px] sm:text-[8.5px] text-[#006666] font-bold tracking-wider uppercase mt-0.5 sm:mt-1">
                {lang === 'FR' ? "Pointe aux Canonniers, Île Maurice" : "Pointe aux Canonniers, Mauritius"}
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs uppercase tracking-widest font-semibold">
            {(['home', 'about', 'gallery', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                id={`nav-tab-${tab}`}
                onClick={() => handleTabChange(tab)}
                className={`pb-1 transition-all cursor-pointer ${
                  activeTab === tab 
                    ? 'border-b-2 border-[#006666] text-[#006666]' 
                    : 'text-[#2C3E50]/70 hover:text-[#006666]'
                }`}
              >
                {t.nav[tab]}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Quick Reservation Action */}
            <button
              id="header-cta-btn"
              onClick={() => handleTabChange('contact')}
              className="hidden sm:flex items-center gap-2 bg-[#006666] hover:bg-[#004D4D] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-sm cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{lang === 'FR' ? 'Réserver' : 'Book'}</span>
            </button>

            {/* Mobile Menu Icon */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 sm:p-2 text-[#2C3E50] hover:text-[#006666] lg:hidden bg-white/40 border border-black/5 rounded-full cursor-pointer"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6 sm:w-5.5 sm:h-5.5 lg:w-4 lg:h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden fixed top-20 left-0 w-full bg-[#F5F5F0] border-b border-black/5 z-30 shadow-lg"
          >
            <div className="px-6 py-8 flex flex-col gap-4 text-center">
              {(['home', 'about', 'gallery', 'contact'] as const).map((tab) => (
                <button
                  key={tab}
                  id={`mobile-nav-${tab}`}
                  onClick={() => handleTabChange(tab)}
                  className={`py-2 text-sm uppercase tracking-widest font-semibold transition-all ${
                    activeTab === tab 
                      ? 'text-[#006666] font-bold' 
                      : 'text-[#2C3E50]/70'
                  }`}
                >
                  {t.nav[tab]}
                </button>
              ))}
              <div className="pt-4 border-t border-black/5">
                <button
                  id="mobile-nav-cta"
                  onClick={() => handleTabChange('contact')}
                  className="w-full bg-[#006666] hover:bg-[#004D4D] text-white py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{t.hero.cta}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN VIEW CONTROLLER */}
      <main className="flex-1">
        
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div id="tab-home" className="animate-fade-in">
            
            {/* HERO SECTION - ELEGANT SPLIT MINIMALIST LAYOUT */}
            <section className="py-12 lg:py-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
              
              {/* Mobile & Tablet Layout (Hidden on desktop / lg) */}
              <div className="flex flex-col lg:hidden gap-8 items-center text-left w-full">
                {/* Title */}
                <h1 className="text-[20px] sm:text-2xl font-serif text-[#004D4D] leading-snug w-full">
                  {lang === 'FR' ? (
                    <>
                      Observez <span className="italic">dauphins et tortues</span> au sein de leurs habitats lors d'une excursion privée
                    </>
                  ) : (
                    <>
                      Observe <span className="italic">dolphins and turtles</span> in their natural habitats during a private excursion
                    </>
                  )}
                </h1>

                {/* Boat photo (BATEAU.jpg) just below the text */}
                <div className="w-full relative flex items-center justify-center">
                  <div className="w-full max-w-md aspect-4/3 rounded-[32px] bg-slate-100 overflow-hidden relative border-8 border-white shadow-lg group">
                     <img 
                       src={heroImg} 
                       alt="Pointe aux Canonniers"
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                       referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                     <div className="absolute bottom-6 left-6 right-6 text-white">
                       <div className="flex justify-between items-end">
                         <div className="text-left">
                            <span className="text-[9px] uppercase tracking-widest opacity-80 block">{lang === 'FR' ? "Durée" : "Duration"}</span>
                            <p className="text-base font-serif font-semibold">{t.quickInfo.duration.value}</p>
                         </div>
                         <div className="text-right">
                            <span className="text-[9px] uppercase tracking-widest opacity-80 block">{lang === 'FR' ? "Départs" : "Availability"}</span>
                            <p className="text-xs font-semibold">{t.quickInfo.schedule.value}</p>
                         </div>
                       </div>
                     </div>
                  </div>
                </div>

                {/* Discover button just below the boat photo */}
                <div className="w-full text-left">
                  <button
                    id="hero-discover-btn-mobile"
                    onClick={() => handleTabChange('about')}
                    className="inline-flex items-center gap-1.5 bg-[#F5F5F0] hover:bg-[#006666]/10 text-[#006666] border border-[#006666]/10 px-5 py-2.5 rounded-full font-sans font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer group"
                  >
                    <span>{lang === 'FR' ? "découvrir notre tour" : "discover our tour"}</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Desktop Layout (Hidden on mobile & tablet) */}
              <div className="hidden lg:flex lg:flex-row gap-16 items-center">
                
                {/* Left block: copy, pricing card and button */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center text-left">
                  
                  {/* Title */}
                  <h1 className="text-3xl lg:text-4xl font-serif text-[#004D4D] leading-tight mb-6">
                    {lang === 'FR' ? (
                      <>
                        Observez <span className="italic">dauphins et tortues</span> au sein de leurs habitats lors d'une excursion privée
                      </>
                    ) : (
                      <>
                        Observe <span className="italic">dolphins and turtles</span> in their natural habitats during a private excursion
                      </>
                    )}
                  </h1>

                  {/* Discover our tour button */}
                  <div className="mb-6">
                    <button
                      id="hero-discover-btn"
                      onClick={() => handleTabChange('about')}
                      className="inline-flex items-center gap-1.5 bg-[#F5F5F0] hover:bg-[#006666]/10 text-[#006666] border border-[#006666]/10 px-5 py-2.5 rounded-full font-sans font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer group"
                    >
                      <span>{lang === 'FR' ? "découvrir notre tour" : "discover our tour"}</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                  
                  {/* Reservation Button */}
                  <div className="flex flex-col sm:flex-row items-start gap-6">
                    <button 
                      id="hero-reserve-cta"
                      onClick={() => handleTabChange('contact')}
                      className="bg-[#006666] hover:bg-[#004D4D] text-white px-7 py-3.5 rounded-full font-serif font-bold text-sm transition-all flex flex-col items-center justify-center shadow-md cursor-pointer shrink-0 w-full sm:w-auto"
                    >
                      <span className="uppercase tracking-wider font-bold text-xs">{lang === 'FR' ? 'RESERVER' : 'BOOK NOW'}</span>
                      <span className="text-[8px] font-sans font-medium tracking-widest opacity-80 uppercase mt-0.5">{lang === 'FR' ? 'Sur WhatsApp' : 'On WhatsApp'}</span>
                    </button>
                  </div>

                </div>

                {/* Right block: Framed paradise beach image */}
                <div className="w-full lg:w-1/2 relative flex items-center justify-center">
                  <div className="w-full max-w-lg aspect-4/3 rounded-[40px] bg-slate-100 overflow-hidden relative border-[12px] border-white shadow-xl group">
                     <img 
                       src={heroImg} 
                       alt="Pointe aux Canonniers"
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                       referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                     <div className="absolute bottom-8 left-8 right-8 text-white">
                       <div className="flex justify-between items-end">
                         <div className="text-left">
                            <span className="text-[10px] uppercase tracking-widest opacity-80 block">{lang === 'FR' ? "Durée de l'activité" : "Activity Duration"}</span>
                            <p className="text-xl sm:text-2xl font-serif font-semibold">{t.quickInfo.duration.value}</p>
                         </div>
                         <div className="text-right">
                            <span className="text-[10px] uppercase tracking-widest opacity-80 block">{lang === 'FR' ? "Départs" : "Availability"}</span>
                            <p className="text-sm sm:text-base font-semibold">{t.quickInfo.schedule.value}</p>
                         </div>
                       </div>
                     </div>
                  </div>
                </div>

              </div>
            </section>

            {/* QUICK INFO BAR - REFINED MINIMAL BENTO GRID */}
            <section className="py-12 bg-white border-y border-black/5">
              <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  
                  {/* Location Card */}
                  <div className="flex gap-4 items-start text-left">
                    <div className="w-10 h-10 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#006666] shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold text-[#2C3E50]/40 uppercase tracking-widest">{t.quickInfo.location.title}</h3>
                      <p className="text-[#004D4D] font-serif font-bold text-base mt-0.5">{t.quickInfo.location.value}</p>
                      <span className="text-xs text-[#2C3E50]/60 mt-0.5 block">{t.quickInfo.location.desc}</span>
                    </div>
                  </div>

                  {/* Schedule Card */}
                  <div className="flex gap-4 items-start text-left border-t sm:border-t-0 pt-6 sm:pt-0 border-black/5">
                    <div className="w-10 h-10 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#006666] shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold text-[#2C3E50]/40 uppercase tracking-widest">{t.quickInfo.schedule.title}</h3>
                      <p className="text-[#004D4D] font-serif font-bold text-base mt-0.5">{t.quickInfo.schedule.value}</p>
                      <span className="text-xs text-[#2C3E50]/60 mt-0.5 block">{t.quickInfo.schedule.desc}</span>
                    </div>
                  </div>

                  {/* Duration Card */}
                  <div className="flex gap-4 items-start text-left border-t lg:border-t-0 pt-6 lg:pt-0 border-black/5">
                    <div className="w-10 h-10 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#006666] shrink-0">
                      <Compass className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold text-[#2C3E50]/40 uppercase tracking-widest">{t.quickInfo.duration.title}</h3>
                      <p className="text-[#004D4D] font-serif font-bold text-base mt-0.5">{t.quickInfo.duration.value}</p>
                      <span className="text-xs text-[#2C3E50]/60 mt-0.5 block">{t.quickInfo.duration.desc}</span>
                    </div>
                  </div>

                  {/* Price Card */}
                  <div className="flex gap-4 items-start text-left border-t lg:border-t-0 pt-6 lg:pt-0 border-black/5">
                    <div className="w-10 h-10 rounded-full bg-[#F5F5F0] flex items-center justify-center text-[#006666] shrink-0">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[10px] font-bold text-[#2C3E50]/40 uppercase tracking-widest">{t.quickInfo.price.title}</h3>
                      <p className="text-[#004D4D] font-serif font-bold text-base mt-0.5">{t.quickInfo.price.value}</p>
                      <span className="text-xs text-[#2C3E50]/60 mt-0.5 block">{t.quickInfo.price.desc}</span>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* WHY CHOOSE US - MINIMALISTIC ELEGANCE */}
            <section className="py-24 bg-[#F5F5F0]">
              <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
                <span className="text-xs font-extrabold text-[#006666] uppercase tracking-widest">{lang === 'FR' ? "L'EXPÉRIENCE D'UNE VIE" : "THE EXPERIENCE OF A LIFETIME"}</span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#004D4D] mt-3 mb-6 tracking-tight">
                  {lang === 'FR' ? "Pourquoi choisir Dolphin & Turtle Watch ?" : "Why Choose Dolphin & Turtle Watch?"}
                </h2>
                <div className="h-0.5 w-12 bg-[#006666] mx-auto mb-16" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  
                  {/* Card 1 */}
                  <div className="bg-white p-8 rounded-[30px] border border-black/5 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center text-xl mb-6">⛵</div>
                    <h3 className="font-serif font-bold text-xl text-[#004D4D] mb-3">
                      {lang === 'FR' ? "Bateau 100% Privatisé" : "100% Private Boat"}
                    </h3>
                    <p className="text-sm text-[#2C3E50]/80 leading-relaxed">
                      {lang === 'FR' 
                        ? "Pas de cohue avec des inconnus. Le bateau de 4 places maximum est réservé exclusivement à votre groupe d'amis ou votre famille pour une intimité totale."
                        : "No crowds with strangers. The speedboat (up to 4 guests) is booked exclusively for your family or friends for complete intimacy."}
                    </p>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white p-8 rounded-[30px] border border-black/5 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center text-xl mb-6">🍹</div>
                    <h3 className="font-serif font-bold text-xl text-[#004D4D] mb-3">
                      {lang === 'FR' ? "Prestations Tout Compris" : "All-Inclusive Service"}
                    </h3>
                    <p className="text-sm text-[#2C3E50]/80 leading-relaxed">
                      {lang === 'FR' 
                        ? "Équipement de plongée de qualité supérieure fourni, boissons sans alcool (softs, jus) et boissons alcoolisées fraîches (bière locale, punch) incluses à volonté."
                        : "Premium snorkeling equipment provided, unlimited soft drinks, juices, and cold alcoholic beverages (local beer, homemade punch) included."}
                    </p>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white p-8 rounded-[30px] border border-black/5 hover:shadow-lg transition-all duration-300">
                    <div className="w-12 h-12 rounded-full bg-[#F5F5F0] flex items-center justify-center text-xl mb-6">🕒</div>
                    <h3 className="font-serif font-bold text-xl text-[#004D4D] mb-3">
                      {lang === 'FR' ? "Flexibilité et Confort" : "Flexibility & Comfort"}
                    </h3>
                    <p className="text-sm text-[#2C3E50]/80 leading-relaxed">
                      {lang === 'FR' 
                        ? "Choisissez votre horaire de départ de 6h à 11h. Nous ajustons l'itinéraire et les pauses sur la plage à vos préférences."
                        : "Choose your own departure hour from 6:00 AM to 11:00 AM. We adapt the pace, snorkeling stops, and beach time according to your wishes."}
                    </p>
                  </div>

                </div>

                {/* Quick Excursion Overview CTA */}
                <button
                  id="teaser-cta-btn"
                  onClick={() => handleTabChange('about')}
                  className="mt-16 inline-flex items-center gap-2 text-[#006666] hover:text-[#004D4D] font-bold text-sm tracking-widest uppercase transition-colors group cursor-pointer"
                >
                  <span>{lang === 'FR' ? 'Découvrir l\'itinéraire en détail' : 'Discover the full itinerary'}</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

              </div>
            </section>

            {/* REVIEWS / TESTIMONIALS SECTION */}
            <section className="py-24 bg-white border-t border-black/5">
              <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
                <span className="text-xs font-extrabold text-[#006666] uppercase tracking-widest">
                  {lang === 'FR' ? "AVIS CLIENTS" : "TRAVELER REVIEWS"}
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#004D4D] mt-3 mb-4 tracking-tight">
                  {t.reviews.title}
                </h2>
                <p className="text-base sm:text-lg text-[#2C3E50]/70 leading-relaxed max-w-2xl mx-auto mb-16">
                  {t.reviews.subtitle}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                  {t.reviews.items.map((review, idx) => (
                    <div 
                      key={idx} 
                      className="bg-[#F5F5F0]/40 p-8 rounded-[30px] border border-black/5 hover:border-[#006666]/20 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Rating stars */}
                        <div className="flex gap-1 mb-6 text-amber-500">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        {/* Review text */}
                        <p className="text-sm sm:text-base text-[#2C3E50]/90 italic leading-relaxed font-serif">
                          "{review.text}"
                        </p>
                      </div>
                      
                      {/* Review author */}
                      <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between">
                        <span className="font-sans font-bold text-xs text-[#004D4D] tracking-wider uppercase">
                          {review.author}
                        </span>
                        <span className="text-[10px] text-emerald-600 bg-emerald-50 font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                          {lang === 'FR' ? "Vérifié" : "Verified"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

          </div>
        )}

        {/* TAB 2: ABOUT / PRESENTATION */}
        {activeTab === 'about' && (
          <div id="tab-about" className="py-20 lg:py-28 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
              
              {/* Header Title */}
              <div className="text-center max-w-3xl mx-auto mb-20">
                <span className="text-xs font-extrabold text-[#006666] uppercase tracking-widest">{lang === 'FR' ? "LE DÉROULEMENT DU TOUR" : "THE EXCURSION ITINERARY"}</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#004D4D] mt-3 mb-4 tracking-tight">
                  {t.presentation.title}
                </h2>
                <p className="text-base sm:text-lg text-[#2C3E50]/70 leading-relaxed">
                  {t.presentation.subtitle}
                </p>
                <div className="h-0.5 w-12 bg-[#006666] mx-auto mt-6" />
              </div>

              {/* Step list alternating left/right layout */}
              <div className="space-y-20 sm:space-y-28 max-w-5xl mx-auto">
                {journeySteps.map((step, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <div 
                      key={step.id}
                      className={`flex flex-col lg:items-center gap-10 lg:gap-16 ${
                        isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      }`}
                    >
                      {/* Image block */}
                      <div className="w-full lg:w-1/2">
                        <div className="relative rounded-[32px] overflow-hidden border-[10px] border-white shadow-md aspect-4/3 group">
                          <img 
                            src={step.image} 
                            alt={step.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                            <span className="bg-white/95 backdrop-blur-md text-[#2C3E50] text-[10px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-full shadow-xs">
                              {step.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Content block */}
                      <div className="w-full lg:w-1/2 text-left">
                        {/* Number Indicator in serif style */}
                        <div className="text-8xl sm:text-9xl font-serif italic font-extrabold text-[#006666]/10 leading-none mb-2">
                          0{step.id}
                        </div>
                        {/* Title */}
                        <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#004D4D] mb-3">
                          {step.title}
                        </h3>
                        {/* Sighting Probability Badge */}
                        <div className="inline-block bg-[#006666]/5 border border-[#006666]/10 text-[#006666] text-xs font-bold px-3.5 py-1.5 rounded-full mb-4">
                          {step.meta}
                        </div>
                        {/* Description */}
                        <p className="text-sm sm:text-base text-[#2C3E50]/80 leading-relaxed mb-6">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* INCLUSIONS BOX */}
              <div className="mt-28 sm:mt-36 max-w-4xl mx-auto bg-white rounded-[32px] border border-black/5 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-5">
                
                {/* Left block (dark brand green) */}
                <div className="bg-[#004D4D] text-white p-8 sm:p-12 md:col-span-2 flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[10px] text-sky-200 font-extrabold tracking-widest uppercase">{lang === 'FR' ? 'TOUT COMPRIS' : 'ALL-INCLUSIVE'}</span>
                    <h3 className="text-2xl sm:text-3xl font-serif font-bold mt-3 mb-4 leading-tight">
                      {lang === 'FR' ? "Rien à prévoir, on s'occupe de tout." : "Just step aboard, we have it all ready."}
                    </h3>
                  </div>
                  <div className="pt-6 border-t border-white/10 mt-8">
                    <p className="text-3xl font-serif font-bold text-[#E0E7E9]">300 €</p>
                    <p className="text-xs text-slate-300 mt-1">
                      {lang === 'FR' ? "Tarif unique de privatisation (4 personnes max)" : "Flat private rate (max 4 guests)"}
                    </p>
                  </div>
                </div>

                {/* Right block (checklist) */}
                <div className="p-8 sm:p-12 md:col-span-3 text-left bg-gradient-to-b from-white to-slate-50/50">
                  <h4 className="font-serif font-bold text-[#004D4D] text-xl mb-6">
                    {t.presentation.inclusionsTitle}
                  </h4>
                  <ul className="space-y-4">
                    {t.presentation.inclusions.map((inclusion, index) => (
                      <li key={index} className="flex gap-3 items-start">
                        <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-sm sm:text-base text-[#2C3E50]/80 font-medium">{inclusion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>



              {/* BOOK NOW BANNER */}
              <div className="mt-20 text-center">
                <button
                  id="presentation-booking-cta"
                  onClick={() => handleTabChange('contact')}
                  className="bg-[#006666] hover:bg-[#004D4D] text-white font-serif font-bold px-8 py-4.5 rounded-full text-base transition-all shadow-md hover:shadow-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{lang === 'FR' ? 'Réserver mon bateau privé' : 'Book my private boat'}</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: GALLERY */}
        {activeTab === 'gallery' && (
          <div id="tab-gallery" className="py-20 lg:py-28 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-5xl mx-auto">
                {galleryMedia.map((item, index) => (
                  <div 
                    key={index}
                    id={`gallery-item-${index}`}
                    onClick={() => setSelectedMedia({ src: item.src, type: item.type, caption: item.caption })}
                    className="group relative rounded-[32px] overflow-hidden border-[10px] border-white shadow-md aspect-4/3 cursor-pointer bg-slate-100"
                  >
                    {item.type === 'video' ? (
                      <div className="w-full h-full relative">
                        <video 
                          src={item.src} 
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                          loop 
                          muted 
                          playsInline 
                          autoPlay
                        />
                        {/* Play badge overlay */}
                        <div className="absolute top-4 left-4 bg-[#006666] text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm z-10">
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                          <span>{lang === 'FR' ? "Vidéo" : "Video"}</span>
                        </div>
                      </div>
                    ) : (
                      <img 
                        src={item.src} 
                        alt={item.caption}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    
                    {/* Zoom / Play icon */}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>

                    {/* Media Caption */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                      <p className="text-white font-serif font-bold text-lg sm:text-xl leading-snug">
                        {item.caption}
                      </p>
                      <span className="text-sky-300 text-[10px] font-bold uppercase tracking-widest block mt-1">
                        Dolphin & Turtle Watch
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Gallery CTA */}
              <div className="mt-20 bg-white rounded-[32px] p-8 sm:p-12 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8 text-left border border-black/5 shadow-xs">
                <div>
                  <h4 className="font-serif font-bold text-[#004D4D] text-xl">
                    {lang === 'FR' ? "Vous voulez vivre cela en vrai ?" : "Want to experience this yourself?"}
                  </h4>
                  <p className="text-sm text-[#2C3E50]/70 mt-2 max-w-md leading-relaxed">
                    {lang === 'FR' 
                      ? "Bateau privatisé, skipper à l'écoute et 3 heures de pur lagon." 
                      : "Private boat, local guide skipper, and 3 hours of pure island bliss."}
                  </p>
                </div>
                <button
                  id="gallery-cta-action"
                  onClick={() => handleTabChange('contact')}
                  className="bg-[#006666] hover:bg-[#004D4D] text-white font-serif font-bold px-8 py-4.5 rounded-full text-sm transition-all shrink-0 cursor-pointer"
                >
                  {t.hero.cta}
                </button>
              </div>

            </div>
          </div>
        )}

        {/* TAB 4: CONTACT / RESERVATION */}
        {activeTab === 'contact' && (
          <div id="tab-contact" className="py-20 lg:py-28 animate-fade-in">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
              
              {/* Header Title */}
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-xs font-extrabold text-[#006666] uppercase tracking-widest">{lang === 'FR' ? "RÉSERVATION & CONTACT" : "RESERVATIONS & CONTACT"}</span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#004D4D] mt-3 mb-4 tracking-tight">
                  {t.contact.title}
                </h2>
                <p className="text-base sm:text-lg text-[#2C3E50]/70 leading-relaxed">
                  {t.contact.subtitle}
                </p>
                <div className="h-0.5 w-12 bg-[#006666] mx-auto mt-6" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
                
                {/* RESERVATION FORM COLUMN */}
                <div className="lg:col-span-7">
                  <div className="bg-white rounded-[32px] border border-black/5 p-6 sm:p-10 shadow-xl">
                    
                    {!formSubmitted ? (
                      <form onSubmit={handleFormSubmit} className="space-y-6 text-left">
                        
                        {/* Name Input */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50]/60 mb-2 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#006666] rounded-full"></span>
                            <span>{t.contact.form.name}</span>
                          </label>
                          <input 
                            type="text" 
                            required
                            placeholder={lang === 'FR' ? "Ex: Pierre Dupont" : "e.g. John Doe"}
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full bg-[#F5F5F0]/50 border border-black/10 focus:border-[#006666] focus:ring-2 focus:ring-[#006666]/5 rounded-2xl px-4 py-3.5 text-[#2C3E50] font-medium placeholder-slate-400 outline-hidden transition-all text-sm sm:text-base"
                          />
                        </div>

                        {/* Date & Time Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50]/60 mb-2 flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-[#006666]" />
                              <span>{t.contact.form.date}</span>
                            </label>
                            <input 
                              type="date" 
                              required
                              value={formData.date}
                              onChange={(e) => setFormData({...formData, date: e.target.value})}
                              className="w-full bg-[#F5F5F0]/50 border border-black/10 focus:border-[#006666] focus:ring-2 focus:ring-[#006666]/5 rounded-2xl px-4 py-3 text-[#2C3E50] font-medium outline-hidden transition-all text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50]/60 mb-2 flex items-center gap-2">
                              <Clock className="w-4 h-4 text-[#006666]" />
                              <span>{t.contact.form.time}</span>
                            </label>
                            <input 
                              type="text" 
                              placeholder={t.contact.form.timePlaceholder}
                              value={formData.time}
                              onChange={(e) => setFormData({...formData, time: e.target.value})}
                              className="w-full bg-[#F5F5F0]/50 border border-black/10 focus:border-[#006666] focus:ring-2 focus:ring-[#006666]/5 rounded-2xl px-4 py-3 text-[#2C3E50] font-medium placeholder-slate-400 outline-hidden transition-all text-sm"
                            />
                          </div>
                        </div>

                        {/* Number of guests Selection */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50]/60 mb-2 flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#006666]" />
                            <span>{t.contact.form.guests}</span>
                          </label>
                          <select
                            value={formData.guests}
                            onChange={(e) => setFormData({...formData, guests: e.target.value})}
                            className="w-full bg-[#F5F5F0]/50 border border-black/10 focus:border-[#006666] focus:ring-2 focus:ring-[#006666]/5 rounded-2xl px-4 py-3.5 text-[#2C3E50] font-semibold outline-hidden transition-all text-sm sm:text-base cursor-pointer"
                          >
                            <option value="1">1 {t.contact.form.guestsOption}</option>
                            <option value="2">2 {t.contact.form.guestsOption}</option>
                            <option value="3">3 {t.contact.form.guestsOption}</option>
                            <option value="4">4 {t.contact.form.guestsOption}</option>
                          </select>
                        </div>

                        {/* Message / Special request */}
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#2C3E50]/60 mb-2 flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-[#006666]" />
                            <span>{t.contact.form.message}</span>
                          </label>
                          <textarea 
                            rows={3}
                            placeholder={t.contact.form.messagePlaceholder}
                            value={formData.message}
                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                            className="w-full bg-[#F5F5F0]/50 border border-black/10 focus:border-[#006666] focus:ring-2 focus:ring-[#006666]/5 rounded-2xl px-4 py-3.5 text-[#2C3E50] font-medium placeholder-slate-400 outline-hidden transition-all text-sm sm:text-base"
                          />
                        </div>

                        {/* Submit Button in Elegant font-serif style */}
                        <button
                          type="submit"
                          id="submit-booking-form"
                          className="w-full bg-[#006666] hover:bg-[#004D4D] text-white font-serif font-bold py-4 rounded-full text-center text-base tracking-wider transition-all shadow-md cursor-pointer"
                        >
                          {t.contact.form.submit}
                        </button>

                      </form>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-8"
                      >
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                          <Check className="w-8 h-8" />
                        </div>
                        
                        <h3 className="text-2xl font-serif font-bold text-[#004D4D] mb-3">
                          {lang === 'FR' ? 'Demande Envoyée !' : 'Request Sent!'}
                        </h3>
                        
                        <p className="text-sm sm:text-base text-[#2C3E50]/80 leading-relaxed max-w-md mx-auto mb-8">
                          {t.contact.form.success}
                        </p>

                        {/* Booking Summary Box styled like a receipt */}
                        <div className="bg-[#F5F5F0]/85 border border-black/5 rounded-[24px] p-6 text-left max-w-md mx-auto mb-8">
                          <h4 className="font-serif font-bold text-[#004D4D] text-sm mb-4 border-b border-black/5 pb-2 uppercase tracking-wider">
                            {lang === 'FR' ? 'Récapitulatif de votre demande' : 'Summary of your request'}
                          </h4>
                          <div className="space-y-2 text-sm text-[#2C3E50]/90">
                            <p><strong>{t.contact.form.name}:</strong> {formData.name}</p>
                            <p><strong>{t.contact.form.date}:</strong> {formData.date}</p>
                            <p><strong>{t.contact.form.time}:</strong> {formData.time || 'Non spécifié / Flexible'}</p>
                            <p><strong>{t.contact.form.guests}:</strong> {formData.guests}</p>
                            {formData.message && <p><strong>Message:</strong> {formData.message}</p>}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 max-w-sm mx-auto">
                          <a
                            href={generateWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-sm transition-all"
                          >
                            <MessageSquare className="w-4 h-4 fill-current" />
                            <span>{lang === 'FR' ? 'Confirmer via WhatsApp' : 'Confirm via WhatsApp'}</span>
                          </a>

                          <button
                            onClick={() => {
                              setFormSubmitted(false);
                              setFormData({ name: '', date: '', time: '', guests: '4', message: '' });
                            }}
                            className="text-[#2C3E50]/60 hover:text-[#006666] font-bold text-xs py-2 tracking-widest uppercase transition-colors cursor-pointer"
                          >
                            {lang === 'FR' ? "Faire une autre demande" : "Send another request"}
                          </button>
                        </div>

                      </motion.div>
                    )}

                  </div>
                </div>

                {/* DIRECT WHATSAPP & MAP COORDINATES COLUMN */}
                <div className="lg:col-span-5 space-y-8 text-left">
                  
                  {/* Direct Contact Card with Clean wave styling */}
                  <div className="bg-white rounded-[32px] border border-black/5 p-8 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#F5F5F0] rounded-full translate-x-8 -translate-y-8 z-0" />
                    
                    <div className="relative z-10">
                      <span className="text-[9px] font-bold text-[#006666] uppercase tracking-widest bg-[#F5F5F0] px-3.5 py-1.5 rounded-full">
                        {lang === 'FR' ? 'RÉPONSE EN 5 MIN' : 'REPLY IN 5 MINS'}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#004D4D] mt-6 mb-3">
                        {t.contact.direct.title}
                      </h3>
                      <p className="text-sm text-[#2C3E50]/80 leading-relaxed mb-6">
                        {t.contact.direct.desc}
                      </p>
                      
                      <a
                        href="https://wa.me/23055059321"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#006666] hover:bg-[#004D4D] text-white font-bold py-4 rounded-full text-center text-sm sm:text-base transition-all shadow-sm flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4 fill-current" />
                        <span>{t.contact.direct.cta}</span>
                      </a>
                    </div>
                  </div>

                  {/* Meeting Location details Card */}
                  <div className="bg-white rounded-[32px] border border-black/5 p-8 shadow-xl">
                    <div className="flex gap-4 items-start mb-4">
                      <div className="w-10 h-10 bg-[#F5F5F0] text-[#006666] rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-[#004D4D] text-lg leading-tight">
                          {t.contact.direct.locationTitle}
                        </h4>
                        <p className="text-[#006666] font-bold text-xs uppercase tracking-wider mt-0.5">Pointe aux Canonniers, Maurice</p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#2C3E50]/70 leading-relaxed mb-6">
                      {t.contact.direct.locationDesc}
                    </p>

                    {/* Minimalist vector mock map representation */}
                    <div className="rounded-[24px] border border-black/5 bg-[#F5F5F0] p-4 relative overflow-hidden">
                      <div className="h-32 bg-[#E0E7E9] rounded-[20px] flex flex-col items-center justify-center relative overflow-hidden border border-black/5">
                        <div className="absolute inset-0 bg-sky-100/30" />
                        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-amber-100/50" />
                        <div className="relative z-10 text-center px-4">
                          <MapPin className="w-8 h-8 text-[#006666] mx-auto animate-bounce" />
                          <span className="font-bold text-xs text-[#004D4D] block mt-1">Pointe aux Canonniers</span>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[10px]">
                        <span className="font-mono text-[#2C3E50]/50">Code: XHW3+Q48, Grand Baie, Maurice</span>
                        <a 
                          href="https://www.google.com/maps/search/?api=1&query=XHW3%2BQ48,+Grand+Baie,+Mauritius" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-[#006666] hover:text-[#004D4D] font-bold uppercase tracking-wider"
                        >
                          {lang === 'FR' ? "Google Maps ↗" : "Maps ↗"}
                        </a>
                      </div>
                    </div>

                  </div>

                </div>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-[#004D4D] text-[#E0E7E9] py-16 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
            
            {/* Logo block */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 text-white">
                <Anchor className="w-5 h-5 text-sky-300" />
                <span className="font-serif font-bold text-xl">Dolphin & Turtle Watch</span>
              </div>
              <p className="text-xs text-[#E0E7E9]/70 mt-3 max-w-sm leading-relaxed">
                {lang === 'FR' 
                  ? "Créateur de souvenirs inoubliables en mer de Maurice. Sorties privées, snorkeling d'exception." 
                  : "Creator of unforgettable marine memories in Mauritius. Private boat excursions & exceptional snorkeling."}
              </p>
            </div>

            {/* Quick footer navigation */}
            <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-semibold">
              {(['home', 'about', 'gallery', 'contact'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav[tab]}
                </button>
              ))}
            </div>

          </div>

          <div className="pt-8 text-xs text-[#E0E7E9]/50 text-center">
            <div>
              &copy; {new Date().getFullYear()} {t.footer.rights}
            </div>
          </div>

        </div>
      </footer>

      {/* GALLERY LIGHTROOM MODAL */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-10"
            onClick={() => setSelectedMedia(null)}
          >
            {/* Close Button */}
            <button 
              id="close-lightbox-btn"
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all cursor-pointer z-50"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div 
              initial={{ scale: 0.98, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 10 }}
              className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.type === 'video' ? (
                <video 
                  src={selectedMedia.src} 
                  controls 
                  autoPlay 
                  className="max-w-full max-h-[70vh] rounded-[32px] border-8 border-white shadow-2xl"
                />
              ) : (
                <img 
                  src={selectedMedia.src} 
                  alt={selectedMedia.caption}
                  className="max-w-full max-h-[70vh] object-contain rounded-[32px] border-8 border-white shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              )}
              
              {/* caption below */}
              <div className="mt-6 bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/10 text-center max-w-xl">
                <p className="text-white text-xs sm:text-sm font-semibold">
                  {selectedMedia.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING LANGUAGE TOGGLE - BOTTOM RIGHT */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center bg-white/80 backdrop-blur-md border border-black/10 p-1 rounded-full shadow-lg">
        <button
          id="lang-fr-btn-float"
          onClick={() => handleLangChange('FR')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider transition-all cursor-pointer ${
            lang === 'FR' 
              ? 'bg-[#006666] text-white shadow-xs' 
              : 'text-[#2C3E50]/60 hover:text-[#2C3E50]'
          }`}
        >
          FR
        </button>
        <button
          id="lang-en-btn-float"
          onClick={() => handleLangChange('EN')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider transition-all cursor-pointer ${
            lang === 'EN' 
              ? 'bg-[#006666] text-white shadow-xs' 
              : 'text-[#2C3E50]/60 hover:text-[#2C3E50]'
          }`}
        >
          EN
        </button>
      </div>

    </div>
  );
}
