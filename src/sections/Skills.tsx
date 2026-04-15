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
    { name: 'Zapier', icon: Zap, color: 'from-orange-400 to-red-500' },
    { name: 'Make.com', icon: GitBranch, color: 'from-purple-400 to-pink-500' },
    { name: 'Google App Script', icon: Code, color: 'from-green-400 to-blue-500' },
    { name: 'Google Sheets', icon: FileSpreadsheet, color: 'from-green-400 to-emerald-500' },
    { name: 'ClickUp', icon: CheckSquare, color: 'from-purple-400 to-indigo-500' },
    { name: 'Gmail', icon: Mail, color: 'from-red-400 to-orange-500' },
    { name: 'Slack', icon: MessageSquare, color: 'from-purple-400 to-pink-500' },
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
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      category: 'Backend', 
      skills: [
        { name: 'Python', level: 90 },
        { name: 'Node.js', level: 80 },
        { name: 'SQL / Database', level: 85 },
      ],
      icon: Server,
      color: 'from-green-500 to-emerald-500'
    },
    { 
      category: 'Automation', 
      skills: [
        { name: 'API Integration', level: 95 },
        { name: 'Workflow Automation', level: 90 },
        { name: 'Data Processing', level: 88 },
      ],
      icon: Zap,
      color: 'from-orange-500 to-red-500'
    },
    { 
      category: 'Tools', 
      skills: [
        { name: 'Git / GitHub', level: 85 },
        { name: 'Docker', level: 70 },
        { name: 'Cloud Services', level: 75 },
      ],
      icon: Database,
      color: 'from-purple-500 to-pink-500'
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
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-40 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-4">
            {t('skills.badge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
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
                className="glass-effect rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 group cursor-pointer"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}>
                  <tool.icon className="w-7 h-7 text-white" />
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
                className="glass-effect rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]"
                style={{ animationDelay: `${catIndex * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                    <category.icon className="w-5 h-5 text-white" />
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
                          className={`h-full rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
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
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/10 text-white text-sm font-medium hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300"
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
            <div className="glass-effect rounded-2xl p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">AR</span>
                    </div>
                    <span className="text-white">{t('skills.arabic')}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{t('skills.native')}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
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
