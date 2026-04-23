import { useEffect, useRef } from 'react'

const roles = ['Full-Stack Developer','React & Next.js Dev','Node.js Engineer','WebRTC Enthusiast']

export default function Hero() {
  const typedRef = useRef(null)

  useEffect(() => {
    let roleIndex = 0, charIndex = 0, isDeleting = false
    const tick = () => {
      const current = roles[roleIndex]
      if (typedRef.current) {
        typedRef.current.textContent = isDeleting
          ? current.substring(0, charIndex - 1)
          : current.substring(0, charIndex + 1)
      }
      isDeleting ? charIndex-- : charIndex++
      let delay = isDeleting ? 60 : 100
      if (!isDeleting && charIndex === current.length) { delay = 2000; isDeleting = true }
      else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400 }
      setTimeout(tick, delay)
    }
    tick()
  }, [])

  return (
    <>
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="grid-overlay"></div>
        </div>
        <div className="hero-content">
          <p className="hero-greeting animate-fade-up">👋 Hello, I'm</p>
          <h1 className="hero-name animate-fade-up delay-1">Hawi Genene</h1>
          <h2 className="hero-role animate-fade-up delay-2">
            <span ref={typedRef}></span><span className="cursor">|</span>
          </h2>
          <p className="hero-tagline animate-fade-up delay-3">
            Full-Stack Developer building scalable and user-focused web applications
          </p>
          <div className="hero-cta animate-fade-up delay-4">
            <a href="#projects" className="btn btn-primary"><i className="fas fa-rocket"></i> View Projects</a>
            <a href="#contact" className="btn btn-outline"><i className="fas fa-envelope"></i> Contact Me</a>
            <a href="/Hawi_Genene_CV.pdf" download className="btn btn-outline"><i className="fas fa-download"></i> Download CV</a>
          </div>
          <div className="hero-socials animate-fade-up delay-5">
            <a href="https://github.com/HawiGenene1" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/in/hawi-genene-210896392" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
            <a href="mailto:hawigenene2u@gmail.com" aria-label="Email"><i className="fas fa-envelope"></i></a>
          </div>
        </div>
        <div className="hero-scroll"><a href="#about"><i className="fas fa-chevron-down"></i></a></div>
      </section>
      <style>{`
        .hero { min-height:100vh; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden; padding:6rem 1.5rem 4rem; }
        .hero-bg { position:absolute; inset:0; pointer-events:none; }
        .blob { position:absolute; border-radius:50%; filter:blur(80px); opacity:0.15; }
        .blob-1 { width:500px; height:500px; background:var(--accent); top:-100px; left:-100px; animation:blobFloat 8s ease-in-out infinite; }
        .blob-2 { width:400px; height:400px; background:var(--accent-2); bottom:-80px; right:-80px; animation:blobFloat 10s ease-in-out infinite reverse; }
        .grid-overlay { position:absolute; inset:0; background-image:linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px); background-size:50px 50px; opacity:0.3; }
        @keyframes blobFloat { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(30px,-30px) scale(1.05)} }
        .hero-content { position:relative; text-align:center; max-width:700px; }
        .hero-greeting { font-size:1.1rem; color:var(--text-muted); margin-bottom:0.5rem; font-family:var(--font-mono); }
        .hero-name { font-size:clamp(2.8rem,7vw,5rem); font-weight:800; letter-spacing:-2px; line-height:1.1; background:linear-gradient(135deg,var(--text) 0%,var(--accent) 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; margin-bottom:0.75rem; }
        .hero-role { font-size:clamp(1.1rem,3vw,1.5rem); font-weight:500; color:var(--accent); font-family:var(--font-mono); margin-bottom:1.25rem; min-height:2rem; }
        .cursor { animation:blink 1s step-end infinite; color:var(--accent-2); }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .hero-tagline { font-size:1.1rem; color:var(--text-muted); max-width:520px; margin:0 auto 2rem; line-height:1.8; }
        .hero-cta { display:flex; gap:1rem; justify-content:center; flex-wrap:wrap; margin-bottom:2rem; }
        .hero-socials { display:flex; gap:1rem; justify-content:center; }
        .hero-socials a { width:44px; height:44px; border-radius:50%; background:var(--surface); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; font-size:1.1rem; color:var(--text-muted); transition:all var(--transition); }
        .hero-socials a:hover { color:var(--accent); border-color:var(--accent); transform:translateY(-3px); box-shadow:0 4px 16px var(--accent-glow); }
        .hero-scroll { position:absolute; bottom:2rem; left:50%; transform:translateX(-50%); }
        .hero-scroll a { color:var(--text-muted); font-size:1.2rem; animation:bounce 2s ease-in-out infinite; display:block; }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }
        .animate-fade-up { opacity:0; transform:translateY(30px); animation:fadeUp 0.7s ease forwards; }
        .delay-1{animation-delay:0.1s} .delay-2{animation-delay:0.2s} .delay-3{animation-delay:0.3s} .delay-4{animation-delay:0.4s} .delay-5{animation-delay:0.5s}
        @keyframes fadeUp { to{opacity:1;transform:translateY(0)} }
        @media(max-width:480px){ .hero-cta{flex-direction:column;align-items:center} }
      `}</style>
    </>
  )
}
