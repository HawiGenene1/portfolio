import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  }, [])

  return (
    <>
      <section className="section" id="about" ref={ref}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Get to know me</span>
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-grid">
            <div className="about-image-wrap reveal">
              <div className="about-avatar">
                <div className="avatar-placeholder"><span>HG</span></div>
                <div className="avatar-ring"></div>
              </div>
              <div className="about-stats">
                {[['3+','Projects'],['5+','Technologies'],['1','Internship']].map(([n,l]) => (
                  <div className="stat-card" key={l}>
                    <span className="stat-num">{n}</span>
                    <span className="stat-label">{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-text reveal">
              <p>I'm a <strong>passionate and results-driven Full-Stack Developer</strong> based in Addis Ababa, Ethiopia, with hands-on experience building end-to-end web applications that are fast, scalable, and user-focused.</p>
              <p>I thrive at the intersection of clean code and great user experience — whether that's architecting a robust backend API or crafting a pixel-perfect frontend interface.</p>
              <p>My approach centers on <strong>performance, scalability, and maintainability</strong>. I'm a strong problem-solver who enjoys tackling complex challenges and collaborating with teams to ship meaningful products.</p>
              <div className="about-info">
                {[['fa-map-marker-alt','Addis Ababa, Ethiopia'],['fa-graduation-cap','B.Sc. Computer Science (2022–2026)'],['fa-briefcase','Open to opportunities']].map(([icon,text]) => (
                  <div className="info-item" key={text}><i className={`fas ${icon}`}></i><span>{text}</span></div>
                ))}
              </div>
              <a href="/Hawi_Genene_CV.pdf" download className="btn btn-primary" style={{marginTop:'1.5rem'}}>
                <i className="fas fa-download"></i> Download CV
              </a>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .about-grid { display:grid; grid-template-columns:1fr 1.6fr; gap:4rem; align-items:start; }
        .about-image-wrap { display:flex; flex-direction:column; align-items:center; gap:2rem; }
        .about-avatar { position:relative; width:200px; height:200px; }
        .avatar-placeholder { width:200px; height:200px; border-radius:50%; background:linear-gradient(135deg,var(--accent),var(--accent-2)); display:flex; align-items:center; justify-content:center; font-size:3rem; font-weight:800; color:#fff; position:relative; z-index:1; }
        .avatar-ring { position:absolute; inset:-8px; border-radius:50%; border:2px dashed var(--accent); opacity:0.5; animation:spin 20s linear infinite; }
        @keyframes spin { to{transform:rotate(360deg)} }
        .about-stats { display:flex; gap:1rem; flex-wrap:wrap; justify-content:center; }
        .stat-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:1rem 1.25rem; text-align:center; min-width:80px; transition:all var(--transition); }
        .stat-card:hover { border-color:var(--accent); transform:translateY(-3px); box-shadow:0 4px 20px var(--accent-glow); }
        .stat-num { display:block; font-size:1.6rem; font-weight:800; color:var(--accent); }
        .stat-label { font-size:0.78rem; color:var(--text-muted); font-weight:500; }
        .about-text p { color:var(--text-muted); margin-bottom:1rem; font-size:1.02rem; }
        .about-text p strong { color:var(--text); }
        .about-info { display:flex; flex-direction:column; gap:0.6rem; margin:1.5rem 0; }
        .info-item { display:flex; align-items:center; gap:0.75rem; color:var(--text-muted); font-size:0.95rem; }
        .info-item i { color:var(--accent); width:16px; }
        @media(max-width:900px){ .about-grid{grid-template-columns:1fr;gap:2.5rem} .about-image-wrap{flex-direction:row;flex-wrap:wrap} }
      `}</style>
    </>
  )
}
