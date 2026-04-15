import { useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowDown, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import MagneticButton from '@/components/MagneticButton'

const Hero = () => {
  const { t, i18n } = useTranslation()
  const containerRef = useRef<HTMLElement>(null)
  const frame = useRef<number | null>(null)
  const [spot, setSpot] = useState({ x: 50, y: 45 })

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isRTL = i18n.language === 'ar'
  const prefersReducedMotion = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, [])

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return
    const el = containerRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100
    const y = ((e.clientY - r.top) / r.height) * 100

    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setSpot({ x, y }))
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      onPointerMove={onPointerMove}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ ['--mx' as never]: `${spot.x}%`, ['--my' as never]: `${spot.y}%` } as React.CSSProperties}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,hsl(var(--primary)/0.14),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(255,255,255,0.06),transparent_60%),linear-gradient(to_bottom,rgba(0,0,0,0.0),hsl(var(--background)))]" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.24] saturate-0"
          style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/65 to-background" />
        <div className="absolute inset-0 opacity-70 [background:radial-gradient(520px_circle_at_var(--mx)_var(--my),hsl(var(--primary)/0.22),transparent_60%)]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`max-w-3xl ${isRTL ? 'ml-auto text-right' : 'mr-auto text-left'}`}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 mb-6 animate-in fade-in-0 slide-in-from-bottom-2 duration-700">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-medium">{t('hero.title')}</span>
            <Sparkles className="w-4 h-4 text-primary" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-white animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
            <span className="block">{t('hero.name')}</span>
            <span className="block text-gradient">{t('hero.surname')}</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-150">
            {isRTL ? (
              <>
                <span className="text-white/90">{t('hero.automation')}</span> {t('hero.integration')}
              </>
            ) : (
              <>
                <span className="text-white/90">{t('hero.automation')}</span> & <span className="text-white/90">{t('hero.integration')}</span>
              </>
            )}
          </p>

          <p className="mt-5 text-muted-foreground max-w-2xl animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
            {t('hero.description')}
          </p>

          <div className={`mt-10 flex flex-col sm:flex-row gap-3 ${isRTL ? 'sm:justify-end' : 'sm:justify-start'} animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-300`}>
            <MagneticButton
              size="lg"
              onClick={() => scrollToSection('#projects')}
              className="rounded-full px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/15"
            >
              {t('hero.viewWork')}
            </MagneticButton>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#contact')}
              className="rounded-full px-8 py-6 border-white/15 bg-white/0 hover:bg-white/5 text-white"
            >
              {t('hero.contactMe')}
            </Button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <button
            onClick={() => scrollToSection('#about')}
            className="group flex flex-col items-center gap-3 text-white/60 hover:text-white transition-colors"
          >
            <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
            <span className="w-10 h-10 rounded-full border border-white/10 bg-white/5 grid place-items-center group-hover:bg-white/10 transition-colors animate-in fade-in-0 duration-700 delay-500">
              <ArrowDown className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
