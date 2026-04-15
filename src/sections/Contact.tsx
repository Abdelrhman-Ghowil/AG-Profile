import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Mail, Phone, MapPin, Send, Linkedin, Github, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

const Contact = () => {
  const { t, i18n } = useTranslation()
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const { toast } = useToast()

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    toast({
      title: t('contact.form.success'),
      description: t('contact.form.successDesc'),
    })
    
    setFormData({ name: '', email: '', message: '' })
  }

  const isRTL = i18n.language === 'ar'

  const contactInfo = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'aghowil22@gmail.com',
      href: 'mailto:aghowil22@gmail.com',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '+20 127 119 2973',
      href: 'tel:+201271192973',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: MapPin,
      label: t('contact.location'),
      value: t('contact.locationValue'),
      href: null,
      color: 'from-blue-500 to-cyan-500',
    },
  ]

  const socialLinks = [
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: '#',
      color: 'from-blue-600 to-blue-700',
    },
    {
      icon: Github,
      label: 'GitHub',
      href: '#',
      color: 'from-gray-600 to-gray-700',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/201271192973',
      color: 'from-green-500 to-green-600',
    },
  ]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="absolute top-40 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-primary text-sm font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            {t('contact.badge')}
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-white">{t('contact.title').split(' ').slice(0, -1).join(' ')} </span>
            <span className="text-gradient">{t('contact.title').split(' ').slice(-1)}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div
                  key={info.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex items-center gap-4 hover:bg-white/[0.06] transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-2xl border border-primary/25 bg-primary/15 flex items-center justify-center shadow-lg shadow-primary/10 group-hover:shadow-primary/15 transition-shadow">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-white font-medium hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-4">{t('contact.followMe')}</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
                    title={social.label}
                  >
                    <social.icon className="w-5 h-5 text-white/80" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Message */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-2">{t('contact.available')}</h3>
              <p className="text-muted-foreground text-sm">
                {t('contact.availableText')}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="font-display text-xl font-semibold text-white mb-6">{t('contact.form.title')}</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">{t('contact.form.name')}</label>
                  <Input
                    type="text"
                    placeholder={t('contact.form.namePlaceholder')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">{t('contact.email')}</label>
                  <Input
                    type="email"
                    placeholder={t('contact.form.emailPlaceholder')}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted-foreground mb-2">{t('contact.form.message')}</label>
                  <Textarea
                    placeholder={t('contact.form.messagePlaceholder')}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary min-h-[150px]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 rounded-2xl shadow-lg shadow-primary/15 transition-all duration-300 hover:shadow-primary/25"
                >
                  <Send className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {t('contact.form.send')}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
