import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { HeroSection } from '@/components/HeroSection'
import { SiteHeader } from '@/components/SiteHeader'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <div className="min-h-screen bg-surface text-neutral-100">
          <SiteHeader />
          <main>
            <HeroSection />
            <section id="sobre" className="mx-auto max-w-[1340px] px-5 py-20 border-t border-white/10">
              <p className="text-xs font-mono uppercase tracking-widest text-accent">Em preparação — Fase 3</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Seções autorais em migração gradual</h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-400">
                Base React 19.3 + Vite 8.4 + Tailwind CSS v4 + shadcn/ui + Motion validada conforme ADR-0002.
              </p>
            </section>
          </main>
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}
