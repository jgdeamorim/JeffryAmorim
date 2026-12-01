import { ArrowRight, ChevronDown, Menu, Sparkles, X } from 'lucide-react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const SERVICE_ITEMS = [
  'Sites & Landing Pages',
  'Automação & Agentes',
  'Sistemas Full-Stack',
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen && !servicesOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setServicesOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, servicesOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-all duration-200',
          scrolled
            ? 'border-white/10 bg-[#0c0c0c]/75 shadow-lg backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-20 lg:h-24 max-w-[1340px] items-center justify-between gap-4 px-5">
          <a href="#topo" className="inline-flex items-center shrink-0" aria-label="Jeferson Amorim — Início">
            <img
              src="/assets/brand/jeferson-amorim.svg"
              alt="Jeferson Amorim"
              className="h-9 sm:h-10 lg:h-11 w-auto"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-200" aria-label="Navegação principal">
            <a href="#sobre" className="hover:text-accent transition-colors">Sobre mim</a>
            <div className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <span>Serviços</span>
                <ChevronDown className={cn('h-4 w-4 text-accent transition-transform', servicesOpen && 'rotate-180')} />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full mt-3 w-56 rounded-xl border border-white/10 bg-neutral-950/95 p-2 shadow-xl backdrop-blur-md">
                  {SERVICE_ITEMS.map((item) => (
                    <a
                      key={item}
                      href="#servicos"
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-neutral-200 hover:bg-white/5 hover:text-accent"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a href="#cases" className="hover:text-accent transition-colors">Cases</a>
            <a href="#contato" className="hover:text-accent transition-colors">Contato</a>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled
              title="Demonstração em preparação"
              aria-label="Testar Agentes — demonstração própria a definir"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Testar Agentes</span>
            </Button>
            <a
              href="#contato"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-accent px-5 py-2 text-sm font-medium text-white hover:bg-accent hover:text-neutral-950 transition-colors"
            >
              <span>Lançar Projeto</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <a
              href="#contato"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-accent px-3.5 py-1.5 text-xs font-medium text-white"
            >
              <span>Lançar Projeto</span>
            </a>
            <button
              type="button"
              aria-label="Abrir navegação"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-neutral-900/70 text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
            />
            <m.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              aria-label="Menu móvel"
              className="fixed inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col justify-between border-l border-white/10 bg-[#0b0b0b] p-6 shadow-2xl"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <img src="/assets/brand/jeferson-amorim.svg" alt="Jeferson Amorim" className="h-8 w-auto" />
                  <button
                    type="button"
                    aria-label="Fechar navegação"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-neutral-300"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1 text-base font-medium text-neutral-200">
                  <a href="#sobre" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/5 hover:text-accent">
                    Sobre mim
                  </a>
                  <a href="#servicos" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/5 hover:text-accent">
                    Serviços
                  </a>
                  <a href="#cases" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/5 hover:text-accent">
                    Cases
                  </a>
                  <a href="#contato" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-3 hover:bg-white/5 hover:text-accent">
                    Contato
                  </a>
                </nav>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  disabled
                  title="Demonstração em preparação"
                >
                  <Sparkles className="h-4 w-4 text-accent" />
                  <span>Testar Agentes</span>
                </Button>
                <a
                  href="#contato"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-neutral-950"
                >
                  <span>Lançar Projeto</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </m.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
