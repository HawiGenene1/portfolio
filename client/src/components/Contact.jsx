import { useEffect, useRef } from 'react'

const info = [
  { icon:'fab fa-github',   label:'GitHub',   value:'github.com/HawiGenene1',        href:'https://github.com/HawiGenene1',                    external:true },
  { icon:'fas fa-envelope', label:'Email',    value:'hawigenene2u@gmail.com',        href:'mailto:hawigenene2u@gmail.com' },
  { icon:'fas fa-phone',    label:'Phone',    value:'+251 941 492 990',              href:'tel:+251941492990' },
  { icon:'fab fa-linkedin', label:'LinkedIn', value:'hawi-genene-210896392',         href:'https://linkedin.com/in/hawi-genene-210896392',      external:true },
]

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
    }, { threshold: 0.1 })
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  }, [])

  return (
    <>
      <section className="section section-alt" id="contact" ref={sectionRef}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Let's talk</span>
            <h2 className="section-title">Contact Me</h2>
            <p className="section-sub">I'm open to new opportunities, collaborations, or just a friendly chat.</p>
          </div>
          <div className="contact-info">
            {info.map(i => (
              <div className="contact-card reveal" key={i.label}>
                <div className="contact-icon"><i className={i.icon}></i></div>
                <div>
                  <p className="contact-label">{i.label}</p>
                  <a
                    href={i.href}
                    className="contact-value"
                    target={i.external ? '_blank' : undefined}
                    rel={i.external ? 'noopener noreferrer' : undefined}
                  >{i.value}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <style>{`
        .contact-info { display:grid; grid-template-columns:1fr 1fr; gap:1rem; max-width:700px; margin:0 auto; }
        @media(max-width:600px){ .contact-info{grid-template-columns:1fr} }
        .contact-card { background:var(--surface); border:1px solid var(--border); border-radius:var(--radius); padding:1.25rem 1.5rem; display:flex; align-items:center; gap:1rem; transition:all var(--transition); }
        .contact-card:hover { border-color:var(--accent); transform:translateX(4px); box-shadow:0 4px 20px var(--accent-glow); }
        .contact-icon { width:44px; height:44px; border-radius:var(--radius-sm); background:var(--accent-glow); border:1px solid rgba(124,106,247,0.3); display:flex; align-items:center; justify-content:center; color:var(--accent); font-size:1.1rem; flex-shrink:0; }
        .contact-label { font-size:0.78rem; color:var(--text-muted); font-weight:500; margin-bottom:0.15rem; }
        .contact-value { font-size:0.9rem; font-weight:600; color:var(--text); transition:color var(--transition); }
        .contact-value:hover { color:var(--accent); }
      `}</style>
    </>
  )
}
