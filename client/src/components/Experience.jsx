import { useEffect, useRef } from 'react'

export default function Experience() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  }, [])

  return (
    <>
      <section className="section" id="experience" ref={ref}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Where I've worked</span>
            <h2 className="section-title">Experience</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item reveal">
              <div className="timeline-dot"></div>
              <div className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">Software Engineering Intern</h3>
                    <p className="timeline-company"><i className="fas fa-building"></i> Ethiopian Federal Police</p>
                  </div>
                  <span className="timeline-date"><i className="fas fa-calendar"></i> Jul 2025 – Sep 2025</span>
                </div>
                <ul className="timeline-list">
                  <li>Built a real-time video conferencing system using WebRTC and Socket.io</li>
                  <li>Implemented authentication flows and meeting management features</li>
                  <li>Developed and tested REST APIs for backend services</li>
                  <li>Collaborated with the frontend team and debugged system-level issues</li>
                </ul>
                <div className="timeline-tech">
                  {['TypeScript','Next.js','React.js','Node.js','WebRTC'].map(t => <span key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .timeline { position:relative; padding-left:2rem; }
        .timeline::before { content:''; position:absolute; left:0; top:0; bottom:0; width:2px; background:linear-gradient(to bottom,var(--accent),var(--accent-2)); border-radius:2px; }
        .timeline-item { position:relative; margin-bottom:2rem; }
        .timeline-dot { position:absolute; left:-2.45rem; top:1.5rem; width:14px; height:14px; border-radius:50%; background:var(--accent); border:3px solid var(--bg); box-shadow:0 0 0 3px var(--accent-glow); }
        .timeline-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:1.75rem; transition:all var(--transition); }
        .timeline-card:hover { border-color:var(--accent); box-shadow:var(--shadow); transform:translateX(4px); }
        .timeline-header { display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem; }
        .timeline-role { font-size:1.15rem; font-weight:700; margin-bottom:0.25rem; }
        .timeline-company { color:var(--accent); font-size:0.9rem; font-weight:500; display:flex; align-items:center; gap:0.4rem; }
        .timeline-date { font-size:0.82rem; color:var(--text-muted); background:var(--surface-2); padding:0.3rem 0.8rem; border-radius:50px; border:1px solid var(--border); display:flex; align-items:center; gap:0.4rem; white-space:nowrap; }
        .timeline-list { list-style:none; margin-bottom:1.25rem; }
        .timeline-list li { color:var(--text-muted); font-size:0.95rem; padding:0.3rem 0 0.3rem 1.25rem; position:relative; }
        .timeline-list li::before { content:'▸'; position:absolute; left:0; color:var(--accent); }
        .timeline-tech { display:flex; flex-wrap:wrap; gap:0.5rem; }
        .timeline-tech span { font-size:0.78rem; font-weight:600; padding:0.25rem 0.7rem; border-radius:50px; background:var(--accent-glow); color:var(--accent); border:1px solid rgba(124,106,247,0.3); }
        @media(max-width:768px){ .timeline{padding-left:1.5rem} .timeline-dot{left:-1.95rem} .timeline-header{flex-direction:column} }
      `}</style>
    </>
  )
}
