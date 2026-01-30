import { useState, useEffect, useRef, useCallback } from 'react'
import {
  GraduationCap, Users, FileText, BarChart3, Bell, Smartphone,
  Shield, Zap, Globe, Clock, CheckCircle2, ArrowRight, ChevronDown,
  Database, Server, Monitor, Layers, Lock, Headphones, MapPin,
  Settings, Award, TrendingUp, Eye, Target, Calendar, DollarSign,
  Menu, X, Star, Quote, Building2, UserCheck, BookOpen, Mail, Phone,
  ChevronRight, Play, AlertTriangle, XCircle, Search, Shuffle
} from 'lucide-react'
import './App.css'

/* ──────────────────── Scroll Animation Hook ──────────────────── */
function useScrollAnimation() {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    const current = ref.current
    if (current) observer.observe(current)
    return () => { if (current) observer.unobserve(current) }
  }, [])

  return [ref, isVisible]
}

/* ──────────────────── Animated Counter ──────────────────── */
function AnimatedCounter({ end, suffix = '', prefix = '', duration = 2000, decimals = 0 }) {
  const [count, setCount] = useState(0)
  const [ref, isVisible] = useScrollAnimation()
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return
    hasAnimated.current = true
    const startTime = Date.now()
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(eased * end)
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [isVisible, end, duration])

  return (
    <span ref={ref}>
      {prefix}{decimals > 0 ? count.toFixed(decimals) : Math.round(count)}{suffix}
    </span>
  )
}

/* ──────────────────── Section Wrapper ──────────────────── */
function Section({ children, className = '', id, dark = false }) {
  const [ref, isVisible] = useScrollAnimation()
  return (
    <section
      ref={ref}
      id={id}
      className={`section ${className} ${dark ? 'section--dark' : ''} ${isVisible ? 'section--visible' : ''}`}
    >
      {children}
    </section>
  )
}

/* ──────────────────── Main App ──────────────────── */
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activePhase, setActivePhase] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  const navLinks = [
    { id: 'probleme', label: 'Problématique' },
    { id: 'solution', label: 'Solution' },
    { id: 'fonctionnalites', label: 'Fonctionnalités' },
    { id: 'benefices', label: 'Bénéfices' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'planning', label: 'Planning' },
    { id: 'equipe', label: 'Équipe' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <div className="app">
      {/* ═══════════════ NAVBAR ═══════════════ */}
      <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <div className="navbar__brand" onClick={() => scrollTo('hero')}>
            <div className="navbar__logo">
              <GraduationCap size={28} />
            </div>
            <span className="navbar__title">GCAE</span>
          </div>

          <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
            {navLinks.map(link => (
              <button key={link.id} className="navbar__link" onClick={() => scrollTo(link.id)}>
                {link.label}
              </button>
            ))}
          </div>

          <button className="navbar__toggle" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ═══════════════ HERO ═══════════════ */}
      <header className="hero" id="hero">
        <div className="hero__bg">
          <div className="hero__grid" />
          <div className="hero__glow hero__glow--1" />
          <div className="hero__glow hero__glow--2" />
        </div>
        <div className="container hero__content">
          <div className="hero__badge">
            <Building2 size={16} />
            Ministere de l'Education Nationale et de la Formation Professionnelle
          </div>
          <h1 className="hero__title">
            Modernisez la gestion<br />
            <span className="hero__title--accent">de vos enseignants</span>
          </h1>
          <p className="hero__subtitle">
            GCAE - Une solution integree pour centraliser, optimiser et digitaliser
            la gestion des carrieres et affectations des enseignants de Djibouti.
          </p>
          <div className="hero__actions">
            <button className="btn btn--primary btn--lg" onClick={() => scrollTo('solution')}>
              Decouvrir la solution
              <ArrowRight size={20} />
            </button>
            <button className="btn btn--outline btn--lg" onClick={() => scrollTo('fonctionnalites')}>
              Voir les fonctionnalites
            </button>
          </div>
          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-value">
                <AnimatedCounter end={99.5} suffix="%" decimals={1} />
              </span>
              <span className="hero__stat-label">Disponibilite garantie</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">
                {'<'}<AnimatedCounter end={2} suffix="s" />
              </span>
              <span className="hero__stat-label">Temps de chargement</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">
                <AnimatedCounter end={3} suffix=" roles" />
              </span>
              <span className="hero__stat-label">Profils utilisateurs</span>
            </div>
            <div className="hero__stat">
              <span className="hero__stat-value">
                <AnimatedCounter end={24} suffix="/7" />
              </span>
              <span className="hero__stat-label">Accessibilite</span>
            </div>
          </div>
        </div>
        <div className="hero__scroll" onClick={() => scrollTo('probleme')}>
          <ChevronDown size={24} />
        </div>
      </header>

      {/* ═══════════════ PROBLEME ═══════════════ */}
      <Section id="probleme" className="probleme">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Constat</span>
            <h2 className="section-title">Les defis actuels du ministere</h2>
            <p className="section-desc">
              La gestion des enseignants repose encore sur des processus manuels et fragmentes,
              entrainant des inefficacites qui impactent l'ensemble du systeme educatif.
            </p>
          </div>
          <div className="probleme__grid">
            {[
              {
                icon: <FileText size={32} />,
                title: "Gestion dispersee",
                desc: "Dossiers papier eparpilles entre services, risques de perte et doublons d'informations critiques.",
                color: "#e74c3c"
              },
              {
                icon: <Eye size={32} />,
                title: "Manque de transparence",
                desc: "Processus d'affectation opaques generant frustration et sentiment d'inequite chez les enseignants.",
                color: "#e67e22"
              },
              {
                icon: <Search size={32} />,
                title: "Suivi difficile",
                desc: "Impossible de retracer facilement l'historique de carriere, les promotions et les formations.",
                color: "#f39c12"
              },
              {
                icon: <XCircle size={32} />,
                title: "Communication inefficace",
                desc: "Information lente et peu fiable entre le ministere, les inspecteurs et les enseignants.",
                color: "#e74c3c"
              },
              {
                icon: <BarChart3 size={32} />,
                title: "Absence d'analytique",
                desc: "Aucun outil de reporting pour un pilotage strategique base sur des donnees fiables.",
                color: "#e67e22"
              },
              {
                icon: <AlertTriangle size={32} />,
                title: "Risques d'erreurs",
                desc: "Saisie manuelle repetitive augmentant les erreurs dans les affectations et evaluations.",
                color: "#f39c12"
              }
            ].map((item, i) => (
              <div key={i} className="probleme__card" style={{ '--delay': `${i * 0.1}s` }}>
                <div className="probleme__icon" style={{ color: item.color, backgroundColor: `${item.color}15` }}>
                  {item.icon}
                </div>
                <h3 className="probleme__card-title">{item.title}</h3>
                <p className="probleme__card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════ SOLUTION ═══════════════ */}
      <Section id="solution" dark className="solution">
        <div className="container">
          <div className="section-header section-header--light">
            <span className="section-tag section-tag--light">La reponse</span>
            <h2 className="section-title">GCAE : La solution qui transforme tout</h2>
            <p className="section-desc">
              Une plateforme unique qui centralise, automatise et securise l'ensemble
              de la gestion des enseignants.
            </p>
          </div>
          <div className="solution__grid">
            {[
              {
                icon: <Database size={40} />,
                title: "Centralisation totale",
                desc: "Toutes les donnees reunies dans une base unique, accessible en temps reel par tous les acteurs autorises.",
                highlight: "Un seul systeme de reference"
              },
              {
                icon: <Zap size={40} />,
                title: "Automatisation intelligente",
                desc: "Processus d'affectation, de notification et de reporting entierement automatises.",
                highlight: "Gain de temps considerable"
              },
              {
                icon: <Eye size={40} />,
                title: "Transparence absolue",
                desc: "Chaque enseignant suit son dossier en temps reel. Chaque decision est tracee et justifiee.",
                highlight: "Confiance renforcee"
              },
              {
                icon: <Globe size={40} />,
                title: "Acces universel",
                desc: "Disponible sur ordinateur, tablette et smartphone. Accessible partout, a tout moment.",
                highlight: "24h/24, 7j/7"
              }
            ].map((item, i) => (
              <div key={i} className="solution__card" style={{ '--delay': `${i * 0.15}s` }}>
                <div className="solution__icon">{item.icon}</div>
                <h3 className="solution__card-title">{item.title}</h3>
                <p className="solution__card-desc">{item.desc}</p>
                <div className="solution__highlight">
                  <CheckCircle2 size={16} />
                  {item.highlight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════ FONCTIONNALITES ═══════════════ */}
      <Section id="fonctionnalites" className="features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Plateforme</span>
            <h2 className="section-title">Fonctionnalites cles</h2>
            <p className="section-desc">
              Six modules puissants couvrant l'integralite des besoins de gestion.
            </p>
          </div>
          <div className="features__grid">
            {[
              {
                icon: <FileText size={36} />,
                title: "Gestion des carrieres",
                desc: "Suivi complet de l'historique de chaque enseignant : grades, echelons, promotions, diplomes et formations continues.",
                items: ["Historique complet", "Promotions automatiques", "Alertes echeances"]
              },
              {
                icon: <Shuffle size={36} />,
                title: "Affectations & mutations",
                desc: "Gestion centralisee de toutes les affectations avec criteres objectifs et traçabilite complete.",
                items: ["Criteres transparents", "Suivi des demandes", "Historique des postes"]
              },
              {
                icon: <Award size={36} />,
                title: "Notation pedagogique",
                desc: "Les inspecteurs evaluent directement sur la plateforme avec grilles standardisees et commentaires.",
                items: ["Grilles d'evaluation", "Notes et commentaires", "Suivi des inspections"]
              },
              {
                icon: <BarChart3 size={36} />,
                title: "Tableaux de bord",
                desc: "Visualisation en temps reel des indicateurs cles pour un pilotage strategique eclaire.",
                items: ["KPI en temps reel", "Rapports exportables", "Graphiques interactifs"]
              },
              {
                icon: <Bell size={36} />,
                title: "Notifications",
                desc: "Alertes automatiques pour chaque evenement important : mutation, promotion, evaluation, echeance.",
                items: ["Alertes temps reel", "Email et in-app", "Personnalisables"]
              },
              {
                icon: <Smartphone size={36} />,
                title: "Multi-plateforme",
                desc: "Interface responsive accessible depuis n'importe quel appareil : ordinateur, tablette ou smartphone.",
                items: ["Design responsive", "Application web", "Acces mobile"]
              }
            ].map((feat, i) => (
              <div key={i} className="features__card" style={{ '--delay': `${i * 0.1}s` }}>
                <div className="features__icon">{feat.icon}</div>
                <h3 className="features__card-title">{feat.title}</h3>
                <p className="features__card-desc">{feat.desc}</p>
                <ul className="features__list">
                  {feat.items.map((item, j) => (
                    <li key={j}><CheckCircle2 size={14} /> {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════ BENEFICES ═══════════════ */}
      <Section id="benefices" dark className="benefits">
        <div className="container">
          <div className="section-header section-header--light">
            <span className="section-tag section-tag--light">Impact</span>
            <h2 className="section-title">Des benefices pour chaque acteur</h2>
            <p className="section-desc">
              GCAE apporte de la valeur a tous les niveaux de l'ecosysteme educatif.
            </p>
          </div>
          <div className="benefits__grid">
            <div className="benefits__card benefits__card--ministry">
              <div className="benefits__card-header">
                <Building2 size={32} />
                <h3>Pour le Ministere</h3>
              </div>
              <ul className="benefits__list">
                <li><TrendingUp size={18} /> Pilotage strategique base sur des donnees fiables</li>
                <li><Clock size={18} /> Gain de temps considerable sur les processus administratifs</li>
                <li><Target size={18} /> Decisions eclairees grace aux tableaux de bord</li>
                <li><Shield size={18} /> Securite et conformite des donnees garanties</li>
                <li><BarChart3 size={18} /> Rapports et statistiques a la demande</li>
              </ul>
            </div>
            <div className="benefits__card benefits__card--inspector">
              <div className="benefits__card-header">
                <UserCheck size={32} />
                <h3>Pour les Inspecteurs</h3>
              </div>
              <ul className="benefits__list">
                <li><BookOpen size={18} /> Evaluations centralisees et standardisees</li>
                <li><Search size={18} /> Acces rapide aux dossiers des enseignants</li>
                <li><Calendar size={18} /> Planification simplifiee des inspections</li>
                <li><FileText size={18} /> Historique complet des evaluations</li>
                <li><Zap size={18} /> Saisie rapide et intuitive</li>
              </ul>
            </div>
            <div className="benefits__card benefits__card--teacher">
              <div className="benefits__card-header">
                <GraduationCap size={32} />
                <h3>Pour les Enseignants</h3>
              </div>
              <ul className="benefits__list">
                <li><Eye size={18} /> Transparence totale sur leur situation</li>
                <li><FileText size={18} /> Suivi de carriere en temps reel</li>
                <li><Globe size={18} /> Demandes de mutation en ligne</li>
                <li><Bell size={18} /> Notifications sur les decisions les concernant</li>
                <li><Lock size={18} /> Acces securise a leur espace personnel</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════ POURQUOI NOUS ═══════════════ */}
      <Section id="pourquoi" className="why-us">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Nos atouts</span>
            <h2 className="section-title">Pourquoi choisir GCAE ?</h2>
            <p className="section-desc">
              Une solution pensee par et pour le contexte djiboutien.
            </p>
          </div>
          <div className="why-us__grid">
            {[
              {
                icon: <MapPin size={28} />,
                title: "Expertise locale",
                desc: "Connaissance approfondie du contexte educatif djiboutien et des besoins specifiques du ministere."
              },
              {
                icon: <Settings size={28} />,
                title: "Solution sur-mesure",
                desc: "Chaque fonctionnalite est concue pour repondre aux processus reels du ministere, pas une solution generique."
              },
              {
                icon: <Layers size={28} />,
                title: "Technologies modernes",
                desc: "Stack technique eprouve : ReactJS, Node.js, PostgreSQL. Performant, scalable et maintenable."
              },
              {
                icon: <Shield size={28} />,
                title: "Securite des donnees",
                desc: "Chiffrement, authentification forte et conformite RGPD pour proteger les donnees sensibles."
              },
              {
                icon: <Headphones size={28} />,
                title: "Support & maintenance",
                desc: "Accompagnement complet : formation, documentation, support technique et mises a jour incluses."
              },
              {
                icon: <TrendingUp size={28} />,
                title: "Evolutif",
                desc: "Architecture modulaire permettant d'ajouter de nouvelles fonctionnalites selon les besoins futurs."
              }
            ].map((item, i) => (
              <div key={i} className="why-us__card" style={{ '--delay': `${i * 0.1}s` }}>
                <div className="why-us__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════ ARCHITECTURE ═══════════════ */}
      <Section id="architecture" dark className="architecture">
        <div className="container">
          <div className="section-header section-header--light">
            <span className="section-tag section-tag--light">Technique</span>
            <h2 className="section-title">Architecture de la solution</h2>
            <p className="section-desc">
              Une architecture moderne en couches, securisee et hautement disponible.
            </p>
          </div>
          <div className="architecture__diagram">
            <div className="architecture__layer architecture__layer--frontend">
              <div className="architecture__layer-label">Frontend</div>
              <div className="architecture__node">
                <Monitor size={32} />
                <span>ReactJS</span>
                <small>Interface utilisateur</small>
              </div>
              <div className="architecture__node">
                <Smartphone size={32} />
                <span>Responsive</span>
                <small>Mobile & Tablette</small>
              </div>
            </div>
            <div className="architecture__connector">
              <div className="architecture__line" />
              <span>HTTPS / REST API</span>
              <div className="architecture__line" />
            </div>
            <div className="architecture__layer architecture__layer--api">
              <div className="architecture__layer-label">API Gateway</div>
              <div className="architecture__node">
                <Shield size={32} />
                <span>Authentification</span>
                <small>JWT Tokens</small>
              </div>
              <div className="architecture__node">
                <Layers size={32} />
                <span>API REST</span>
                <small>Routes securisees</small>
              </div>
            </div>
            <div className="architecture__connector">
              <div className="architecture__line" />
              <span>Logique metier</span>
              <div className="architecture__line" />
            </div>
            <div className="architecture__layer architecture__layer--backend">
              <div className="architecture__layer-label">Backend</div>
              <div className="architecture__node">
                <Server size={32} />
                <span>Node.js / Express</span>
                <small>Serveur applicatif</small>
              </div>
              <div className="architecture__node">
                <Settings size={32} />
                <span>Services metier</span>
                <small>Carrieres, Affectations</small>
              </div>
            </div>
            <div className="architecture__connector">
              <div className="architecture__line" />
              <span>SQL securise</span>
              <div className="architecture__line" />
            </div>
            <div className="architecture__layer architecture__layer--db">
              <div className="architecture__layer-label">Base de donnees</div>
              <div className="architecture__node">
                <Database size={32} />
                <span>PostgreSQL</span>
                <small>Donnees relationnelles</small>
              </div>
              <div className="architecture__node">
                <Lock size={32} />
                <span>Backup automatise</span>
                <small>Sauvegarde quotidienne</small>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════ PLANNING ═══════════════ */}
      <Section id="planning" className="planning">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Calendrier</span>
            <h2 className="section-title">Planning & Investissement</h2>
            <p className="section-desc">
              Un projet structure en 4 phases pour une livraison maitrisee.
            </p>
          </div>
          <div className="planning__timeline">
            {[
              {
                phase: "Phase 1",
                title: "Conception & Design",
                duration: "2 semaines",
                desc: "Analyse des besoins, maquettes UI/UX, validation du cahier des charges.",
                icon: <Target size={24} />,
                color: "#3498db"
              },
              {
                phase: "Phase 2",
                title: "Developpement",
                duration: "4 mois",
                desc: "Developpement iteratif des modules : carrieres, affectations, evaluations, dashboard.",
                icon: <Settings size={24} />,
                color: "#27ae60"
              },
              {
                phase: "Phase 3",
                title: "Tests & Validation",
                duration: "3 semaines",
                desc: "Tests unitaires, tests d'integration, recette utilisateurs et corrections.",
                icon: <CheckCircle2 size={24} />,
                color: "#f39c12"
              },
              {
                phase: "Phase 4",
                title: "Deploiement & Formation",
                duration: "2 semaines",
                desc: "Mise en production, formation des utilisateurs, documentation et accompagnement.",
                icon: <Play size={24} />,
                color: "#e74c3c"
              }
            ].map((phase, i) => (
              <div
                key={i}
                className={`planning__phase ${activePhase === i ? 'planning__phase--active' : ''}`}
                onClick={() => setActivePhase(i)}
                style={{ '--color': phase.color, '--delay': `${i * 0.15}s` }}
              >
                <div className="planning__phase-marker">
                  <div className="planning__phase-dot">{phase.icon}</div>
                  {i < 3 && <div className="planning__phase-line" />}
                </div>
                <div className="planning__phase-content">
                  <span className="planning__phase-tag" style={{ backgroundColor: phase.color }}>
                    {phase.phase} - {phase.duration}
                  </span>
                  <h3>{phase.title}</h3>
                  <p>{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="planning__budget">
            <div className="planning__budget-card">
              <div className="planning__budget-header">
                <DollarSign size={28} />
                <h3>Investissement total</h3>
              </div>
              <div className="planning__budget-amount">
                <AnimatedCounter end={3940000} /> <small>FDJ</small>
              </div>
              <p className="planning__budget-note">
                Un investissement strategique pour une transformation durable du systeme
                de gestion des enseignants.
              </p>
              <div className="planning__budget-details">
                <div className="planning__budget-item">
                  <Clock size={16} />
                  <span>Duree totale : ~5.5 mois</span>
                </div>
                <div className="planning__budget-item">
                  <Shield size={16} />
                  <span>Maintenance 1 an incluse</span>
                </div>
                <div className="planning__budget-item">
                  <Headphones size={16} />
                  <span>Formation complete des equipes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════ EQUIPE ═══════════════ */}
      <Section id="equipe" dark className="team">
        <div className="container">
          <div className="section-header section-header--light">
            <span className="section-tag section-tag--light">Equipe</span>
            <h2 className="section-title">Les realisateurs du projet</h2>
            <p className="section-desc">
              Une equipe motivee et competente, prete a concretiser cette vision.
            </p>
          </div>
          <div className="team__grid">
            <div className="team__card">
              <div className="team__avatar">
                <Users size={48} />
              </div>
              <h3>Mohamed Chehem Mohamed</h3>
              <span className="team__role">Developpeur Full-Stack & Chef de projet</span>
              <p className="team__bio">
                Specialise en ReactJS et Node.js, avec une forte comprehension des enjeux
                du systeme educatif djiboutien.
              </p>
              <div className="team__skills">
                <span>ReactJS</span>
                <span>Node.js</span>
                <span>PostgreSQL</span>
                <span>UI/UX</span>
              </div>
            </div>
            <div className="team__card">
              <div className="team__avatar">
                <Users size={48} />
              </div>
              <h3>Youssouf Abayazid Mohamed</h3>
              <span className="team__role">Developpeur Full-Stack & Analyste fonctionnel</span>
              <p className="team__bio">
                Expert en architecture logicielle et en conception de bases de donnees,
                avec une experience en gestion de projets IT.
              </p>
              <div className="team__skills">
                <span>Express.js</span>
                <span>PostgreSQL</span>
                <span>API REST</span>
                <span>Analyse</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════ VISION / TEMOIGNAGE ═══════════════ */}
      <Section className="vision">
        <div className="container">
          <div className="vision__content">
            <Quote size={48} className="vision__quote-icon" />
            <blockquote className="vision__quote">
              "La digitalisation de l'education n'est pas un luxe, c'est une necessite
              pour construire un systeme educatif performant, equitable et transparent.
              GCAE est le premier pas vers cette transformation."
            </blockquote>
            <div className="vision__author">
              <Star size={20} />
              <span>Vision du projet GCAE</span>
            </div>
          </div>
        </div>
      </Section>

      {/* ═══════════════ CTA FINAL ═══════════════ */}
      <Section id="contact" dark className="cta-final">
        <div className="container">
          <div className="cta-final__content">
            <h2>Pret a transformer la gestion de vos enseignants ?</h2>
            <p>
              Decouvrez comment GCAE peut moderniser vos processus en trois etapes simples.
            </p>
            <div className="cta-final__steps">
              <div className="cta-final__step">
                <div className="cta-final__step-number">1</div>
                <h4>Presentation detaillee</h4>
                <p>Decouvrez toutes les fonctionnalites en detail</p>
              </div>
              <div className="cta-final__step-arrow"><ChevronRight size={24} /></div>
              <div className="cta-final__step">
                <div className="cta-final__step-number">2</div>
                <h4>Demonstration prototype</h4>
                <p>Testez la solution sur un environnement de demo</p>
              </div>
              <div className="cta-final__step-arrow"><ChevronRight size={24} /></div>
              <div className="cta-final__step">
                <div className="cta-final__step-number">3</div>
                <h4>Lancement du projet</h4>
                <p>Deploiement et formation de vos equipes</p>
              </div>
            </div>
            <button className="btn btn--accent btn--lg" onClick={() => window.location.href = 'mailto:contact@gcae-djibouti.dj'}>
              <Mail size={20} />
              Planifier une presentation
            </button>
          </div>
        </div>
      </Section>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <div className="footer__logo">
              <GraduationCap size={24} />
              <span>GCAE</span>
            </div>
            <p>Gestion de Carriere et Affectation des Enseignants</p>
          </div>
          <div className="footer__links">
            <div className="footer__col">
              <h4>Navigation</h4>
              <button onClick={() => scrollTo('solution')}>Solution</button>
              <button onClick={() => scrollTo('fonctionnalites')}>Fonctionnalites</button>
              <button onClick={() => scrollTo('benefices')}>Benefices</button>
              <button onClick={() => scrollTo('architecture')}>Architecture</button>
            </div>
            <div className="footer__col">
              <h4>Contact</h4>
              <a href="mailto:contact@gcae-djibouti.dj">
                <Mail size={14} /> contact@gcae-djibouti.dj
              </a>
              <a href="tel:+25377000000">
                <Phone size={14} /> +253 77 00 00 00
              </a>
              <span>
                <MapPin size={14} /> Djibouti, Republique de Djibouti
              </span>
            </div>
          </div>
          <div className="footer__bottom">
            <p>
              Propose au Ministere de l'Education Nationale et de la Formation Professionnelle - Djibouti 2024
            </p>
            <p>
              Realise par Mohamed Chehem Mohamed & Youssouf Abayazid Mohamed
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
