import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Bot, BrainCircuit, Code2, Cpu, Menu, X, Zap, Lightbulb, Users, Clock3, MapPin, CalendarDays, CheckCircle2, Send, Instagram, Youtube, Mail, Phone, Sparkles, CircuitBoard, ChevronDown } from 'lucide-react'

const CONFIG = {
  date: 'To be announced',
  venue: 'To be announced',
  fees: 'To be announced',
  phone: '9999999999',
  email: 'sampleemail@test.com',
  // Paste your deployed Google Apps Script Web App URL here.
  googleScriptUrl: 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE',
}

const learning = [
  { icon: <Bot />, title: 'Build Real Robots', text: 'Understand robot parts, motors, movement and how to bring your own ideas to life.' },
  { icon: <BrainCircuit />, title: 'Discover Artificial Intelligence', text: 'Explore how computers recognize patterns, images and simple human gestures.' },
  { icon: <Code2 />, title: 'Learn Smart Coding', text: 'Get introduced to programming logic through fun, beginner-friendly activities.' },
  { icon: <Cpu />, title: 'Explore Electronics', text: 'Experiment with circuits, LEDs, sensors, microcontrollers and automation.' },
]
const projects = [
  { n: '01', title: 'LED & Circuit Lab', tag: 'ELECTRONICS', text: 'Make your first electronic circuit and understand how components work together.', icon: <Zap /> },
  { n: '02', title: 'Obstacle Avoiding Robot', tag: 'ROBOTICS', text: 'Build a mobile robot that detects obstacles and responds to its surroundings.', icon: <Bot /> },
  { n: '03', title: 'AI Gesture Recognition', tag: 'ARTIFICIAL INTELLIGENCE', text: 'See how a computer can recognize simple gestures through a camera.', icon: <BrainCircuit /> },
]
const schedule = [
  ['10:00 AM', 'Welcome & Future of Technology', 'Get introduced to the exciting world of Robotics and AI.'],
  ['10:30 AM', 'Electronics & Coding Basics', 'Explore circuits, components and the logic behind code.'],
  ['11:30 AM', 'Hands-on Robotics', 'Build and experiment with a beginner-friendly robot.'],
  ['01:00 PM', 'Break & Recharge', 'A short refreshment and networking break.'],
  ['01:30 PM', 'AI in Action', 'Experience beginner-level AI and computer vision activities.'],
  ['03:00 PM', 'Project Showcase', 'Demonstrate your creation and celebrate what you learned.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ studentName: '', className: '', school: '', parentName: '', mobile: '', whatsapp: '', email: '' })
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    setStatus('')
    if (!/^[6-9]\d{9}$/.test(form.mobile)) { setStatus('Please enter a valid 10-digit parent mobile number.'); return }
    if (form.whatsapp && !/^[6-9]\d{9}$/.test(form.whatsapp)) { setStatus('Please enter a valid 10-digit WhatsApp number.'); return }
    if (CONFIG.googleScriptUrl.includes('PASTE_YOUR')) { setStatus('Website setup pending: add your deployed Google Apps Script URL in src/App.jsx before accepting registrations.'); return }
    setSubmitting(true)
    try {
      const payload = new URLSearchParams({ ...form, workshop: 'ROBOVERSE – Robotics & AI Workshop', workshopDate: CONFIG.date, venue: CONFIG.venue, submittedAt: new Date().toISOString() })
      // Apps Script web apps commonly do not expose CORS headers. A simple form-encoded
      // POST with no-cors sends the data without a preflight; the opaque response cannot
      // be inspected, so this UI confirms dispatch, not verified sheet insertion.
      await fetch(CONFIG.googleScriptUrl, { method: 'POST', mode: 'no-cors', body: payload })
      setSubmitted(true)
      setStatus('Your registration details have been sent. The team will contact you to confirm your registration.')
      setForm({ studentName: '', className: '', school: '', parentName: '', mobile: '', whatsapp: '', email: '' })
    } catch { setStatus('We could not send your details. Please try again or contact us on WhatsApp.') }
    finally { setSubmitting(false) }
  }

  const closeMenu = () => setMenuOpen(false)
  return <div className="min-h-screen bg-ink text-white">
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><CircuitBoard size={25}/></span><span>ROBO<span className="orange">VERSE</span><small>EXPERTS IN THE ROBO WORLD</small></span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'What You’ll Learn', 'Projects', 'Schedule', 'Register'].map((x, i) => <a key={x} href={['#about','#learn','#projects','#schedule','#register'][i]} onClick={closeMenu}>{x}</a>)}
          <a className="nav-cta" href="#register" onClick={closeMenu}>Join the Workshop <ArrowRight size={16}/></a>
        </nav>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section id="home" className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <motion.div className="hero-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <div className="eyebrow"><span className="pulse"/> HANDS-ON LEARNING • CLASSES 6–12</div>
            <h1>MAKE THE<br/><span className="outline-word">FUTURE.</span><br/><span className="orange">BUILD IT.</span></h1>
            <p className="hero-sub">FUTURE MAKERS: <strong>ROBOTICS & ARTIFICIAL INTELLIGENCE</strong></p>
            <p className="hero-desc">Turn curiosity into creativity. Discover robotics, explore AI and build something amazing with your own hands.</p>
            <div className="hero-actions"><a className="btn btn-orange" href="#register">Register Your Interest <ArrowRight size={18}/></a><a className="text-link" href="#learn">Explore the experience <ArrowRight size={16}/></a></div>
            <div className="hero-meta"><span><CalendarDays size={17}/> {CONFIG.date}</span><span><MapPin size={17}/> {CONFIG.venue}</span></div>
          </motion.div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.92}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-glow"/>
            <div className="robot-stage"><div className="robot-antenna"/><div className="robot-head"><span className="robot-eye"/><span className="robot-eye"/><div className="robot-mouth"/></div><div className="robot-neck"/><div className="robot-body"><div className="robot-core"><Cpu size={32}/></div><span className="robot-light l1"/><span className="robot-light l2"/><span className="robot-light l3"/></div><div className="robot-arm left-arm"/><div className="robot-arm right-arm"/><div className="robot-base"><span/></div></div>
            <div className="float-chip chip-ai"><BrainCircuit size={17}/> AI POWERED</div><div className="float-chip chip-code"><Code2 size={17}/> CODE • CREATE</div><div className="float-chip chip-sensor"><Sparkles size={17}/> IMAGINE MORE</div>
            <div className="art-caption">YOUR IDEAS. <span>REAL-WORLD IMPACT.</span></div>
          </motion.div>
        </div>
        <div className="hero-bottom"><div className="container bottom-inner"><span>LEARN BY DOING</span><span className="bottom-line"/><span>THINK • BUILD • INNOVATE</span></div></div>
      </section>

      <section id="about" className="section about-section"><div className="container about-grid"><div><div className="section-kicker">01 / THE EXPERIENCE</div><h2>Curiosity is the<br/><span className="orange">starting point.</span></h2></div><div className="about-copy"><p className="lead">A practical, exciting introduction to the technologies shaping tomorrow.</p><p>ROBOVERSE gives school students a chance to move beyond screens and textbooks. Through guided activities, creative challenges and hands-on projects, learners discover how ideas become working technology.</p><div className="stats"><div><strong>5<span>+</span></strong><small>HOURS OF LEARNING</small></div><div><strong>100<span>%</span></strong><small>HANDS-ON SPIRIT</small></div><div><strong>6–12</strong><small>CLASSES</small></div></div></div></div></section>

      <section id="learn" className="section learn-section"><div className="container"><div className="section-heading"><div><div className="section-kicker">02 / WHAT YOU’LL DISCOVER</div><h2>Skills for a <span className="orange">smarter future.</span></h2></div><p>Learn the fundamentals, experiment with real components and see technology come alive.</p></div><div className="learning-grid">{learning.map((item,i)=><motion.article className="learn-card" key={item.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="card-icon">{item.icon}</div><span className="card-number">0{i+1}</span><h3>{item.title}</h3><p>{item.text}</p><div className="card-arrow"><ArrowRight size={18}/></div></motion.article>)}</div></div></section>

      <section id="projects" className="section projects-section"><div className="container"><div className="section-heading"><div><div className="section-kicker">03 / MAKE IT REAL</div><h2>From idea to <span className="orange">invention.</span></h2></div><p>Get a taste of the exciting activities you’ll explore during the workshop.</p></div><div className="project-grid">{projects.map((p)=><article className="project-card" key={p.n}><div className="project-top"><span>{p.n} / PROJECT</span><span className="project-icon">{p.icon}</span></div><div className="project-visual"><div className={`visual-orbit visual-${p.n}`}/><div className="visual-symbol">{p.icon}</div><span className="visual-label">{p.tag}</span></div><div className="project-info"><span className="tag">{p.tag}</span><h3>{p.title}</h3><p>{p.text}</p></div></article>)}</div></div></section>

      <section id="schedule" className="section schedule-section"><div className="container schedule-grid"><div className="schedule-intro"><div className="section-kicker">04 / THE DAY PLAN</div><h2>A day full of<br/><span className="orange">discovery.</span></h2><p>A guided learning journey with time to explore, build, experiment and share your creation.</p><div className="schedule-note"><Clock3 size={20}/><span><strong>10:00 AM – 4:00 PM</strong><small>Proposed workshop timing</small></span></div></div><div className="timeline">{schedule.map((s,i)=><div className="timeline-item" key={s[0]}><div className="time">{s[0]}</div><div className="timeline-dot"/><div className="timeline-content"><h3>{s[1]}</h3><p>{s[2]}</p></div></div>)}</div></div></section>

      <section className="audience-strip"><div className="container audience-inner"><div className="audience-icon"><Users size={29}/></div><div><span className="section-kicker">MADE FOR YOUNG INNOVATORS</span><h2>For students of <span className="orange">Classes 6–12.</span></h2><p>No prior robotics experience needed. Just bring your curiosity!</p></div><a className="btn btn-outline" href="#register">I’m interested <ArrowRight size={17}/></a></div></section>

      <section id="register" className="section register-section"><div className="container register-grid"><div className="register-copy"><div className="section-kicker">05 / TAKE THE FIRST STEP</div><h2>Your future<br/>starts <span className="orange">here.</span></h2><p>Interested in joining ROBOVERSE? Share your details and our team will get in touch with workshop updates and registration information.</p><div className="contact-lines"><a href={`tel:${CONFIG.phone}`}><Phone size={18}/> +91 {CONFIG.phone}</a><a href={`mailto:${CONFIG.email}`}><Mail size={18}/> {CONFIG.email}</a></div><div className="info-pills"><span><CalendarDays size={16}/> {CONFIG.date}</span><span><MapPin size={16}/> {CONFIG.venue}</span><span><Sparkles size={16}/> Fees: {CONFIG.fees}</span></div></div>
      <div className="form-card"><div className="form-heading"><div><span className="form-kicker">WORKSHOP ENQUIRY</span><h3>Register your interest</h3></div><div className="form-badge"><Send size={19}/></div></div>
      {submitted && <div className="success-box"><CheckCircle2 size={20}/><span>Thank you! Your details have been sent.</span></div>}
      <form onSubmit={submit} className="registration-form">
        <div className="field-row"><label>Student’s full name *<input name="studentName" value={form.studentName} onChange={update} placeholder="Enter student name" required/></label><label>Class *<select name="className" value={form.className} onChange={update} required><option value="">Select class</option>{[6,7,8,9,10,11,12].map(n=><option key={n}>Class {n}</option>)}</select></label></div>
        <label>School name *<input name="school" value={form.school} onChange={update} placeholder="Enter school name" required/></label>
        <label>Parent / guardian name *<input name="parentName" value={form.parentName} onChange={update} placeholder="Enter parent or guardian name" required/></label>
        <div className="field-row"><label>Parent mobile number *<input name="mobile" type="tel" inputMode="numeric" maxLength="10" value={form.mobile} onChange={update} placeholder="10-digit mobile number" required/></label><label>WhatsApp number<input name="whatsapp" type="tel" inputMode="numeric" maxLength="10" value={form.whatsapp} onChange={update} placeholder="Optional"/></label></div>
        <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="Optional email address"/></label>
        <p className="privacy-note">By submitting, you agree to be contacted about this workshop. Student information will be used only for workshop communication.</p>
        {status && <div className={status.startsWith('Your registration') ? 'status-message good' : 'status-message'} role="status">{status}</div>}
        <button className="btn btn-orange submit-btn" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Submit Registration Enquiry'} <ArrowRight size={18}/></button>
      </form><p className="form-foot">* Required fields</p></div></div></section>
    </main>
    <footer className="footer"><div className="container footer-main"><a className="brand" href="#home"><span className="brand-mark"><CircuitBoard size={25}/></span><span>ROBO<span className="orange">VERSE</span><small>EXPERTS IN THE ROBO WORLD</small></span></a><p>Inspiring young minds to think, build and innovate.</p><div className="footer-links"><a href="#about">About</a><a href="#learn">Learning</a><a href="#schedule">Schedule</a><a href="#register">Register</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} ROBOVERSE. All rights reserved.</span><span>THINK BIG. BUILD BRAVE.</span></div></footer>
  </div>
}

export default App
