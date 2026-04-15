import { useTranslation } from 'react-i18next'
import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const { t } = useTranslation()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background to-background/95" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-2">
              <div className="font-display text-2xl text-white tracking-tight">AG</div>
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            </div>
            <p className="text-sm text-muted-foreground">
              {t('footer.copyright', { year: currentYear })}
            </p>
          </div>

          {/* Made With Love */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{t('footer.madeWith')}</span>
            <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
            <span>{t('footer.using')}</span>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-muted-foreground hover:text-white transition-colors"
          >
            <span className="text-sm">{t('footer.backToTop')}</span>
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:border-primary/20 transition-all">
              <ArrowUp className="w-5 h-5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
