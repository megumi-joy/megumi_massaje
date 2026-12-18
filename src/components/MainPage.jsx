import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/services';
import { LANGUAGES } from '../data/languages';
import ServiceSlider from './ServiceSlider';
import BookingModal from './BookingModal';
import { Calendar, Phone, MapPin, Info, CheckCircle, Smartphone } from 'lucide-react';

// Lazy load heavy components
// Note: We need to handle how FohowPage is routed in App.jsx, but here we can optimize internal modals if any.
// Actually, EventModal isn't imported here yet, it's inline or missing. 
// Let's assume UserDashboard might be heavy.

// The languages of the site, the same list as the landing (src/data/languages.js: Russian is hidden there), as one small
// select so the header fits a phone: four buttons plus the booking button were wider than a 390 px screen.
const LanguageSelector = () => {
    const { language, setLanguage } = useLanguage();
    return (
        <select
            aria-label="Language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="lang-select"
        >
            {LANGUAGES.filter((lang) => !lang.hidden || lang.code === language).map((lang) => (
                <option key={lang.code} value={lang.code}>{lang.code.toUpperCase()}</option>
            ))}
        </select>
    );
};

const AnimatedText = ({ text, className, style, delay = 0 }) => {
    const words = text.split(' ');

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.04 * i + delay },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", ...style }}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={className}
        >
            {words.map((word, index) => (
                <motion.span
                    variants={child}
                    style={{ marginRight: "0.5rem", display: "inline-block" }}
                    key={index}
                >
                    {word}
                </motion.span>
            ))}
        </motion.div>
    );
};

const MainPage = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [selectedService, setSelectedService] = useState(null);
    const [activeLocation, setActiveLocation] = useState('Sitges');
    const servicesData = SERVICES;
    
    
    
    
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    




    const whoWeAreRef = useRef(null);
    const treatmentsRef = useRef(null);
    const benefitsRef = useRef(null);
    const contactRef = useRef(null);
    const locationRef = useRef(null);

    const locations = {
        Sitges: {
            address: 'Sitges Center - Carrer de Sant Gaudenci',
            phone: '',  // the number to come from the owner (audit 18.12.2026); an empty phone is not shown
            map: ''
        },
        Murcia: {
            address: 'Murcia Center - Calle Mayor',
            phone: '',
            map: ''
        },
        Online: {
            address: 'Online Session (Zoom/WhatsApp)',
            phone: '',
            map: ''
        }
    };

    const handleBook = (service) => {
        setSelectedService(service);
        setIsBookingModalOpen(true);
    };

    const scrollToSection = (key) => {
        const refMap = {
            'Who We Are': whoWeAreRef,
            'Treatments': treatmentsRef,
            'Benefits': benefitsRef,
            'Contact': contactRef,
            'Location': locationRef
        };
        refMap[key]?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const scrollToMain = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="main-page">
            <header className="site-header" style={{
                padding: '0.9rem clamp(0.8rem, 4vw, 2rem)',
                gap: '0.6rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'rgba(26, 11, 46, 0.9)',
                backdropFilter: 'blur(10px)',
                position: 'sticky',
                top: 0,
                zIndex: 100,
                borderBottom: '1px solid rgba(255, 215, 0, 0.1)'
            }}>
                <h2
                    onClick={scrollToMain}
                    style={{ margin: 0, fontSize: 'clamp(1.1rem, 4.6vw, 1.5rem)', cursor: 'pointer', whiteSpace: 'nowrap' }}
                >
                    Megumi Massaje
                </h2>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <LanguageSelector />

                    <button
                        onClick={() => setIsBookingModalOpen(true)}
                        style={{
                            background: 'var(--color-accent)',
                            color: 'var(--color-bg-primary)',
                            padding: '0.7rem clamp(0.8rem, 3vw, 1.5rem)',
                            borderRadius: '50px',
                            whiteSpace: 'nowrap',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 0 15px var(--color-accent-glow)',
                            cursor: 'pointer'
                        }}
                    >
                        <Calendar size={18} aria-hidden="true" />
                        <span className="book-label">{t('Book Now', {
                            en: 'Book Now',
                            es: 'Reservar',
                            ru: 'Записаться',
                            ua: 'Записатися',
                            ca: 'Reservar'
                        })}</span>
                    </button>
                </div>
            </header>

            <main className="container" style={{ paddingBottom: '4rem' }}>

                    {/* Core Services Section */}
                    <motion.section
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ padding: '4rem 0' }}
                    >
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '2rem',
                            padding: '0 1rem'
                        }}>
                            {[
                                {
                                    title: { en: 'Massage', es: 'Masajes', ru: 'Массаж', ua: 'Масаж', ca: 'Masatges' },
                                    image: `${import.meta.env.BASE_URL}img/photo-1544161515-4ab6ce6db874.jpg`,
                                    action: () => treatmentsRef.current?.scrollIntoView({ behavior: 'smooth' }),
                                    btnText: { en: 'Book Session', es: 'Reservar Sesión', ru: 'Записаться', ua: 'Записатися', ca: 'Reservar Sessió' }
                                },
                                {
                                    title: { en: 'Fohow Bioenergy', es: 'Bioenergía Fohow', ru: 'Fohow Биоэнергия', ua: 'Fohow Біоенергія', ca: 'Bioenergia Fohow' },
                                    image: `${import.meta.env.BASE_URL}img/photo-1515377905703-c4788e51af15.jpg`,
                                    action: () => {
                                        const fohowService = servicesData.fohow?.items?.[0] || { id: 'fohow-bioenergy', name: { en: 'Bioenergy Massage' } };
                                        handleBook(fohowService);
                                    },
                                    btnText: { en: 'Book Fohow', es: 'Reservar Fohow', ru: 'Записаться', ua: 'Записатися', ca: 'Reservar Fohow' }
                                },
                                {
                                    title: { en: 'Manicure', es: 'Manicura', ru: 'Маникюр', ua: 'Манікюр', ca: 'Manicura' },
                                    image: `${import.meta.env.BASE_URL}img/photo-1610992015732-2449b76344bc.jpg`,
                                    action: () => {
                                        const manicureService = servicesData.manicure?.items?.[0] || { id: 'manicure-classic', name: { en: 'Classic Manicure' } };
                                        handleBook(manicureService);
                                    },
                                    btnText: { en: 'Book Manicure', es: 'Reservar Manicura', ru: 'Записаться', ua: 'Записатися', ca: 'Reservar Manicura' }
                                }
                            ].map((service, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -10 }}
                                    style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: '24px',
                                        overflow: 'hidden',
                                        border: '1px solid rgba(255,215,0,0.1)',
                                        display: 'flex',
                                        flexDirection: 'column'
                                    }}
                                >
                                    <div style={{
                                        height: '200px',
                                        backgroundImage: `url(${service.image})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }} />
                                    <div style={{ padding: '1.5rem', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{t(service.title)}</h3>
                                        <button
                                            onClick={service.action}
                                            style={{
                                                marginTop: 'auto',
                                                padding: '0.8rem 1.5rem',
                                                background: 'var(--color-accent)',
                                                color: 'var(--color-bg-primary)',
                                                border: 'none',
                                                borderRadius: '50px',
                                                fontWeight: 'bold',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            {t(service.btnText)}
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    {/* UNESCO Highlight */}
                    <motion.section
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        style={{
                            padding: '2rem',
                            margin: '2rem 0',
                            background: 'rgba(255, 215, 0, 0.05)',
                            border: '1px solid var(--color-accent)',
                            borderRadius: '16px',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1rem'
                        }}
                    >
                        <div style={{ color: 'var(--color-accent)', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '2px' }}>
                            {t('UNESCO Heritage').toUpperCase()}
                        </div>
                        <p style={{ margin: 0, fontSize: '1.2rem', fontStyle: 'italic' }}>
                            {t('Thai Traditional Massage was added to the UNESCO Intangible Cultural Heritage list in December 2019.', {
                                en: 'Thai Traditional Massage was added to the UNESCO Intangible Cultural Heritage list in December 2019.',
                                es: 'El masaje tradicional tailandés se agregó a la lista del patrimonio cultural de la UNESCO en diciembre de 2019.',
                                ru: 'Традиционный тайский массаж был включен в список нематериального культурного наследия ЮНЕСКО в декабре 2019 года.',
                                ua: 'Традиційний тайський масаж був внесений до списку нематеріальної культурної спадщини ЮНЕСКО в грудні 2019 року.',
                                ca: 'El massatge tradicional tailandès es va afegir a la llista del patrimoni cultural de la UNESCO al desembre de 2019.',
                                va: 'El massatge tradicional tailandès es va afegir a la llista del patrimoni cultural de la UNESCO al desembre de 2019.'
                            })}
                        </p>
                    </motion.section>

                    {/* Mind, Body, Soul Grid Section */}
                    <motion.section
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        style={{
                            height: '600px',
                            margin: '4rem 0',
                            borderRadius: '24px',
                            overflow: 'hidden',
                            position: 'relative',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${import.meta.env.BASE_URL}img/photo-1441974231531-c6227db76b6e.jpg)`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <h2 style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center', padding: '0 1rem' }}>
                            <AnimatedText text={t('Harmonizing Mind, Body, and Soul')} />
                        </h2>

                        <div className="quick-links" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '1rem',
                            width: '90%',
                            maxWidth: '800px'
                        }}>
                            {[
                                { key: 'Who We Are', delay: 0.1 },
                                { key: 'Treatments', delay: 0.2 },
                                { key: 'Benefits', delay: 0.3 },
                                { key: 'Contact', delay: 0.4 },
                                { key: 'Location', delay: 0.5 }
                            ].map((item, i) => (
                                <motion.button
                                    key={item.key}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: item.delay }}
                                    whileHover={{ scale: 1.05, background: 'var(--color-accent)', color: 'var(--color-bg-primary)' }}
                                    onClick={() => scrollToSection(item.key)}
                                    className="quick-link"
                                    style={{
                                        gridColumn: i === 3 ? 'span 1.5' : i === 4 ? 'span 1.5' : 'auto',
                                        padding: '1.5rem',
                                        background: 'rgba(139, 154, 71, 0.8)',
                                        border: 'none',
                                        borderRadius: '8px',
                                        color: 'white',
                                        fontSize: '1.2rem',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        backdropFilter: 'blur(5px)',
                                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                                    }}
                                >
                                    {t(item.key, {
                                        en: item.key,
                                        es: item.key === 'Who We Are' ? 'Quiénes Somos' :
                                            item.key === 'Treatments' ? 'Tratamientos' :
                                                item.key === 'Benefits' ? 'Beneficios' :
                                                    item.key === 'Contact' ? 'Contacto' :
                                                        'Ubicación'
                                    })}
                                </motion.button>
                            ))}
                        </div>
                    </motion.section>

                    {/* Who We Are Section */}
                    <motion.section
                        ref={whoWeAreRef}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ padding: '4rem 0', textAlign: 'center' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
                            <Info size={40} color="var(--color-accent)" />
                        </div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{t('Who We Are')}</h2>
                        <p style={{
                            fontSize: '1.2rem',
                            lineHeight: '1.8',
                            color: 'var(--color-text-secondary)',
                            maxWidth: '800px',
                            margin: '0 auto'
                        }}>
                            {t('WhoWeAreContent')}
                        </p>
                    </motion.section>

                    {/* Benefits Section */}
                    <motion.section
                        ref={benefitsRef}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            padding: '4rem 2rem',
                            background: 'rgba(139, 154, 71, 0.1)',
                            borderRadius: '24px',
                            margin: '4rem 0'
                        }}
                    >
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
                            {t('Benefits')}
                        </h2>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                            gap: '2rem'
                        }}>
                            {t('BenefitsContent').split('\n').map((benefit, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '1rem',
                                        background: 'var(--color-bg-secondary)',
                                        padding: '1.5rem',
                                        borderRadius: '12px'
                                    }}
                                >
                                    <CheckCircle size={24} color="var(--color-nature-green)" style={{ flexShrink: 0 }} />
                                    <span style={{ fontSize: '1.1rem' }}>{benefit.replace('• ', '')}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.section>

                    <div ref={treatmentsRef} />

                    {/* Fohow Special Section */}
                    <motion.section
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        style={{
                            padding: '4rem 2rem',
                            background: 'linear-gradient(135deg, var(--color-bg-secondary) 0%, #2d3e2d 100%)',
                            borderRadius: '24px',
                            margin: '4rem 0',
                            border: '1px solid var(--color-nature-green)',
                            textAlign: 'center'
                        }}
                    >
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-nature-green)' }}>
                            {t({ en: 'Fohow Bioenergy Therapy', es: 'Terapia de bioenergía Fohow', ru: 'Биоэнергетическая терапия Fohow', ua: 'Біоенергетична терапія Fohow', ca: 'Teràpia de bioenergia Fohow', va: 'Teràpia de bioenergia Fohow' })}
                        </h2>
                        <p style={{
                            fontSize: '1.2rem',
                            lineHeight: '1.8',
                            color: 'var(--color-text-primary)',
                            maxWidth: '800px',
                            margin: '0 auto'
                        }}>
                            {t('FohowContent')}
                        </p>
                        <button
                            onClick={() => navigate('/fohow')}
                            style={{
                                marginTop: '2rem',
                                padding: '0.8rem 2rem',
                                background: 'transparent',
                                border: '1px solid var(--color-nature-green)',
                                color: 'var(--color-nature-green)',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = 'var(--color-nature-green)';
                                e.target.style.color = 'var(--color-bg-primary)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'transparent';
                                e.target.style.color = 'var(--color-nature-green)';
                            }}
                        >
                            {t('Learn More', { en: 'Learn More', es: 'Saber Más', ru: 'Подробнее', ua: 'Детальніше', ca: 'Saber Més' })}
                        </button>
                    </motion.section>

                    <div ref={treatmentsRef} />



                    

                    {/* Services Sections - Now as Sliders */}
                    {Object.entries(servicesData).map(([key, category], index) => (
                        <motion.section
                            key={key}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            style={{ marginBottom: '4rem' }}
                        >
                            <h2 style={{
                                borderBottom: '2px solid var(--color-bg-secondary)',
                                paddingBottom: '0.5rem',
                                display: 'inline-block',
                                marginBottom: '2rem'
                            }}>
                                <AnimatedText text={t(category.title)} />
                            </h2>

                            <ServiceSlider
                                services={category.items}
                                onSelect={handleBook}
                            />
                        </motion.section>
                    ))}

                    {/* Inline Booking Removed: strictly using Modal now */}

                    {/* Location Selector Section */}
                    <motion.section
                        ref={locationRef}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ padding: '4rem 0' }}
                    >
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
                            {t('Location')}
                        </h2>

                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                            {Object.keys(locations).map(loc => (
                                <button
                                    key={loc}
                                    onClick={() => setActiveLocation(loc)}
                                    style={{
                                        padding: '0.8rem 2rem',
                                        borderRadius: '50px',
                                        background: activeLocation === loc ? 'var(--color-accent)' : 'rgba(255,255,255,0.05)',
                                        color: activeLocation === loc ? 'var(--color-bg-primary)' : 'var(--color-text-primary)',
                                        border: '1px solid var(--color-accent)',
                                        fontWeight: 'bold',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    {loc}
                                </button>
                            ))}
                        </div>

                        <div style={{
                            background: 'var(--color-bg-secondary)',
                            padding: '2rem',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1rem',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                        }}>
                            <div style={{ width: '100%', height: '300px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--color-accent)', position: 'relative' }}>
                                <img
                                    src={`${import.meta.env.BASE_URL}img/photo-1524661135-423995f22d0b.jpg`}
                                    alt="Map Location"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)' }}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    textAlign: 'center'
                                }}>
                                    <h3 style={{ marginBottom: '1rem', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>{t('View on Google Maps')}</h3>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locations[activeLocation].address)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            background: 'var(--color-accent)',
                                            color: 'var(--color-bg-primary)',
                                            padding: '0.8rem 1.5rem',
                                            borderRadius: '50px',
                                            textDecoration: 'none',
                                            fontWeight: 'bold',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: '0.5rem'
                                        }}
                                    >
                                        <MapPin size={18} />
                                        {t('Open Map')}
                                    </a>
                                </div>
                            </div>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locations[activeLocation].address)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'var(--color-accent)', textDecoration: 'underline' }}
                            >
                                Open in Google Maps
                            </a>
                            <h3 style={{ margin: 0 }}>{activeLocation}</h3>
                            <p style={{ textAlign: 'center', maxWidth: '400px', fontSize: '1.1rem' }}>
                                {locations[activeLocation].address}
                            </p>
                            {locations[activeLocation].phone && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-accent)' }}>
                                    <Smartphone size={18} />
                                    <strong>{locations[activeLocation].phone}</strong>
                                </div>
                            )}
                        </div>
                    </motion.section>


                    {/* Events Link Section */}
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>{t('Join Our Community', { en: 'Join Our Community', es: 'Únete a nuestra Comunidad', ru: 'Присоединяйтесь к нам', ua: 'Приєднуйтесь до нас', ca: 'Uneix-te a la nostra Comunitat' })}</h3>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => navigate('/events')}
                                style={{
                                    padding: '0.8rem 2rem',
                                    background: 'transparent',
                                    border: '1px solid var(--color-accent)',
                                    color: 'var(--color-accent)',
                                    borderRadius: '50px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                {t('Events & Workshops', { en: 'Events & Workshops', es: 'Eventos y Talleres', ru: 'События и Семинары', ua: 'Події та Семінари', ca: 'Esdeveniments i Tallers' })} →
                            </button>
                            <button
                                onClick={() => navigate('/partners')}
                                style={{
                                    padding: '0.8rem 2rem',
                                    background: 'rgba(255,215,0,0.05)',
                                    border: '1px solid rgba(255,215,0,0.3)',
                                    color: 'var(--color-accent)',
                                    borderRadius: '50px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                {t('Our Friends & Partners', { en: 'Our Friends & Partners', es: 'Nuestros Amigos y Socios', ru: 'Наши Друзья и Партнеры', ua: 'Наші Друзі та Партнери', ca: 'Els Nostres Amics i Socis' })} →
                            </button>
                        </div>
                    </div>

                </main>
            {/* Footer */}
            <footer ref={contactRef} style={{
                background: 'var(--color-bg-secondary)',
                padding: '4rem 2rem',
                textAlign: 'center',
                color: 'var(--color-text-secondary)',
                borderTop: '1px solid rgba(255,215,0,0.1)'
            }}>
                <h2 style={{ marginBottom: '1.5rem' }}>Megumi Massaje</h2>
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{t('Harmonizing Mind, Body, and Soul')}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                        {locations['Sitges'].phone && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Phone size={20} /> {locations['Sitges'].phone}
                            </div>
                        )}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MapPin size={20} /> Sitges • Murcia
                        </div>
                    </div>
                </div>
                <p style={{ marginTop: '2rem', opacity: 0.6 }}>&copy; {new Date().getFullYear()} Megumi Massaje. All rights reserved.</p>
            </footer>
            {/* Back to Top Button */}
            <AnimatePresence>
                {!selectedService && (
                    <motion.button className="to-top" aria-label="↑"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={scrollToMain}
                        style={{
                            position: 'fixed',
                            bottom: '2rem',
                            right: '2rem',
                            background: 'var(--color-accent)',
                            color: 'var(--color-bg-primary)',
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            border: 'none',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                            zIndex: 90
                        }}
                    >
                        <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>↑</span>
                    </motion.button>
                )}
            </AnimatePresence>
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                preSelectedService={selectedService}
            />
        </div>
    );
};

export default MainPage;
// Force re-deploy
