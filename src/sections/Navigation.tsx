import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, Globe } from 'lucide-react'
import { startViewTransition } from '@/lib/start-view-transition'

const Navigation = () => {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Update document direction when language changes
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  const navItems = [
    { label: t('nav.home'), href: 'hero' },
    { label: t('nav.about'), href: 'about' },
    { label: t('nav.skills'), href: 'skills' },
    { label: t('nav.projects'), href: 'projects' },
    { label: t('nav.contact'), href: 'contact' },
  ]

  const isHome = location.pathname === '/'

  const scrollOrNavigateToSection = async (id: string) => {
    if (isHome) {
      const element = document.getElementById(id)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    } else {
      await startViewTransition(() => {
        navigate('/', { state: { scrollTo: id } })
      })
    }
    setIsMobileMenuOpen(false)
  }

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
    setIsLangMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/70 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="font-display text-xl text-white tracking-tight">AG</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollOrNavigateToSection(item.href)}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-primary/0 via-primary to-primary/0 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors text-sm text-white/80"
              >
                <Globe className="w-4 h-4" />
                <span>{t(`language.${i18n.language}`)}</span>
              </button>

              {isLangMenuOpen && (
                <div className="absolute top-full mt-2 right-0 w-32 glass-effect rounded-2xl overflow-hidden shadow-xl">
                  <button
                    onClick={() => changeLanguage('ar')}
                    className={`w-full px-4 py-3 text-right hover:bg-white/10 transition-colors text-sm ${
                      i18n.language === 'ar' ? 'text-primary' : 'text-white'
                    }`}
                  >
                    {t('language.ar')}
                  </button>
                  <button
                    onClick={() => changeLanguage('en')}
                    className={`w-full px-4 py-3 text-right hover:bg-white/10 transition-colors text-sm ${
                      i18n.language === 'en' ? 'text-primary' : 'text-white'
                    }`}
                  >
                    {t('language.en')}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile Language Switcher */}
            <button
              onClick={() => changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-sm text-white/80"
            >
              <Globe className="w-4 h-4" />
              <span>{i18n.language === 'ar' ? 'EN' : 'AR'}</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-full border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollOrNavigateToSection(item.href)}
                  className={`text-muted-foreground hover:text-white transition-colors duration-200 py-2 ${
                    i18n.language === 'ar' ? 'text-right' : 'text-left'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
