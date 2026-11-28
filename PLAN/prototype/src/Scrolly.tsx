import { useState } from 'react'
import Globe from './Globe'
import { chapter, steps } from './data'
import { useActiveStep } from './hooks'
import { Cited, LetterViewer, MediaFigure } from './letter'

export default function Scrolly() {
  const active = useActiveStep(steps.length, '-40% 0px -40% 0px')
  const [cite, setCite] = useState<string | null>(null)
  const step = active >= 0 ? steps[active] : null
  const pct = ((active + 1) / steps.length) * 100

  return (
    <div className="themed min-h-screen">
      <div className={`frost ${step?.frost ? 'on' : ''}`} />
      <div className="fixed inset-0 z-0">
        <Globe active={active < 0 ? -1 : active} span={2.4} offsetX={0.18} className="h-full w-full max-lg:h-[45vh]" />
      </div>
      <div className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-3 font-ui text-xs uppercase tracking-[0.2em]">
        <span className="font-semibold">Before He Was Fred</span>
        <span className="text-muted">Chapter 3 of 6</span>
      </div>
      <div className="fixed inset-x-0 top-0 z-30 h-0.5 bg-line"><div className="h-full bg-accent transition-all duration-700" style={{ width: `${pct}%` }} /></div>

      {step && (
        <div className="pointer-events-none fixed bottom-6 right-6 z-20 text-right max-lg:hidden">
          <div className="head text-5xl font-bold leading-none opacity-90">{step.date.split('·')[0]}</div>
          <div className="mt-1 font-ui text-xs uppercase tracking-[0.2em] text-muted">{step.kind === 'leg' ? step.mode : step.title}</div>
        </div>
      )}

      <div className="relative z-10">
        <section data-step={-1} className="flex min-h-screen items-center px-6 lg:px-16">
          <div className="max-w-xl rounded-md bg-paper/85 p-8 backdrop-blur-sm lg:p-10">
            <div className="font-ui text-xs uppercase tracking-[0.25em] text-accent">Chapter {chapter.n}</div>
            <h1 className="head mt-3 text-5xl font-bold leading-[1.05] lg:text-6xl">{chapter.title}</h1>
            <div className="mt-3 font-ui text-sm text-muted">{chapter.dates}</div>
            <p className="mt-6 text-lg leading-relaxed text-ink2">{chapter.dek}</p>
            <div className="mt-8 font-ui text-xs uppercase tracking-[0.2em] text-muted">Scroll ↓</div>
          </div>
        </section>

        {steps.map((s, i) => (
          <section key={s.id} data-step={i} className="flex min-h-[110vh] items-center px-4 max-lg:items-end max-lg:pt-[45vh] lg:px-16">
            <article className={`max-w-[480px] rounded-md border border-line bg-paper/92 p-7 shadow-2xl backdrop-blur-sm transition-all duration-700 ${i === active ? 'opacity-100' : 'opacity-60'}`}>
              <div className="font-ui text-[11px] uppercase tracking-[0.2em] text-accent">
                {s.kind === 'stop' ? 'Stop' : 'On the road'} · {s.date}
              </div>
              <h2 className="head mt-2 text-3xl font-bold">{s.title}</h2>
              {s.kind === 'leg' && <div className="mt-1 font-ui text-sm text-muted">by {s.mode}</div>}
              {s.text.map((t, j) => (
                <p key={j} className="mt-4 text-[16px] leading-[1.75]"><Cited text={t} onCite={setCite} /></p>
              ))}
              {s.media?.[0] && <MediaFigure m={s.media[0]} className="mt-6" />}
              {s.context && (
                <div className="mt-6 border-t border-line pt-4">
                  <div className="font-ui text-[11px] uppercase tracking-[0.2em] text-muted">{s.context.title}</div>
                  <p className="mt-1 text-sm leading-relaxed text-ink2">{s.context.body}</p>
                </div>
              )}
            </article>
          </section>
        ))}

        <section className="flex min-h-[80vh] items-center justify-center px-6">
          <a className="head rounded-md bg-accent px-8 py-5 text-xl font-bold text-paper shadow-2xl">Continue: Through the Earthquake Ruins →</a>
        </section>
      </div>

      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-[560px] transform overflow-y-auto border-l border-line bg-paper p-6 shadow-2xl transition-transform duration-500 ${cite ? 'translate-x-0' : 'translate-x-full'}`}>
        <button className="mb-4 font-ui text-sm text-accent" onClick={() => setCite(null)}>✕ Back to the map</button>
        {cite && <LetterViewer id={cite} onChange={setCite} />}
      </div>
    </div>
  )
}
