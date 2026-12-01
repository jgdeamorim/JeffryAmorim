import { Code2, Layers, Terminal } from 'lucide-react'

export default function App() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16">
      <section className="max-w-2xl w-full space-y-6 border border-neutral-800 bg-neutral-900/60 rounded-2xl p-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-accent">
          <Terminal className="w-4 h-4" />
          <span>jeffryamorim.pages.dev</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Jeferson Amorim
        </h1>

        <p className="text-neutral-300 leading-relaxed">
          Base moderna React 19.3 + Vite 8.4 + Tailwind CSS 4.3 preparada para evolução gradual, mantendo{' '}
          <code className="text-accent">public/</code> como saída estática atual.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Code2 className="w-4 h-4 text-accent" />
              <span>Stack Latest</span>
            </div>
            <p className="text-xs text-neutral-400">React 19.3, TypeScript, Vite 8.4 e Tailwind CSS v4.</p>
          </div>
          <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-4 space-y-1">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Layers className="w-4 h-4 text-accent" />
              <span>Governança BLAKE3</span>
            </div>
            <p className="text-xs text-neutral-400">OODA-BOA, TensorURN e selo determinístico em Redis/Qdrant.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
