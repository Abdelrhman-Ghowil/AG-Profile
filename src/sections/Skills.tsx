import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { 
  Zap, 
  FileSpreadsheet, 
  Mail, 
  MessageSquare, 
  CheckSquare,
  Code,
  GitBranch,
  Database,
  Server,
  Layout
} from 'lucide-react'

const Skills = () => {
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

  const automationTools = [
    { name: 'Zapier', icon: Zap, color: 'from-lime-300 to-emerald-200' },
    { name: 'Make.com', icon: GitBranch, color: 'from-lime-300 to-emerald-200' },
    { name: 'Google App Script', icon: Code, color: 'from-lime-300 to-emerald-200' },
    { name: 'Google Sheets', icon: FileSpreadsheet, color: 'from-lime-300 to-emerald-200' },
    { name: 'ClickUp', icon: CheckSquare, color: 'from-lime-300 to-emerald-200' },
    { name: 'Gmail', icon: Mail, color: 'from-lime-300 to-emerald-200' },
    { name: 'Slack', icon: MessageSquare, color: 'from-lime-300 to-emerald-200' },
  ]

  const technicalSkills = [
    { 
      category: 'Frontend', 
      skills: [
        { name: 'React / Next.js', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML5 / CSS3 / Tailwind', level: 95 },
      ],
      icon: Layout,
      color: 'from-lime-300 to-emerald-200'
    },
    { 
      category: 'Backend', 
      skills: [
        { name: 'Python', level: 90 },
        { name: 'Node.js', level: 80 },
        { name: 'SQL / Database', level: 85 },
      ],
      icon: Server,
      color: 'from-lime-300 to-emerald-200'
    },
    { 
      category: 'Automation', 
      skills: [
        { name: 'API Integration', level: 95 },
        { name: 'Workflow Automation', level: 90 },
        { name: 'Data Processing', level: 88 },
      ],
      icon: Zap,
      color: 'from-lime-300 to-emerald-200'
    },
    { 
      category: 'Tools', 
      skills: [
        { name: 'Git / GitHub', level: 85 },
        { name: 'Docker', level: 70 },
        { name: 'Cloud Services', level: 75 },
      ],
      icon: Database,
      color: 'from-lime-300 to-emerald-200'
    },
  ]

  const softSkills = [
    'teamwork',
    'creative',
    'organization',
    'problem',
    'communication',
    'time',
  ]

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-primary text-sm font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {t('skills.badge')}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">{t('skills.title').split(' ')[0]} </span>
            <span className="text-gradient">{t('skills.title').split(' ').slice(1).join(' ')}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Automation Tools Grid */}
        <div className={`mb-16 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">{t('skills.automationTools')}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {automationTools.map((tool, index) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02] group cursor-pointer"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl border border-primary/25 bg-primary/15 flex items-center justify-center shadow-lg shadow-primary/10 group-hover:shadow-primary/15 transition-shadow">
                  <tool.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-white font-semibold mb-1">{tool.name}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills - Professional Cards */}
        <div className={`mb-16 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">{t('skills.technicalSkills')}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {technicalSkills.map((category, catIndex) => (
              <div
                key={category.category}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:bg-white/[0.06] transition-all duration-300 hover:scale-[1.02]"
                style={{ animationDelay: `${catIndex * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl border border-primary/25 bg-primary/15 flex items-center justify-center shadow-lg shadow-primary/10">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">{category.category}</h4>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm text-white/80">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-lime-300 to-emerald-200 transition-all duration-1000 ease-out"
                          style={{ 
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${catIndex * 200 + skillIndex * 100 + 500}ms`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills & Languages */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Soft Skills */}
          <div className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h3 className="text-xl font-bold text-white mb-6">{t('skills.softSkills')}</h3>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full border border-primary/20 bg-primary/10 text-white text-sm font-medium hover:bg-primary/15 transition-all duration-300"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {t(`softSkills.${skill}`)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-xl font-bold text-white mb-6">{t('skills.languages')}</h3>
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl border border-primary/25 bg-primary/15 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">AR</span>
                    </div>
                    <span className="text-white">{t('skills.arabic')}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{t('skills.native')}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">EN</span>
                    </div>
                    <span className="text-white">{t('skills.english')}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{t('skills.fluent')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
