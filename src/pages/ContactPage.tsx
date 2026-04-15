import { useEffect } from 'react'
import Contact from '@/sections/Contact'

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return <Contact />
}

