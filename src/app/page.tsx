'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Phone, PhoneCall, Stethoscope, Syringe, AlertTriangle,
  ShieldCheck, HeartPulse, Scissors, MapPin, Mail,
  Instagram, Clock, ChevronRight, Menu, X, MessageCircle,
  ArrowRight, Sparkles, Star
} from 'lucide-react';
import styles from './page.module.css';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } }
  };

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <>
      {/* ── Top Bar ── */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContent}`}>
          <div className={styles.topBarItem}>
            <Clock size={14} />
            <span>Abierto 24 horas – Todos los días</span>
          </div>
          <div className={styles.topBarItem}>
            <MapPin size={14} />
            <span>Av. La Fontana 1135, La Molina</span>
          </div>
          <a href="https://wa.me/51962773428" target="_blank" rel="noreferrer" className={styles.topBarCta}>
            <MessageCircle size={14} />
            <span>+51 962 773 428</span>
          </a>
        </div>
      </div>

      {/* ── Header ── */}
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.headerInner}>
          <div className={`container ${styles.headerContainer}`}>
            <a href="#" className={styles.logo}>
              <Image src="/sparvetlogo.jpg" alt="SparVet" width={44} height={44} className={styles.logoImg} />
              SparVet
            </a>

            <nav className={styles.navLinks}>
              <a href="#servicios">Servicios</a>
              <a href="#promos">Promociones</a>
              <a href="#ubicacion">Ubicación</a>
            </nav>

            <a
              href="https://wa.me/51962773428"
              target="_blank"
              rel="noreferrer"
              className={`btn btn-primary ${styles.navCta}`}
              style={{ padding: '12px 24px', fontSize: '0.9rem' }}
            >
              <Phone size={16} /> Agendar Cita
            </a>

            <button className={styles.mobileMenuBtn} onClick={() => setIsMenuOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={styles.mobileMenu}
          >
            <div className={styles.mobileMenuContent}>
              <button className={styles.closeMenuBtn} onClick={() => setIsMenuOpen(false)}>
                <X size={32} />
              </button>
              <nav className={styles.mobileNavLinks}>
                <a href="#servicios" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Servicios</a>
                <a href="#promos" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Promociones</a>
                <a href="#ubicacion" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>Ubicación</a>
              </nav>
              <a href="https://wa.me/51962773428" target="_blank" rel="noreferrer"
                className="btn btn-primary btn-large"
                style={{ marginTop: '40px', width: '100%', justifyContent: 'center' }}
              >
                <AlertTriangle size={20} /> Emergencias 24/7
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* ══════════════════════════════════
            HERO
        ══════════════════════════════════ */}
        <section className={styles.hero}>
          <div className={`container ${styles.heroContainer}`}>
            {/* Blurs */}
            <div className={styles.heroGlob1} />
            <div className={styles.heroGlob2} />

            <motion.div
              className={styles.heroContent}
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div variants={fadeUp} className={styles.heroBadge}>
                <ShieldCheck size={16} /> Clínica Veterinaria Confiable
              </motion.div>

              <motion.h1 variants={fadeUp} className={styles.heroTitle}>
                Veterinaria{' '}
                <span className={styles.heroHighlight}>24 horas</span>
                <br />en La Molina
              </motion.h1>

              <motion.p variants={fadeUp} className={styles.heroDesc}>
                Consultas, vacunas y emergencias. Atención también en feriados, con el profesionalismo que tu mascota merece.
              </motion.p>

              <motion.p variants={fadeUp} className={styles.heroTagline}>
                &ldquo;Huellas sanas, huellas felices.&rdquo;
              </motion.p>

              <motion.div variants={fadeUp} className={styles.heroCtas}>
                <a
                  href="https://wa.me/51962773428"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-large"
                >
                  <Phone size={20} /> WhatsApp Emergencias
                </a>
                <a href="tel:013105503" className="btn btn-outline btn-large">
                  <PhoneCall size={20} /> (01) 310-5503
                </a>
              </motion.div>

              <motion.div variants={fadeUp} className={styles.heroTrust}>
                <div className={styles.heroTrustItem}>
                  <span className={styles.heroTrustIcon}><Clock size={18} /></span>
                  24 horas, 7 días
                </div>
                <div className={styles.heroTrustItem}>
                  <span className={styles.heroTrustIcon}><MapPin size={18} /></span>
                  Av. La Fontana 1135
                </div>
                <div className={styles.heroTrustItem}>
                  <span className={styles.heroTrustIcon}><Star size={18} /></span>
                  Incluye feriados
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.heroImage}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div className={styles.heroImageWrapper}>
                <img
                  src="https://images.unsplash.com/photo-1599443015574-be5fe8a05783?q=80&w=2670&auto=format&fit=crop"
                  alt="Veterinario revisando un perro amigable"
                />
              </div>

              {/* Floating badge 1 */}
              <motion.div
                className={styles.floatingBadge1}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className={styles.floatingBadgeIcon1}>
                  <AlertTriangle size={20} />
                </div>
                <div>
                  <div className={styles.floatingBadgeLabel}>Emergencias</div>
                  <div className={styles.floatingBadgeValue}>Disponibles 24/7</div>
                </div>
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                className={styles.floatingBadge2}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
              >
                <div className={styles.floatingBadgeIcon2}>
                  <HeartPulse size={20} />
                </div>
                <div>
                  <div className={styles.floatingBadgeLabel}>Medicina</div>
                  <div className={styles.floatingBadgeValue}>Especializada</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════
            TRUST STRIP
        ══════════════════════════════════ */}
        <div className={styles.trustStrip}>
          <motion.div
            className={`container ${styles.trustContainer}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              { icon: Clock, text: 'Atención 24 horas' },
              { icon: ShieldCheck, text: 'Veterinarios calificados' },
              { icon: HeartPulse, text: 'Equipos modernos' },
              { icon: Sparkles, text: 'Grooming premium' },
              { icon: MapPin, text: 'La Molina' },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} className={styles.trustItem}>
                <div className={styles.trustIcon}><item.icon size={18} /></div>
                {item.text}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ══════════════════════════════════
            SERVICES
        ══════════════════════════════════ */}
        <section id="servicios" className={`section ${styles.servicesSection}`}>
          <div className="container">
            <motion.div
              className="section-header"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="section-label">
                <Stethoscope size={16} /> Nuestros Servicios
              </motion.div>
              <motion.h2 variants={fadeUp} className="section-title">
                Cuidado integral para tu mascota
              </motion.h2>
              <motion.p variants={fadeUp} className="section-subtitle">
                SparVet es tu clínica veterinaria en La Molina con atención las 24 horas. Consultas, vacunas, emergencias y medicina preventiva.
              </motion.p>
            </motion.div>

            <motion.div
              className={styles.servicesGrid}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={stagger}
            >
              {[
                { title: 'Emergencias 24h', icon: AlertTriangle, desc: 'Atención inmediata ante cualquier urgencia. Tu mascota no puede esperar, nosotros tampoco.' },
                { title: 'Consultas', icon: Stethoscope, desc: 'Evaluación general y diagnóstico preciso con los mejores profesionales veterinarios.' },
                { title: 'Vacunación', icon: Syringe, desc: 'Protección contra las principales enfermedades con un calendario de vacunas actualizado.' },
                { title: 'Medicina Preventiva', icon: ShieldCheck, desc: 'Chequeos regulares para mantener la salud óptima de tu mejor amigo.' },
                { title: 'Medicina Especializada', icon: HeartPulse, desc: 'Tratamientos específicos, cirugía y cuidados intensivos con equipamiento moderno.' },
                { title: 'Grooming / Baño Spa', icon: Scissors, desc: 'Estética y cuidado de la piel y pelaje. Dale el relajo que tu mascota merece.' }
              ].map((srv, idx) => (
                <motion.div key={idx} variants={fadeUp} className={styles.serviceCard}>
                  <div className={styles.serviceIcon}>
                    <srv.icon size={28} />
                  </div>
                  <h3 className={styles.serviceTitle}>{srv.title}</h3>
                  <p className={styles.serviceDesc}>{srv.desc}</p>
                  <a href="https://wa.me/51962773428" target="_blank" rel="noreferrer" className={styles.serviceLink}>
                    Consultar <ChevronRight size={16} />
                  </a>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════
            PROMOS
        ══════════════════════════════════ */}
        <section id="promos" className={`section ${styles.promosSection}`}>
          <div className="container">
            <motion.div
              className={`section-header ${styles.promosHeader}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <div>
                <motion.div variants={fadeUp} className="section-label">
                  <Sparkles size={16} /> Promociones Especiales
                </motion.div>
                <motion.h2 variants={fadeUp} className="section-title">
                  Aprovecha nuestras campañas
                </motion.h2>
              </div>
              <motion.div variants={fadeUp}>
                <a
                  href="https://wa.me/51962773428"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Consultar Validez <ArrowRight size={16} />
                </a>
              </motion.div>
            </motion.div>

            <div className={styles.promosGrid}>
              <motion.div
                className={styles.promoCardLight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
              >
                <div className={styles.promoDecor} style={{ background: 'var(--primary)' }} />
                <div className={styles.promoTagLight}>Promoción</div>
                <h3 className={styles.promoTitle}>Profilaxis Dental</h3>
                <div className={styles.promoPrice}>
                  <span className={styles.promoPriceLabel}>desde</span>
                  <span className={styles.promoPriceValue}>S/ 200</span>
                </div>
                <p className={styles.promoDesc}>
                  Limpieza dental profunda para mantener a tu mascota libre de sarro, mal aliento y enfermedades periodontales.
                </p>
                <a
                  href="https://wa.me/51962773428?text=Hola,%20quisiera%20información%20sobre%20la%20promo%20de%20Profilaxis"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.promoBtnDark}
                >
                  Reservar Limpieza
                </a>
              </motion.div>

              <motion.div
                className={styles.promoCardDark}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
              >
                <div className={styles.promoDecor} style={{ background: 'rgba(255,255,255,0.15)' }} />
                <div className={styles.promoTagDark}>Por Temporada</div>
                <h3 className={styles.promoTitle}>Baño Spa</h3>
                <div className={styles.promoPrice}>
                  <span className={styles.promoPriceLabel} style={{ color: 'var(--beige)' }}>Consulta promociones</span>
                </div>
                <p className={styles.promoDesc}>
                  Dale a tu mascota el cuidado estético que se merece. Un día de relajo, limpieza y mucho cariño con productos premium.
                </p>
                <a
                  href="https://wa.me/51962773428?text=Hola,%20quisiera%20saber%20el%20precio%20del%20Baño%20Spa"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.promoBtnPrimary}
                >
                  Agendar Baño
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════
            EMERGENCY CTA
        ══════════════════════════════════ */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaGlob1} />
          <div className={styles.ctaGlob2} />
          <motion.div
            className={`container ${styles.ctaContent}`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2 variants={fadeUp} className={styles.ctaTitle}>
              ¿Emergencia?
            </motion.h2>
            <motion.p variants={fadeUp} className={styles.ctaDesc}>
              Escríbenos por WhatsApp o llámanos. Estamos disponibles 24/7, incluso feriados.
            </motion.p>
            <motion.div variants={fadeUp} className={styles.ctaButtons}>
              <a href="https://wa.me/51962773428" target="_blank" rel="noreferrer"
                className="btn btn-large"
                style={{ background: 'white', color: 'var(--primary)', fontWeight: 800, boxShadow: '0 16px 48px rgba(0,0,0,0.15)' }}
              >
                <Phone size={22} /> +51 962 773 428
              </a>
              <a href="tel:013105503" className="btn btn-glass btn-large">
                <PhoneCall size={22} /> (01) 310-5503
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════
            MAP SECTION
        ══════════════════════════════════ */}
        <section id="ubicacion" className={styles.mapSection}>
          <div className="container">
            <motion.div
              className="section-header"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="section-label">
                <MapPin size={16} /> Encuéntranos
              </motion.div>
              <motion.h2 variants={fadeUp} className="section-title">
                Visítanos en La Molina
              </motion.h2>
              <motion.p variants={fadeUp} className="section-subtitle">
                Av. La Fontana 1135, La Molina, Lima, Perú. Abierto 24 horas, todos los días.
              </motion.p>
            </motion.div>

            <motion.div
              className={styles.mapWrapper}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.2!2d-76.93!3d-12.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAv.+La+Fontana+1135%2C+La+Molina!5e0!3m2!1ses!2spe!4v1680000000000!5m2!1ses!2spe"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SparVet - Ubicación"
              />
              <div className={styles.mapOverlay}>
                <div className={styles.mapCard}>
                  <div className={styles.mapCardIcon}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className={styles.mapCardTitle}>SparVet Clínica Veterinaria</h4>
                    <p className={styles.mapCardAddress}>Av. La Fontana 1135, La Molina</p>
                    <div className={styles.mapCardBadge}>
                      <Clock size={12} /> Abierto ahora — 24 horas
                    </div>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=Av.+La+Fontana+1135,+La+Molina,+Lima,+Peru"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Cómo llegar <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════
          FOOTER
      ══════════════════════════════════ */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            {/* Brand */}
            <div className={styles.footerBrand}>
              <div className={styles.footerLogo}>
                <Image src="/sparvetlogo.jpg" alt="SparVet" width={40} height={40} style={{ borderRadius: '10px' }} />
                SparVet
              </div>
              <p className={styles.footerText}>
                Huellas sanas, huellas felices. Cuidamos a tu mejor amigo con el amor y profesionalismo que merece.
              </p>
              <div className={styles.footerSocial}>
                <a href="https://instagram.com/sparvet.pe" target="_blank" rel="noreferrer" className={styles.footerSocialLink}>
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className={styles.footerHeading}>Contacto</h4>
              <ul className={styles.footerContactList}>
                <li>
                  <a href="tel:013105503" className={styles.footerContactItem}>
                    <span className={styles.footerContactIcon}><PhoneCall size={18} /></span>
                    (01) 310-5503
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/51962773428" target="_blank" rel="noreferrer" className={styles.footerContactItem}>
                    <span className={styles.footerContactIcon}><Phone size={18} /></span>
                    +51 962 773 428
                  </a>
                </li>
                <li>
                  <a href="mailto:sparvetsac@gmail.com" className={styles.footerContactItem}>
                    <span className={styles.footerContactIcon}><Mail size={18} /></span>
                    sparvetsac@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div className={styles.footerLocation}>
              <div className={styles.footerLocationHeader}>
                <div className={styles.footerLocationIcon}>
                  <MapPin size={22} />
                </div>
                <div>
                  <div className={styles.footerLocationTitle}>Sede Principal</div>
                  <div className={styles.footerLocationAddress}>Av. La Fontana 1135, La Molina</div>
                </div>
              </div>
              <p className={styles.footerLocationDetails}>Lima, Perú</p>
              <div className={styles.footerHoursBadge}>
                <Clock size={14} /> Abierto 24 horas
              </div>
              <br />
              <a
                href="https://maps.google.com/?q=Av.+La+Fontana+1135,+La+Molina,+Lima,+Peru"
                target="_blank"
                rel="noreferrer"
                className={styles.footerLocationBtn}
              >
                <MapPin size={16} /> Cómo llegar
              </a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <p>© {new Date().getFullYear()} SparVet SAC. Todos los derechos reservados.</p>
            <p className={styles.footerKurogrid}>Desarrollado por <a href="https://kurogrid.com" target="_blank" rel="noreferrer">Kurogrid</a></p>
          </div>
        </div>
      </footer>

      {/* ── Floating WhatsApp ── */}
      <a
        href="https://wa.me/51962773428"
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Escríbenos por WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* ── Floating Kurogrid Demo Banner ── */}
      <motion.div
        className={styles.demoBanner}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className={styles.demoBannerDot} />
        <span>Demo desarrollada por</span>
        <a href="https://kurogrid.com" target="_blank" rel="noreferrer" className={styles.demoBannerBrand}>
          Kurogrid
        </a>
      </motion.div>
    </>
  );
}
