import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Hero from '@/sections/Hero'
import Projects from '@/sections/Projects'
import Skills from '@/sections/Skills'

type ScrollState = {
  scrollTo?: string
}

export default function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const state = location.state as ScrollState | null
    const target = state?.scrollTo || (location.hash ? location.hash.replace('#', '') : undefined)

    if (!target) return

    const el = document.getElementById(target)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    if (state?.scrollTo) {
      navigate(location.pathname + location.hash, { replace: true, state: null })
    }
  }, [location.key, location.hash, location.pathname, location.state, navigate])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}
