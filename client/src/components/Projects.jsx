import { useEffect, useRef, useState } from 'react'

const projects = [
  { icon:'fa-pills', title:'MediLink', desc:'A full-stack medicine ordering and inventory management system with role-based access control, real-time delivery tracking, and integrated payment verification.', tech:['MongoDB','Express','React','Node.js','JWT'], tags:'mern', live:'https://medilinkpharmacy.vercel.app/', github:'https://github.com/HawiGenene1/Medilink' },
  { icon:'fa-graduation-cap', title:'Online Learning Platform', desc:'An e-learning platform enabling students to browse and enroll in courses. Features JWT-based authentication, instructor dashboards, and a modern responsive UI.', tech:['MongoDB','Express','React','Node.js','JWT'], tags:'mern', live:null, github:'https://github.com/HawiGenene1/Online-Learning' },
  { icon:'fa-video', title:'Video Conferencing App', desc:'Real-time video conferencing application with peer-to-peer communication via WebRTC, live chat via Socket.io, and dynamic participant management.', tech:['TypeScript','Next.js','WebRTC','Socket.io','Node.js'], tags:'webrtc', live:null, github:'https://github.com/MeronTekle07/Video-Conference-Web-App' },
]

const filters = ['all','mern','webrtc']

export default function Projects() {
  const [active, setActive] = useState('all')
  const ref = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  }, [])

  const visible = projects.filter(p => active === 'all' || p.tags.includes(active))

  return (
    <>
      <section className="section section-alt" id="projects" ref={ref}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What I've built</span>
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="filter-bar">
            {filters.map(f => (
              <button key={f} className={`filter-btn${active===f?' active':''}`} onClick={() => setActive(f)}>
                {f.charAt(0).toUpperCase()+f.slice(1)}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {visible.map(p => (
              <div className="project-card reveal visible" key={p.title}>
                <div className="project-top">
                  <div className="project-icon"><i className={`fas ${p.icon}`}></i></div>
                  <div className="project-links">
                    {p.github
                      ? <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
                      : <span className="link-disabled" title="Coming soon"><i className="fab fa-github"></i></span>
                    }
                    {p.live
                      ? <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo"><i className="fas fa-external-link-alt"></i></a>
                      : <span className="link-disabled" title="Coming soon"><i className="fas fa-external-link-alt"></i></span>
                    }
                  </div>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tech">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        .filter-bar { display:flex; gap:0.75rem; flex-wrap:wrap; justify-content:center; margin-bottom:2.5rem; }
        .filter-btn { padding:0.5rem 1.25rem; border-radius:50px; font-size:0.85rem; font-weight:600; background:var(--surface); border:1px solid var(--border); color:var(--text-muted); transition:all var(--transition); cursor:pointer; }
        .filter-btn:hover,.filter-btn.active { background:var(--accent); color:#fff; border-color:var(--accent); box-shadow:0 4px 16px var(--accent-glow); }
        .projects-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(300px,1fr)); gap:1.5rem; }
        .project-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:1.75rem; transition:all var(--transition); display:flex; flex-direction:column; }
        .project-card:hover { border-color:var(--accent); transform:translateY(-6px); box-shadow:var(--shadow-lg); }
        .project-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:1.25rem; }
        .project-icon { width:48px; height:48px; border-radius:var(--radius-sm); background:var(--accent-glow); border:1px solid rgba(124,106,247,0.3); display:flex; align-items:center; justify-content:center; color:var(--accent); font-size:1.3rem; }
        .project-links { display:flex; gap:0.75rem; }
        .project-links a { color:var(--text-muted); font-size:1.1rem; transition:color var(--transition); }
        .project-links a:hover { color:var(--accent); }
        .link-disabled { color:var(--border); font-size:1.1rem; cursor:not-allowed; opacity:0.4; }
        .project-title { font-size:1.15rem; font-weight:700; margin-bottom:0.75rem; }
        .project-desc { color:var(--text-muted); font-size:0.92rem; line-height:1.7; flex:1; margin-bottom:1.25rem; }
        .project-tech { display:flex; flex-wrap:wrap; gap:0.4rem; }
        .project-tech span { font-size:0.75rem; font-weight:600; padding:0.2rem 0.65rem; border-radius:50px; background:var(--surface-2); border:1px solid var(--border); color:var(--text-muted); }
        @media(max-width:480px){ .projects-grid{grid-template-columns:1fr} }
      `}</style>
    </>
  )
}
