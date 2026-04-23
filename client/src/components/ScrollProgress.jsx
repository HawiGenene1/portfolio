import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setWidth(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div style={{ position:'fixed', top:0, left:0, height:'3px', width:`${width}%`, background:'linear-gradient(90deg,var(--accent),var(--accent-2))', zIndex:1001, transition:'width 0.1s linear' }} />
  )
}
