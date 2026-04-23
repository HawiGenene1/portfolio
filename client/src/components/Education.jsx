import { useEffect, useRef } from 'react'

export default function Education() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  }, [])

  return (
    <>
      <section className="section" id="education" ref={ref}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Academic background</span>
            <h2 className="section-title">Education</h2>
          </div>
          <div className="edu-card reveal">
            <div className="edu-icon"><i className="fas fa-university"></i></div>
            <div className="edu-info">
              <h3>Bachelor's Degree in Computer Science</h3>
              <p className="edu-school">St. Mary's University</p>
              <span className="edu-date"><i className="fas fa-calendar"></i> 2022 – 2026</span>
              <p className="edu-location"><i className="fas fa-map-marker-alt"></i> Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        .edu-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:2rem 2.5rem; display:flex; align-items:center; gap:2rem; max-width:700px; margin:0 auto; transition:all var(--transition); }
        .edu-card:hover { border-color:var(--accent); box-shadow:var(--shadow); transform:translateY(-4px); }
        .edu-icon { width:64px; height:64px; border-radius:var(--radius); background:var(--accent-glow); border:1px solid rgba(124,106,247,0.3); display:flex; align-items:center; justify-content:center; color:var(--accent); font-size:1.8rem; flex-shrink:0; }
        .edu-info h3 { font-size:1.15rem; font-weight:700; margin-bottom:0.3rem; }
        .edu-school { color:var(--accent); font-weight:600; margin-bottom:0.5rem; }
        .edu-date,.edu-location { font-size:0.88rem; color:var(--text-muted); display:flex; align-items:center; gap:0.4rem; margin-top:0.3rem; }
        .edu-date i,.edu-location i { color:var(--accent); }
        @media(max-width:768px){ .edu-card{flex-direction:column;text-align:center;padding:1.75rem} }
      `}</style>
    </>
  )
}
