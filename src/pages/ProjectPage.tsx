import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { getProjectBySlug, projects } from '@/content/projects'
import { startViewTransition } from '@/lib/start-view-transition'

export default function ProjectPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const project = useMemo(() => (slug ? getProjectBySlug(slug) : undefined), [slug])
  const nextProject = useMemo(() => {
    if (!project) return undefined
    const idx = projects.findIndex((p) => p.slug === project.slug)
    if (idx < 0) return undefined
    return projects[(idx + 1) % projects.length]
  }, [project])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [slug])

  if (!project) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full glass-effect rounded-2xl p-6 text-center">
          <div className="text-white text-lg font-semibold mb-2">Not found</div>
          <div className="text-muted-foreground mb-6">This project does not exist.</div>
          <Button asChild className="w-full">
            <Link to="/">Back home</Link>
          </Button>
        </div>
      </div>
    )
  }

  const vtName = `project-${project.slug}`

  const onBack = async () => {
    await startViewTransition(() => {
      navigate('/', { state: { scrollTo: 'projects' } })
    })
  }

  return (
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 mb-10">
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors"
          >
            <span className="w-9 h-9 rounded-full border border-white/10 bg-white/5 grid place-items-center group-hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </span>
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2">
            {project.link && (
              <Button asChild className="rounded-full px-5">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Visit
                </a>
              </Button>
            )}
            {project.repo && (
              <Button asChild variant="outline" className="rounded-full px-5 border-white/15 bg-white/0 hover:bg-white/5">
                <a href={project.repo} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </a>
              </Button>
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <img
                src={project.image}
                alt={t(`projects.items.${project.id}.title`)}
                className="w-full h-[360px] sm:h-[420px] object-cover"
                style={{ viewTransitionName: vtName } as React.CSSProperties}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-primary/15 border border-primary/20 grid place-items-center">
                    <project.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {project.year ? <span>{project.year}</span> : null}
                    {project.year && project.role ? <span className="mx-2 text-white/20">•</span> : null}
                    {project.role ? <span>{project.role}</span> : null}
                  </div>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {t(`projects.items.${project.id}.title`)}
                </h1>
                <p className="mt-3 text-muted-foreground max-w-2xl">
                  {t(`projects.items.${project.id}.description`)}
                </p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="glass-effect rounded-2xl p-6">
              <div className="text-sm font-medium text-white mb-3">Overview</div>
              <div className="text-sm text-muted-foreground leading-relaxed">
                {t(`projects.items.${project.id}.details`)}
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <div className="text-sm font-medium text-white mb-3">Tech</div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-white/80 hover:bg-white/10 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-xl font-semibold text-white">Gallery</h2>
              <div className="text-sm text-muted-foreground">{project.gallery.length} shots</div>
            </div>

            <div className="relative px-12">
              <Carousel
                opts={{
                  loop: true,
                  align: 'start',
                }}
              >
                <CarouselContent>
                  {project.gallery.map((img) => (
                    <CarouselItem key={img}>
                      <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                        <img src={img} alt="" className="w-full h-[420px] object-cover" />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="border-white/10 bg-white/5 hover:bg-white/10" />
                <CarouselNext className="border-white/10 bg-white/5 hover:bg-white/10" />
              </Carousel>
            </div>
          </div>
        )}

        {nextProject && (
          <div className="mt-16">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden">
              <div className="p-6 sm:p-8 flex items-center justify-between gap-6">
                <div>
                  <div className="text-xs tracking-[0.3em] uppercase text-white/50 mb-2">Next</div>
                  <div className="font-display text-2xl text-white">
                    {t(`projects.items.${nextProject.id}.title`)}
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground line-clamp-2 max-w-2xl">
                    {t(`projects.items.${nextProject.id}.description`)}
                  </div>
                </div>
                <Button
                  onClick={() =>
                    startViewTransition(() => {
                      navigate(`/projects/${nextProject.slug}`)
                    })
                  }
                  className="rounded-full px-6 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Open
                </Button>
              </div>
              <div className="h-px bg-gradient-to-r from-white/0 via-primary/30 to-white/0" />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
