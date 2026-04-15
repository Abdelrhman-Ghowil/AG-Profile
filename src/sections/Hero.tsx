import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowDown, Zap, Code2, Workflow } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  const { t, i18n } = useTranslation()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; size: number }[] = []
    const particleCount = 50

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
      })
    }

    let animationId: number

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(59, 130, 246, 0.5)'
        ctx.fill()

        // Draw connections
        particles.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x
          const dy = particle.y - other.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(other.x, other.y)
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.2 * (1 - distance / 150)})`
            ctx.stroke()
          }
        })
      })

      animationId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isRTL = i18n.language === 'ar'

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Floating Icons */}
        <div className="flex justify-center gap-6 mb-8">
          <div className="animate-float" style={{ animationDelay: '0s' }}>
            <div className="w-14 h-14 rounded-2xl glass-effect flex items-center justify-center glow-blue">
              <Zap className="w-7 h-7 text-blue-400" />
            </div>
          </div>
          <div className="animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="w-14 h-14 rounded-2xl glass-effect flex items-center justify-center glow-purple">
              <Workflow className="w-7 h-7 text-purple-400" />
            </div>
          </div>
          <div className="animate-float" style={{ animationDelay: '1s' }}>
            <div className="w-14 h-14 rounded-2xl glass-effect flex items-center justify-center glow-blue">
              <Code2 className="w-7 h-7 text-cyan-400" />
            </div>
          </div>
        </div>

        {/* Name */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4">
          <span className="text-white">{t('hero.name')}</span>{' '}
          <span className="text-gradient">{t('hero.surname')}</span>
        </h1>

        {/* Title */}
        <p className="text-xl sm:text-2xl text-muted-foreground mb-6">
          {isRTL ? (
            <>
              {t('hero.title')} <span className="text-blue-400 font-semibold">{t('hero.automation')}</span> {' '}
              <span className="text-purple-400 font-semibold">{t('hero.integration')}</span>
            </>
          ) : (
            <>
              {t('hero.title')} <span className="text-blue-400 font-semibold">{t('hero.automation')}</span> & {' '}
              <span className="text-purple-400 font-semibold">{t('hero.integration')}</span>
            </>
          )}
        </p>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-muted-foreground text-lg mb-10 leading-relaxed">
          {t('hero.description')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => scrollToSection('#projects')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-105"
          >
            {t('hero.viewWork')}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('#contact')}
            className="border-white/20 hover:bg-white/10 text-white px-8 py-6 text-lg rounded-xl transition-all duration-300"
          >
            {t('hero.contactMe')}
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection('#about')}
            className="text-muted-foreground hover:text-white transition-colors"
          >
            <ArrowDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
