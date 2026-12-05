import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Globe2, Menu, X, Brain, NotebookPen, ScanEye, Stethoscope, BookOpen, ShieldCheck, Play, ArrowRight, Check, Activity, HeartPulse, Microscope } from 'lucide-react';

const examples = [
  { icon: Brain, title: 'Ask anything', text: 'Get clear, step-by-step answers to difficult medical concepts.' },
  { icon: NotebookPen, title: 'Create smart notes', text: 'Turn long chapters into concise, organized revision notes.' },
  { icon: ScanEye, title: 'Understand visually', text: 'Explore complex systems through visual explanations.' },
];
const useCases = [
  { icon: Stethoscope, title: 'For MBBS students', text: 'Understand core concepts, revise faster, and prepare with confidence.' },
  { icon: HeartPulse, title: 'For Nursing students', text: 'Make clinical concepts easier to understand and remember.' },
  { icon: Microscope, title: 'For curious learners', text: 'Connect the science behind the human body with visual learning.' },
];

function App() {
  const [prompt, setPrompt] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); if (prompt.trim()) setSent(true); };
  const nav = <><a href="#features">Product</a><a href="#use-cases">Use cases</a><a href="#how">How it works</a><a href="#pricing">Pricing</a></>;
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><Activity size={19} /></span><span>medora<span className="brand-ai">.ai</span></span></a>
      <nav className="desktop-nav">{nav}</nav>
      <div className="nav-actions"><button className="language" aria-label="Language"><Globe2 size={18} /><span>EN</span></button><a className="nav-cta" href="#try">Start learning <ArrowUpRight size={16} /></a></div>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
    </header>
    {menuOpen && <div className="mobile-menu">{nav}<a href="#try">Start learning <ArrowUpRight size={16} /></a></div>}
    <main>
      <section className="hero">
        <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
        <div className="eyebrow"><span className="eyebrow-dot"><Sparkles size={13} /></span> YOUR AI STUDY COMPANION <span className="eyebrow-line"></span></div>
        <h1>Medicine is complex.<br /><span>Learning it can be simple.</span></h1>
        <p className="hero-copy">Meet your intelligent study partner. Understand difficult topics, create better notes, and learn with visual explanations — all in one place.</p>
        <form className="prompt-card" id="try" onSubmit={submit}>
          <div className="prompt-label"><span className="live-dot"></span> YOUR PERSONAL MEDICAL AI</div>
          <textarea value={prompt} onChange={e => { setPrompt(e.target.value); setSent(false) }} placeholder="Ask Medora anything… e.g. Explain the cardiac cycle in simple steps." rows="3" />
          <div className="prompt-bottom"><span className="prompt-hint"><Sparkles size={15} /> Learn at your own pace</span><button className="send-btn" type="submit">Try Medora AI <ArrowUpRight size={17} /></button></div>
          {sent && <div className="form-feedback">Your question is ready — connect your AI backend to enable live answers.</div>}
        </form>
        <div className="hero-foot"><span>BUILT FOR THE NEXT GENERATION OF HEALTHCARE PROFESSIONALS</span><span className="foot-line"></span><span>MBBS · NURSING · MEDICAL SCIENCES</span></div>
      </section>
      <section className="trust-strip"><div><ShieldCheck size={18} /> Designed for focused learning</div><span className="strip-divider"></span><div><BookOpen size={18} /> Made for medical education</div><span className="strip-divider"></span><div><Brain size={18} /> AI-powered study support</div></section>
      <section className="section features" id="features">
        <div className="section-heading"><div><div className="section-kicker">A BETTER WAY TO STUDY</div><h2>Your study space,<br /><em>reimagined.</em></h2></div><p>Spend less time feeling stuck and more time building the understanding that stays with you.</p></div>
        <div className="feature-grid">{examples.map((item, i) => <article className="feature-card" key={item.title}><div className="card-top"><span className="feature-icon"><item.icon size={21} /></span><span className="card-number">0{i + 1}</span></div><h3>{item.title}</h3><p>{item.text}</p><a href="#try" aria-label={`Try ${item.title}`}><ArrowUpRight size={18} /></a></article>)}</div>
      </section>
      <section className="visual-band" id="how"><div className="visual-copy"><div className="section-kicker light">LEARN BEYOND THE TEXTBOOK</div><h2>From confusion<br />to <span>clarity.</span></h2><p>Break down challenging topics into digestible explanations. Build your understanding one question at a time.</p><a className="light-link" href="#try">Explore your learning space <ArrowRight size={17} /></a></div><div className="study-visual"><div className="orbit orbit-a"></div><div className="orbit orbit-b"></div><div className="central-symbol"><HeartPulse size={48} /><span>LEARN<br />WITH AI</span></div><div className="float-chip chip-a"><Brain size={16} /> Concept clarity</div><div className="float-chip chip-b"><NotebookPen size={16} /> Smart notes</div><div className="float-chip chip-c"><ScanEye size={16} /> Visual learning</div><div className="tiny-star star-a">✳</div><div className="tiny-star star-b">✦</div></div></section>
      <section className="section usecases" id="use-cases"><div className="center-heading"><div className="section-kicker">MADE FOR YOUR JOURNEY</div><h2>One companion.<br /><em>Every step forward.</em></h2><p>Whether you're learning anatomy or preparing for clinical practice, Medora helps make the hard things feel more approachable.</p></div><div className="usecase-grid">{useCases.map((item, i) => <article className="usecase-card" key={item.title}><span className="usecase-icon"><item.icon size={22} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="usecase-arrow"><ArrowUpRight size={18} /></span></article>)}</div></section>
      <section className="closing" id="pricing"><div className="closing-orb"></div><div className="section-kicker light">YOUR NEXT CHAPTER STARTS HERE</div><h2>Make every study<br />session <span>count.</span></h2><p>Build understanding. Strengthen confidence. Move closer to the healthcare professional you want to become.</p><a className="closing-btn" href="#try">Start building your knowledge <ArrowUpRight size={17} /></a><div className="closing-note"><Check size={14} /> Your learning journey, powered by curiosity.</div></section>
    </main>
    <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Activity size={17} /></span><span>medora<span className="brand-ai">.ai</span></span></a><span>© 2026 Medora AI. Learn with clarity.</span><div><a href="#features">Product</a><a href="#use-cases">Use cases</a><a href="mailto:hello@medora.ai">Contact</a></div></footer>
  </div>;
}
export default App;