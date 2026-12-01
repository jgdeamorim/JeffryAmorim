import { Sparkles } from 'lucide-react'
import * as m from 'motion/react-m'
import { Button } from '@/components/ui/button'
import { HeroWordSlider } from '@/components/HeroWordSlider'

const SOCIAL_ITEMS = ['Instagram', 'LinkedIn', 'Behance'] as const

export function HeroSection() {
  return (
    <section id="topo" className="hero-portrait-backdrop relative min-h-[100svh] overflow-hidden">
      <div className="mx-auto flex min-h-[100svh] max-w-[1340px] flex-col justify-between gap-6 px-5 pt-28 pb-7 lg:pt-[clamp(148px,18svh,185px)] lg:pb-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-[clamp(180px,21vw,400px)]">
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <HeroWordSlider />
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="flex flex-col items-start gap-4 text-left"
          >
            <h2 className="text-[clamp(22px,5.2vw,32px)] lg:text-[clamp(22px,2.2vw,32px)] font-semibold leading-tight text-white">
              Inove. Desenvolva. Tenha sucesso. Rapidamente.
            </h2>
            <p className="max-w-[44ch] text-sm sm:text-base leading-relaxed text-neutral-300">
              Transforme suas ideias em soluções web de ponta. Desenvolvimento Web e Automações de alto desempenho,
              personalizados para o seu negócio.
            </p>
            <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-3 pt-1">
              <Button
                type="button"
                variant="primary"
                className="w-full sm:w-auto"
                disabled
                title="Demonstração em preparação"
                aria-label="Testar Agentes — demonstração própria a definir"
              >
                <Sparkles className="h-4 w-4" />
                <span>Testar Agentes</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full sm:w-auto"
                disabled
                title="Número do WhatsApp ainda não informado"
                aria-label="Falar no WhatsApp — número de contato a definir"
              >
                <span>Falar no WhatsApp</span>
              </Button>
            </div>
          </m.div>
        </div>

        <div className="flex items-center justify-center gap-2.5 lg:mt-[clamp(28px,5vh,56px)]">
          <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_#00ffc2]" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-medium text-neutral-200">
            Jeferson Amorim - Desenvolvedor &amp; Web Designer
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-t border-white/10 pt-4 lg:border-t-0 lg:pt-0">
          <p className="border-l-2 border-accent pl-3.5 text-sm sm:text-base text-neutral-300">
            Design com intenção. Código com cuidado.
          </p>
          <div className="flex flex-wrap items-center gap-2.5" aria-label="Perfis sociais">
            {SOCIAL_ITEMS.map((profile) => (
              <Button key={profile} type="button" variant="ghost" size="sm" disabled title="Link a definir">
                {profile}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
