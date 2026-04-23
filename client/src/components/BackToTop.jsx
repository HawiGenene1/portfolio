import { useEffect, useState } from 'react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        style={{
          position:'fixed', bottom:'2rem', right:'2rem', width:'46px', height:'46px',
          borderRadius:'50%', background:'var(--accent)', color:'#fff', fontSize:'1rem',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 4px 20px var(--accent-glow)', zIndex:999,
          opacity: visible ? 1 : 0, visibility: visible ? 'visible' : 'hidden',
          transform: visible ? 'translateY(0)' : 'translateY(10px)',
          transition:'all var(--transition)', cursor:'pointer', border:'none'
        }}
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </>
  )
}
