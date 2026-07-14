import { useMemo, useState } from 'react'

const navItems = [
  ['Home', '/'], ['Services', '/services'], ['Destinations', '/destinations'], ['About us', '/about'],
]

const destinations = [
  { country: 'United Kingdom', city: 'London · Manchester · Edinburgh', image: '/images/stitch-1.jpg', feature: 'Featured', facts: ['Russell Group universities', 'Graduate Route visa', 'Three-year bachelor’s degrees'] },
  { country: 'United States', city: 'New York · Boston · California', image: '/images/stitch-13.jpg', facts: ['Flexible academic pathways', 'OPT work experience', 'World-leading research'] },
  { country: 'Canada', city: 'Toronto · Vancouver · Montréal', image: '/images/stitch-14.jpg', facts: ['Post-graduation work permit', 'Welcoming student cities', 'Strong co-op opportunities'] },
  { country: 'Australia', city: 'Melbourne · Sydney · Brisbane', image: '/images/stitch-16.jpg', facts: ['Globally ranked universities', 'Work while studying', 'High quality of life'] },
  { country: 'Germany', city: 'Berlin · Munich · Hamburg', image: '/images/stitch-18.jpg', facts: ['Excellent value tuition', 'Engineering & technology leader', 'English-taught programmes'] },
]

const services = [
  ['01', 'Personalized Academic Counseling', 'Your profile, aspirations, and future opportunities become a focused academic roadmap.', ['Psychometric career assessment', 'Long-term professional pathing', 'Portfolio & gap-year strategy']],
  ['02', 'University Selection & Admissions', 'We identify right-fit institutions and shape standout, strategic applications.', ['Curated university shortlist', 'SOP and LOR guidance', 'Application management']],
  ['03', 'Visa & Documentation', 'Detailed document preparation and practiced interview confidence for a smoother visa process.', ['Rigorous document audit', 'Mock visa interviews', '98% visa success rate']],
  ['04', 'Elite Test Preparation', 'Targeted IELTS, TOEFL, and GRE coaching with high-yield strategies and exam simulation.', ['Personal score plan', 'Certified instructors', 'Mock test analysis']],
]

function navigate(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function Button({ children, href = '/consultation', variant = 'gold', className = '', onClick }) {
  const props = { className: `button button--${variant} ${className}`, onClick }
  return href ? <a href={href} onClick={(e) => { e.preventDefault(); navigate(href) }} {...props}>{children}<span aria-hidden="true">→</span></a> : <button {...props}>{children}</button>
}

function Header({ path }) {
  const [open, setOpen] = useState(false)
  const go = (event, href) => { event.preventDefault(); setOpen(false); navigate(href) }
  return <header className="site-header">
    <a className="brand" href="/" onClick={(e) => go(e, '/')}>GlobalPath <em>Consulting</em></a>
    <nav className={open ? 'nav nav--open' : 'nav'} aria-label="Primary navigation">
      {navItems.map(([name, href]) => <a key={href} className={path === href ? 'active' : ''} href={href} onClick={(e) => go(e, href)}>{name}</a>)}
      <a className="nav-mobile-cta" href="/consultation" onClick={(e) => go(e, '/consultation')}>Book consultation</a>
    </nav>
    <Button className="header-cta">Book a consultation</Button>
    <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}><i></i><i></i><i></i></button>
  </header>
}

function Footer() {
  return <footer className="footer">
    <div><a className="brand" href="/" onClick={(e) => { e.preventDefault(); navigate('/') }}>GlobalPath <em>Consulting</em></a><p>Ambitious international education journeys, thoughtfully guided from first conversation to first day on campus.</p></div>
    <div><b>Explore</b><a href="/services" onClick={(e) => { e.preventDefault(); navigate('/services') }}>Our services</a><a href="/destinations" onClick={(e) => { e.preventDefault(); navigate('/destinations') }}>Study destinations</a><a href="/consultation" onClick={(e) => { e.preventDefault(); navigate('/consultation') }}>Book a consultation</a></div>
    <div><b>Contact</b><p>London · Singapore · Worldwide</p><a href="mailto:hello@globalpath.consulting">hello@globalpath.consulting</a><p>Mon–Fri, 9:00–18:00 GMT</p></div>
    <small>© {new Date().getFullYear()} GlobalPath Consulting. All rights reserved.</small>
  </footer>
}

function PartnerStrip() { return <section className="partners"><p>Trusted by ambitious students heading to</p><div><span>OXFORD</span><span>UCL</span><span>NYU</span><span>McGILL</span><span>MELBOURNE</span></div></section> }

function Home() { return <>
  <section className="home-hero">
    <img src="/images/stitch-6.jpg" alt="Students walking through a university campus" />
    <div className="hero-overlay"></div><div className="hero-content"><span className="eyebrow eyebrow--light">Global mobility specialists</span><h1>Your global education journey starts here.</h1><p>Expert direction for ambitious students ready to turn a world-class education into a future without borders.</p><div className="hero-actions"><Button>Book a consultation</Button><Button href="/services" variant="line">View services</Button></div></div>
    <div className="hero-stat"><strong>2,000+</strong><span>students guided to leading institutions</span></div>
  </section>
  <PartnerStrip />
  <section className="section split-feature"><div className="section-intro"><span className="eyebrow">Why GlobalPath</span><h2>A clear route to a remarkable future.</h2><p>International education should feel exciting, not opaque. We bring the judgment, detail, and calm structure that helps the right opportunities emerge.</p><Button href="/services" variant="dark">Explore our approach</Button></div><div className="feature-grid"><article className="feature-card feature-card--dark"><strong>98%</strong><h3>visa success rate</h3><p>Exacting document work, experienced insight, and support when it matters.</p></article><article className="feature-card"><span>✦</span><h3>1,500+ institutions</h3><p>A carefully built global network, matched to your potential.</p></article><article className="feature-card feature-card--gold"><span>◎</span><h3>Personal mentorship</h3><p>One connected team for every pivotal step.</p></article></div></section>
  <section className="section mentor"><div className="mentor-image"><img src="/images/stitch-5.jpg" alt="Education consultant working with a student" /></div><div><span className="eyebrow">The GlobalPath difference</span><h2>Strategy that feels personal.</h2><p>Every journey begins with a conversation. From academic fit to career direction, your consultant builds an admission strategy around the person you are becoming.</p><ul className="check-list"><li>One expert team, from shortlist to departure</li><li>Application narratives with genuine distinction</li><li>Smart scholarship and financial planning</li></ul><Button>Meet your consultant</Button></div></section>
  <section className="testimonial"><div><span className="eyebrow eyebrow--light">Student story</span><blockquote>“GlobalPath turned my chaotic application process into a clear, strategic roadmap. Oxford stopped being a distant dream.”</blockquote><p><b>James Aristha</b> · University of Oxford, 2024</p></div><img src="/images/stitch-20.jpg" alt="GlobalPath student James" /></section>
  <section className="closing-cta"><span className="eyebrow">Your next chapter</span><h2>Ready to define your future?</h2><p>Start with a focused conversation about where you are and how far you can go.</p><Button>Schedule your consultation</Button></section>
</> }

function Services() { return <>
  <section className="page-hero page-hero--blue"><span className="eyebrow eyebrow--light">Global mobility specialists</span><h1>Architecting your academic <em>legacy.</em></h1><p>From the first shortlist to your first day on campus, every detail moves in the same direction: forward.</p><div><Button href="#services">View service tiers</Button><Button href="/consultation" variant="line">Talk to an expert</Button></div></section>
  <section className="section services" id="services"><div className="center-heading"><span className="eyebrow">How we help</span><h2>Precision-engineered services.</h2><p>Deep expertise for each stage of an international education journey.</p></div><div className="service-grid">{services.map(([number, title, text, items], i) => <article className={`service-card service-card--${i + 1}`} key={title}><span className="service-number">{number}</span><h3>{title}</h3><p>{text}</p><ul>{items.map(item => <li key={item}>✓ {item}</li>)}</ul><a href="/consultation" onClick={(e) => { e.preventDefault(); navigate('/consultation') }}>Explore this service <span>→</span></a></article>)}</div></section>
  <section className="journey"><div className="center-heading"><span className="eyebrow">Our framework</span><h2>The GlobalPath journey.</h2></div><ol>{['Consultation', 'Shortlisting', 'Admissions', 'Financial planning', 'Pre-departure'].map((step, i) => <li key={step}><span>0{i + 1}</span><b>{step}</b><small>{['Your aspirations, clearly mapped.', 'A focused set of right-fit choices.', 'Applications with a compelling edge.', 'Scholarships and funding, made tangible.', 'Visa, housing, and a confident start.'][i]}</small></li>)}</ol></section>
  <section className="closing-cta closing-cta--soft"><span className="eyebrow">A plan starts here</span><h2>Let’s find your best route.</h2><p>Join more than 2,000 students who have made their global ambitions real.</p><Button>Book a consultation</Button></section>
</> }

function Destinations() { const [query, setQuery] = useState(''); const filtered = useMemo(() => destinations.filter(d => `${d.country} ${d.city}`.toLowerCase().includes(query.toLowerCase())), [query]); return <>
  <section className="destination-intro"><span className="eyebrow">Study destinations</span><h1>Where will your ambition take you?</h1><p>Explore places that pair excellent education with a life you can grow into.</p><label className="search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search country or city..." aria-label="Search study destinations" /></label></section>
  <section className="destination-grid">{filtered.map(d => <article className="destination-card" key={d.country}><img src={d.image} alt={`${d.country} cityscape`} /><div className="destination-card__top">{d.feature && <span>{d.feature}</span>}<h2>{d.country}</h2><p>{d.city}</p></div><div className="destination-card__bottom"><ul>{d.facts.map(f => <li key={f}>✦ {f}</li>)}</ul><a href="/consultation" onClick={(e) => { e.preventDefault(); navigate('/consultation') }}>Discover {d.country} <span>→</span></a></div></article>)}</section>
  {!filtered.length && <p className="no-results">No destinations found. Try a country or city name.</p>}
  <section className="newsletter"><div><span className="eyebrow eyebrow--light">Stay informed</span><h2>Visa policies move. You stay ahead.</h2><p>Practical insights and key international education updates, delivered thoughtfully.</p></div><Newsletter /></section>
</> }

function Newsletter() { const [sent, setSent] = useState(false); return sent ? <p className="form-success">You’re on the list. Watch your inbox.</p> : <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}><input type="email" required placeholder="Your email address" aria-label="Email address" /><button>Subscribe <span>→</span></button></form> }

function Consultation() { const [sent, setSent] = useState(false); return <>
  <section className="consultation-heading"><span className="eyebrow">A focused first step</span><h1>Your global future begins with a conversation.</h1><p>Tell us about your ambitions. An experienced consultant will prepare for a conversation tailored to you.</p></section>
  <section className="consultation-layout"><form className="consultation-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}><div className="two-col"><Field label="Full name" type="text" /><Field label="Email address" type="email" /></div><div className="two-col"><Select label="Target destination" options={['I’m still exploring', 'United Kingdom', 'United States', 'Canada', 'Australia', 'Germany']} /><Select label="Preferred level of study" options={['Undergraduate', 'Postgraduate', 'MBA / Executive', 'Pathway / Foundation']} /></div><label>Tell us about your aspirations<textarea required placeholder="Share your academic background, preferred subject, and what you hope to achieve..."></textarea></label>{sent ? <p className="form-success">Thank you—your consultation request is on its way. We’ll be in touch within one business day.</p> : <button className="submit-button">Schedule consultation <span>→</span></button>}</form>
  <aside className="consultation-aside"><span className="eyebrow eyebrow--light">What to expect</span><h2>One conversation. A clearer way forward.</h2><ol><li><b>01</b><p>A personal assessment of your academic profile and goals.</p></li><li><b>02</b><p>A deep-dive into strong university matches and requirements.</p></li><li><b>03</b><p>Clear perspective on visas, scholarships, and the right timeline.</p></li></ol><div className="aside-contact"><b>Global, by design</b><p>London · Singapore · supporting students worldwide</p><a href="mailto:hello@globalpath.consulting">hello@globalpath.consulting</a></div></aside></section>
</> }

function Field({ label, type }) { return <label>{label}<input required type={type} placeholder={type === 'email' ? 'you@example.com' : 'Your full name'} /></label> }
function Select({ label, options }) { return <label>{label}<select required defaultValue=""><option value="" disabled>Select an option</option>{options.map(o => <option key={o}>{o}</option>)}</select></label> }

function About() { return <section className="about"><span className="eyebrow">About GlobalPath</span><h1>Global education, made human.</h1><p>We are a team of education strategists who believe the right opportunity can change the course of a life. We work across borders with the care, context, and high standards your ambitions deserve.</p><Button>Start a conversation</Button></section> }

export default function App() { const [path, setPath] = useState(window.location.pathname); window.onpopstate = () => setPath(window.location.pathname); const Page = path === '/services' ? Services : path === '/destinations' ? Destinations : path === '/consultation' ? Consultation : path === '/about' ? About : Home; return <><Header path={path} /><main><Page /></main><Footer /></> }
