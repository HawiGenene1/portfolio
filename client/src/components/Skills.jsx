import { useEffect, useRef } from 'react'

const skillGroups = [
  { icon: 'fa-palette', title: 'Frontend', skills: [['HTML',90],['CSS',88],['JavaScript',85],['TypeScript',80],['React',82],['Next.js',78]] },
  { icon: 'fa-server', title: 'Backend', skills: [['Node.js',83],['Express',80],['REST APIs',78],['WebRTC',72]] },
  { icon: 'fa-database', title: 'Database', skills: [['MongoDB',80],['PostgreSQL',75],['MySQL',73]] },
  { icon: 'fa-tools', title: 'Tools', skills: [['Git',85],['Postman',78],['Figma',70],['Socket.io',75]] },
]

export default function Skills() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
            setTimeout(() => { bar.style.width = bar.dataset.width + '%' }, 200)
          })
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.2 })
    ref.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  }, [])

  return (
    <>
      <section className="section section-alt" id="skills" ref={ref}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What I work with</span>
            <h2 className="section-title">Skills</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map(g => (
              <div className="skill-category reveal" key={g.title}>
                <div className="skill-cat-header">
                  <div className="skill-cat-icon"><i className={`fas ${g.icon}`}></i></div>
                  <h3>{g.title}</h3>
                </div>
                <div className="skill-bars">
                  {g.skills.map(([name, level]) => (
                    <div className="skill-bar-item" key={name}>
                      <div className="skill-bar-top"><span>{name}</span></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        .skills-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:1.5rem; }
        .skill-category { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:1.75rem; transition:all var(--transition); }
        .skill-category:hover { border-color:var(--accent); box-shadow:0 4px 24px var(--accent-glow); transform:translateY(-4px); }
        .skill-cat-header { display:flex; align-items:center; gap:0.75rem; margin-bottom:1.25rem; }
        .skill-cat-icon { width:40px; height:40px; border-radius:var(--radius-sm); background:var(--accent-glow); border:1px solid rgba(124,106,247,0.3); display:flex; align-items:center; justify-content:center; color:var(--accent); font-size:1rem; }
        .skill-cat-header h3 { font-size:1rem; font-weight:700; }
        .skill-bars { display:flex; flex-direction:column; gap:0.9rem; }
        .skill-bar-top { display:flex; justify-content:space-between; margin-bottom:0.35rem; font-size:0.85rem; font-weight:600; color:var(--text-muted); }
        .skill-bar-top span:last-child { color:var(--accent); }
        .skill-bar-track { height:6px; background:var(--surface-2); border-radius:6px; overflow:hidden; border:1px solid var(--border); }
        .skill-bar-fill { height:100%; width:0%; background:linear-gradient(90deg,var(--accent),var(--accent-2)); border-radius:6px; transition:width 1.2s cubic-bezier(0.4,0,0.2,1); }
        @media(max-width:480px){ .skills-grid{grid-template-columns:1fr} }
      `}</style>
    </>
  )
}
