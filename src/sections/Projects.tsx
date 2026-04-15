import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import TiltCard from '@/components/TiltCard'
import { projects as allProjects } from '@/content/projects'
import { startViewTransition } from '@/lib/start-view-transition'

const Projects = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setIsVisible(true)
      observer.disconnect()
    }, { threshold: 0.12 })

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const isRTL = i18n.language === 'ar'
  const featuredProjects = useMemo(() => allProjects.filter((p) => p.featured), [])
  const otherProjects = useMemo(() => allProjects.filter((p) => !p.featured), [])

  const openProject = async (slug: string) => {
    await startViewTransition(() => {
      navigate(`/projects/${slug}`)
    })
  }

  return (
    <section id="projects" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-primary text-sm font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {t('projects.badge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">{t('projects.title').split(' ')[0]} </span>
            <span className="text-gradient">{t('projects.title').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">{t('projects.subtitle')}</p>
        </div>

        {featuredProjects.length > 0 && (
          <div className={`mb-14 transition-all duration-700 delay-150 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center justify-between gap-4 mb-6">
              <h3 className="text-xl font-semibold text-white">{t('projects.featured')}</h3>
              <div className="h-px flex-1 bg-gradient-to-r from-white/0 via-white/10 to-white/0" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {featuredProjects.map((project, index) => {
                const vtName = `project-${project.slug}`
                return (
                  <TiltCard
                    key={project.id}
                    onClick={() => openProject(project.slug)}
                    className={`group text-left rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${index * 90 + 120}ms` }}
                  >
                    <div className="relative h-60 overflow-hidden">
                      <img
                        src={project.image}
                        alt={t(`projects.items.${project.id}.title`)}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                        style={{ viewTransitionName: vtName } as React.CSSProperties}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
                      <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} w-12 h-12 rounded-2xl border border-primary/25 bg-primary/15 grid place-items-center`}>
                        <project.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className={`absolute bottom-4 ${isRTL ? 'left-4' : 'right-4'} px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-white/80`}>
                        {t('projects.featuredBadge')}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-2xl font-bold text-white tracking-tight group-hover:text-gradient transition-colors">
                          {t(`projects.items.${project.id}.title`)}
                        </h3>
                        <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 grid place-items-center group-hover:bg-white/10 transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4 text-white/80" />
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-4 line-clamp-2">{t(`projects.items.${project.id}.description`)}</p>

                      <div className="flex flex-wrap gap-2">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span key={tag} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-white/70">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                )
              })}
            </div>
          </div>
        )}

        <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-semibold text-white">{t('projects.other')}</h3>
            <div className="h-px flex-1 bg-gradient-to-r from-white/0 via-white/10 to-white/0" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <TiltCard
                key={project.id}
                onClick={() => openProject(project.slug)}
                className={`group text-left rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 70 + 220}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={t(`projects.items.${project.id}.title`)}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    style={{ viewTransitionName: `project-${project.slug}` } as React.CSSProperties}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
                  <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} w-11 h-11 rounded-2xl border border-primary/25 bg-primary/15 grid place-items-center`}>
                    <project.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xl font-bold text-white tracking-tight group-hover:text-gradient transition-colors mb-2">
                    {t(`projects.items.${project.id}.title`)}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{t(`projects.items.${project.id}.description`)}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
