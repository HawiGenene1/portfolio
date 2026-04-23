export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-socials">
            <a href="https://github.com/HawiGenene1" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="https://linkedin.com/in/hawi-genene-210896392" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
            <a href="mailto:hawigenene2u@gmail.com" aria-label="Email"><i className="fas fa-envelope"></i></a>
            <a href="tel:+251941492990" aria-label="Phone"><i className="fas fa-phone"></i></a>
          </div>
          <p>Designed & Built by <strong>Hawi Genene</strong></p>
          <p className="footer-sub">© 2025 · Addis Ababa, Ethiopia</p>
        </div>
      </footer>
      <style>{`
        .footer { background:var(--bg-alt); border-top:1px solid var(--border); padding:2.5rem 0; text-align:center; }
        .footer p { color:var(--text-muted); font-size:0.9rem; }
        .footer strong { color:var(--accent); }
        .footer-sub { font-size:0.8rem; margin-top:0.25rem; }
        .footer-socials { display:flex; justify-content:center; gap:1rem; margin-bottom:1.25rem; }
        .footer-socials a { width:40px; height:40px; border-radius:50%; background:var(--surface); border:1px solid var(--border); display:flex; align-items:center; justify-content:center; color:var(--text-muted); font-size:1rem; transition:all var(--transition); }
        .footer-socials a:hover { color:var(--accent); border-color:var(--accent); transform:translateY(-3px); box-shadow:0 4px 16px var(--accent-glow); }
      `}</style>
    </>
  )
}
