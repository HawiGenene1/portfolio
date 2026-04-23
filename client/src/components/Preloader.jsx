export default function Preloader() {
  return (
    <div className="preloader" id="preloader">
      <div className="preloader-inner">
        <div className="preloader-logo">HG<span>.</span></div>
        <div className="preloader-bar"><div className="preloader-fill"></div></div>
      </div>
      <style>{`
        .preloader { position:fixed; inset:0; background:var(--bg); z-index:9999; display:flex; align-items:center; justify-content:center; }
        .preloader-inner { text-align:center; }
        .preloader-logo { font-size:2.5rem; font-weight:800; color:var(--text); margin-bottom:1.5rem; letter-spacing:-1px; }
        .preloader-logo span { color:var(--accent); }
        .preloader-bar { width:180px; height:3px; background:var(--surface-2); border-radius:3px; overflow:hidden; margin:0 auto; }
        .preloader-fill { height:100%; width:0%; background:linear-gradient(90deg,var(--accent),var(--accent-2)); border-radius:3px; animation:preload 1.6s ease forwards; }
        @keyframes preload { to { width:100%; } }
      `}</style>
    </div>
  )
}
