import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Briefcase, GraduationCap, Award, TrendingUp } from 'lucide-react'

const About = () => {
  const { t } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: Briefcase, label: t('about.stats.years'), value: '+3', color: 'blue' },
    { icon: TrendingUp, label: t('about.stats.projects'), value: '+10', color: 'purple' },
    { icon: Award, label: t('about.stats.certificates'), value: '+5', color: 'cyan' },
    { icon: GraduationCap, label: t('about.stats.specialization'), value: '1', color: 'pink' },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4">
            {t('about.badge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">{t('about.title').split(' ')[0]} </span>
            <span className="text-gradient">{t('about.title').split(' ').slice(1).join(' ')}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="glass-effect rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                {t('about.subtitle')}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t('about.description1')}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                {t('about.description2')}
              </p>
            </div>

            {/* Experience Card */}
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{t('about.experience.title')}</h4>
                  <p className="text-sm text-muted-foreground">{t('about.experience.company')}</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                {t('about.experience.description')}
              </p>
            </div>

            {/* Education Card */}
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{t('about.education.title')}</h4>
                  <p className="text-sm text-muted-foreground">{t('about.education.university')}</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm">
                {t('about.education.degree')}
              </p>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className={`grid grid-cols-2 gap-6 transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-effect rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-${stat.color}-500/20 flex items-center justify-center group-hover:bg-${stat.color}-500/30 transition-colors`}>
                  <stat.icon className={`w-8 h-8 text-${stat.color}-400`} />
                </div>
                <div className="text-4xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
