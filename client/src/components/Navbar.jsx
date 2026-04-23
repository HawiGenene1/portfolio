import { useEffect, useState } from 'react'

const links = ['about','skills','experience','projects','education','contact']

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      let current = ''
      document.querySelectorAll('section[id]').forEach(s => {
        if (window.scrollY >= s.offsetTop - 140) current = s.id
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" className="nav-logo">HG<span className="dot">.</span></a>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            {links.map(l => (
              <li key={l}>
                <a href={`#${l}`} style={{ color: active === l ? 'var(--accent)' : '' }} onClick={() => setMenuOpen(false)}>
                  {l.charAt(0).toUpperCase() + l.slice(1)}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              <i className={`fas fa-${theme === 'dark' ? 'sun' : 'moon'}`}></i>
            </button>
            <a href="file:///C:/Users/Hp/Downloads/Hawi_Genene_CV%20(2).pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
              <i className="fas fa-download"></i> CV
            </a>
            <button className={`hamburger${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </nav>
      <style>{`
        .navbar { position:fixed; top:0; left:0; right:0; z-index:1000; padding:1rem 0; transition:all var(--transition); }
        .navbar.scrolled { background:var(--bg); border-bottom:1px solid var(--border); padding:0.6rem 0; box-shadow:var(--shadow); }
        .nav-container { max-width:1100px; margin:0 auto; padding:0 1.5rem; display:flex; align-items:center; justify-content:space-between; }
        .nav-logo { font-size:1.5rem; font-weight:800; color:var(--text); letter-spacing:-0.5px; }
        .nav-logo .dot { color:var(--accent); }
        .nav-links { display:flex; gap:2rem; }
        .nav-links a { font-size:0.9rem; font-weight:500; color:var(--text-muted); transition:color var(--transition); position:relative; }
        .nav-links a::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:2px; background:var(--accent); border-radius:2px; transition:width var(--transition); }
        .nav-links a:hover { color:var(--text); }
        .nav-links a:hover::after { width:100%; }
        .nav-actions { display:flex; align-items:center; gap:0.75rem; }
        .theme-toggle { width:38px; height:38px; border-radius:50%; background:var(--surface); border:1px solid var(--border); color:var(--text-muted); display:flex; align-items:center; justify-content:center; transition:all var(--transition); font-size:0.9rem; }
        .theme-toggle:hover { color:var(--accent); border-color:var(--accent); }
        .hamburger { display:none; flex-direction:column; gap:5px; padding:4px; }
        .hamburger span { display:block; width:22px; height:2px; background:var(--text); border-radius:2px; transition:all var(--transition); }
        .hamburger.open span:nth-child(1) { transform:translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity:0; }
        .hamburger.open span:nth-child(3) { transform:translateY(-7px) rotate(-45deg); }
        @media(max-width:768px) {
          .nav-links { position:fixed; top:0; right:-100%; width:260px; height:100vh; background:var(--bg); border-left:1px solid var(--border); flex-direction:column; justify-content:center; align-items:center; gap:2rem; transition:right var(--transition); z-index:999; }
          .nav-links.open { right:0; }
          .nav-links a { font-size:1.1rem; }
          .hamburger { display:flex; z-index:1000; }
        }
      `}</style>
    </>
  )
}
