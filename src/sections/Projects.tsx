import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ExternalLink, Github, Zap, Database, Search, Image as ImageIcon, Bell, Users, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const Projects = () => {
  const { t, i18n } = useTranslation()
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
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const isRTL = i18n.language === 'ar'

  const projects = [
    {
      id: 'hrEval',
      image: '/project-hr-eval.jpg',
      icon: Users,
      tags: ['React', 'TypeScript', 'Tailwind', 'Django', 'PostgreSQL'],
      color: 'from-blue-500 to-indigo-500',
      link: 'https://hr-evaluation-system.vercel.app/',
      repo: 'https://github.com/Abdelrhman-Ghowil/HR-Evaluation-System',
      featured: true,
    },
    {
      id: 'realEstate',
      image: '/project-real-estate.jpg',
      icon: Home,
      tags: ['React', 'TypeScript', 'Google Maps API', 'Tailwind'],
      color: 'from-orange-500 to-amber-500',
      link: 'https://ninja-real-estate-peach.vercel.app/',
      repo: 'https://github.com/Abdelrhman-Ghowil/ninja-real-estate',
      featured: true,
    },
    {
      id: 'hr',
      image: '/project-hr.jpg',
      icon: Database,
      tags: ['ClickUp', 'Zapier', 'Google Sheets', 'Gmail', 'PandaDoc'],
      color: 'from-cyan-500 to-blue-500',
      link: null,
      repo: null,
      featured: false,
    },
    {
      id: 'photomater',
      image: '/project-photomater.jpg',
      icon: ImageIcon,
      tags: ['AI', 'Image Processing', 'Automation'],
      color: 'from-purple-500 to-pink-500',
      link: 'https://photo-master.onshobbak.com/',
      repo: null,
      featured: false,
    },
    {
      id: 'seo',
      image: '/project-seo.jpg',
      icon: Search,
      tags: ['Google App Script', 'Google Sheets', 'SEO', 'Analytics'],
      color: 'from-green-500 to-emerald-500',
      link: null,
      repo: null,
      featured: false,
    },
    {
      id: 'scraping',
      image: '/project-scraping.jpg',
      icon: Zap,
      tags: ['Python', 'Web Scraping', 'Data Extraction', 'Streamlit'],
      color: 'from-red-500 to-orange-500',
      link: 'https://scrap-hunger.streamlit.app/',
      repo: null,
      featured: false,
    },
    {
      id: 'certs',
      image: '/project-certs.jpg',
      icon: Bell,
      tags: ['ClickUp', 'Slack', 'Gmail', 'Automation'],
      color: 'from-yellow-500 to-amber-500',
      link: null,
      repo: null,
      featured: false,
    },
  ]

  // Separate featured and other projects
  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4">
            {t('projects.badge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">{t('projects.title').split(' ')[0]} </span>
            <span className="text-gradient">{t('projects.title').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className={`mb-12 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"></span>
              {t('projects.featured')}
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredProjects.map((project, index) => (
                <Dialog key={project.id}>
                  <DialogTrigger asChild>
                    <div
                      className={`group glass-effect rounded-2xl overflow-hidden cursor-pointer hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl border border-blue-500/20 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${index * 100 + 200}ms` }}
                    >
                      {/* Image */}
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={project.image}
                          alt={t(`projects.items.${project.id}.title`)}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                        
                        {/* Featured Badge */}
                        <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} px-3 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium`}>
                          {t('projects.featuredBadge')}
                        </div>
                        
                        {/* Icon Badge */}
                        <div className={`absolute bottom-4 ${isRTL ? 'left-4' : 'right-4'} w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                          <project.icon className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                          {t(`projects.items.${project.id}.title`)}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-2">
                          {t(`projects.items.${project.id}.description`)}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 rounded-md bg-white/5 text-xs text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Action */}
                        <div className={`flex items-center ${isRTL ? 'justify-start' : 'justify-between'}`}>
                          <span className="text-sm text-blue-400 group-hover:text-blue-300 transition-colors">
                            {t('projects.viewDetails')}
                          </span>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>

                  <DialogContent className={`max-w-2xl bg-background/95 backdrop-blur-xl border-white/10 ${isRTL ? 'rtl' : 'ltr'}`}>
                    <DialogHeader>
                      <DialogTitle className={`text-2xl font-bold text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                        {t(`projects.items.${project.id}.title`)}
                      </DialogTitle>
                      <DialogDescription className={`${isRTL ? 'text-right' : 'text-left'} text-muted-foreground`}>
                        {t(`projects.items.${project.id}.description`)}
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="mt-4">
                      <img
                        src={project.image}
                        alt={t(`projects.items.${project.id}.title`)}
                        className="w-full h-64 object-cover rounded-xl mb-6"
                      />
                      
                      <p className={`text-white mb-6 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                        {t(`projects.items.${project.id}.details`)}
                      </p>

                      <div className="mb-6">
                        <h4 className={`text-white font-semibold mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>{t('projects.technologies')}:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white text-sm`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1"
                          >
                            <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                              <ExternalLink className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                              {t('projects.visitSite')}
                            </Button>
                          </a>
                        )}
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1"
                          >
                            <Button variant="outline" className="w-full border-white/20 hover:bg-white/10">
                              <Github className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                              {t('projects.viewCode')}
                            </Button>
                          </a>
                        )}
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </div>
        )}

        {/* Other Projects */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-500"></span>
            {t('projects.other')}
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Dialog key={project.id}>
                <DialogTrigger asChild>
                  <div
                    className={`group glass-effect rounded-2xl overflow-hidden cursor-pointer hover:bg-white/10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${(index + featuredProjects.length) * 100 + 200}ms` }}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={t(`projects.items.${project.id}.title`)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                      
                      {/* Icon Badge */}
                      <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} w-10 h-10 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center shadow-lg`}>
                        <project.icon className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                        {t(`projects.items.${project.id}.title`)}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {t(`projects.items.${project.id}.description`)}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 rounded-md bg-white/5 text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 3 && (
                          <span className="px-2 py-1 rounded-md bg-white/5 text-xs text-muted-foreground">
                            +{project.tags.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Action */}
                      <div className={`flex items-center ${isRTL ? 'justify-start' : 'justify-between'}`}>
                        <span className="text-sm text-blue-400 group-hover:text-blue-300 transition-colors">
                          {t('projects.viewDetails')}
                        </span>
                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </div>
                </DialogTrigger>

                <DialogContent className={`max-w-2xl bg-background/95 backdrop-blur-xl border-white/10 ${isRTL ? 'rtl' : 'ltr'}`}>
                  <DialogHeader>
                    <DialogTitle className={`text-2xl font-bold text-white ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t(`projects.items.${project.id}.title`)}
                    </DialogTitle>
                    <DialogDescription className={`${isRTL ? 'text-right' : 'text-left'} text-muted-foreground`}>
                      {t(`projects.items.${project.id}.description`)}
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="mt-4">
                    <img
                      src={project.image}
                      alt={t(`projects.items.${project.id}.title`)}
                      className="w-full h-64 object-cover rounded-xl mb-6"
                    />
                    
                    <p className={`text-white mb-6 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                      {t(`projects.items.${project.id}.details`)}
                    </p>

                    <div className="mb-6">
                      <h4 className={`text-white font-semibold mb-3 ${isRTL ? 'text-right' : 'text-left'}`}>{t('projects.technologies')}:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white text-sm`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                          <ExternalLink className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                          {t('projects.visitSite')}
                        </Button>
                      </a>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
