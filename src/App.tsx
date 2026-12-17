import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

const chapters = ['The Human Mind', 'Emotions & Identity', 'Research Discoveries', 'The Research Gap', 'The Purpose', 'The Variables', 'The Sample', 'The Research Tools', 'The Science of Analysis', 'The Final Thought']
const marks = ['◉', '◐', '≋', '◎', '⊕', '⤨', '⁙', '◈', '⌁', '✧']
const colors = ['#181423', '#251f33', '#e9e0ef', '#251921', '#e9e4f5', '#201b30', '#181f2c', '#282030', '#ece7e0', '#191322']
const pad = (i: number) => String(i).padStart(2, '0')
const portrait = '/neural-profile.webp'
const plate = '/proposal-plates/'
const fine = 'font-mono text-[12px] uppercase tracking-[.17em]'
const muted = 'text-[#b8b5c2]'
const accent = 'text-[#bdb1ff]'
const choice = 'min-h-11 border border-current/25 px-4 py-2 text-left text-sm transition hover:border-current aria-pressed:border-current aria-pressed:bg-current/10'

const studies = [
  ['1979', 'Rosenberg', 'Conceiving the Self', 'Distinguished the self-concept—the thoughts and feelings a person has about themselves—from narrower evaluations of personal worth.'],
  ['1990', 'Salovey & Mayer', 'Emotional Intelligence', 'Proposed an emotional intelligence framework involving appraisal and expression of emotion, regulation of emotion, and use of emotion.'],
  ['1996', 'Campbell et al.', 'Self-Concept Clarity', 'Defined clarity as the extent to which beliefs about the self are clearly defined, internally consistent, and stable.'],
  ['1998', 'Schutte et al.', 'Development and Validation of a Measure of Emotional Intelligence', 'Developed a 33-item self-report measure and evaluated its reliability and validity in initial studies.'],
  ['2004', 'Mayer, Salovey & Caruso', 'Emotional Intelligence: Theory, Findings, and Implications', 'Reviewed evidence for the ability model, which distinguishes perceiving, using, understanding, and managing emotion.'],
  ['2007', 'Petrides, Pita & Kokkinaki', 'The Location of Trait Emotional Intelligence in Personality Factor Space', 'Located trait emotional intelligence within personality factor space, supporting a distinction between emotional self-perceptions and ability measures.'],
]
const objectives = [
  ['Measure emotional intelligence', 'Assess self-reported emotional intelligence among young adults in the proposed Nandurbar City sample.'],
  ['Measure self-concept', 'Assess how participants describe and evaluate themselves using the selected self-concept inventory.'],
  ['Examine the relationship', 'Use Pearson’s correlation to estimate the direction and strength of the linear association between the two scale scores.'],
  ['Compare gender groups', 'Compare emotional intelligence and self-concept mean scores between the proposed male and female groups.'],
]
const instruments = [
  ['Emotional intelligence', 'Schutte Self-Report Emotional Intelligence Test', 'Schutte, Malouff, Hall, Haggerty, Cooper, Golden & Dornheim · 1998', 'A 33-item self-report scale of perceived emotional functioning.'],
  ['Self-concept', 'Self-Concept Questionnaire', 'R. K. Saraswat', 'A self-report inventory examining multiple domains of perceived self-concept, including social and educational domains.'],
]

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const shapes: Record<string, ReactNode> = {
    arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
    play: <path d="m9 5 11 7-11 7Z" />,
    close: <path d="m5 5 14 14M19 5 5 19" />,
    reset: <path d="M5 9a8 8 0 1 1 0 7M5 4v5h5" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{shapes[name]}</svg>
}

function PlateIcon({ file }: { file: string }) {
  return <img src={`${plate}${file}.svg`} width="18" height="18" className="brightness-0 invert" alt="" />
}

function Credits({ ending = false }: { ending?: boolean }) {
  return <div className={`grid grid-cols-2 gap-4 border-t border-white/15 pt-4 ${ending ? 'mt-9 max-w-lg' : 'mt-7 max-w-[470px]'}`}>
    <div><p className={`${fine} ${muted}`}>Presented by</p><p className="mt-1 font-strong text-[15px]">Farahin Khatik</p><p className="mt-1 text-sm text-[#b8b5c2]">M.A. Psychology</p></div>
    <div><p className={`${fine} ${muted}`}>Under the guidance of</p><p className="mt-1 font-strong text-[15px]">Dr. S. U. Ahire</p>{ending && <p className="mt-1 text-sm text-[#b8b5c2]">Department of Psychology &amp; Post Graduate Research Center, G. T. Patil College, Nandurbar</p>}</div>
  </div>
}

function ParticleField({ dissolve }: { dissolve: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0, alive = true, start = 0
    const rand = (i: number) => { const n = Math.sin(i * 78.233) * 43758.5453; return n - Math.floor(n) }
    const sparks = Array.from({ length: 115 }, (_, i) => [115 + rand(i+1)*565, 95 + rand(i+180)*390, rand(i+290)])
    let fragments: number[][] = []
    const img = new Image()
    if (dissolve) {
      img.onload = () => {
        if (!alive) return
        const source = document.createElement('canvas')
        source.width = 720; source.height = 576
        const c = source.getContext('2d')
        if (!c) return
        c.drawImage(img, 0, 0, 720, 576)
        const data = c.getImageData(0, 0, 720, 576).data
        fragments = []
        for (let y = 1; y < 576; y += 3) for (let x = 1; x < 720; x += 3) {
          const o = (y * 720 + x) * 4
          if (data[o+2] > 86 && rand(o) < .82) fragments.push([x, y, data[o+2]/255, rand(o+50), rand(o+11)])
        }
      }
      img.src = portrait
    }
    const draw = (ts: number) => {
      if (!start) start = ts
      const t = (ts - start) / 1000, progress = Math.min(1, Math.max(0, (t-1.2)/8))
      ctx.clearRect(0, 0, 720, 576)
      ctx.fillStyle = '#ccbdff'
      for (const [x, y, a] of sparks) {
        ctx.globalAlpha = (.12 + .48 * (1 + Math.sin(t*1.7 + x)) / 2) * a
        ctx.fillRect(x + Math.sin(t*.48 + y) * 9, y - Math.sin(t*.55 + x) * 6, 1 + a*1.75, 1+a*1.75)
      }
      if (dissolve && progress > 0) for (const [x, y, light, a, b] of fragments) {
        const drift = progress * progress
        ctx.globalAlpha = light * (.25 + .57 * (1-progress)) * Math.min(1, progress*4)
        ctx.fillRect(x + drift*(36+a*175) + Math.sin(t+y)*drift*8, y + drift*(b-.55)*240, 1.2+light, 1.2+light)
      }
      if (!dissolve || progress < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
    return () => { alive = false; cancelAnimationFrame(frame); img.onload = null }
  }, [dissolve])
  return <canvas ref={ref} width={720} height={576} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}

function NeuralPlate({ ending = false }: { ending?: boolean }) {
  const visual = useRef<HTMLDivElement>(null)
  const [assetOk, setAssetOk] = useState(true)
  function track(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const box = e.currentTarget.getBoundingClientRect()
    visual.current?.style.setProperty('--rx', `${(0.5-(e.clientY-box.top)/box.height)*8}deg`)
    visual.current?.style.setProperty('--ry', `${((e.clientX-box.left)/box.width-0.5)*10}deg`)
  }
  return <div onPointerMove={track} onPointerLeave={() => { visual.current?.style.removeProperty('--rx'); visual.current?.style.removeProperty('--ry') }} className="relative isolate aspect-[1.24] w-full [perspective:950px]">
    <div className="absolute inset-[4%_3%_7%_4%] border border-[#a99af7]/15" aria-hidden="true">
      {['top-0 left-0 border-t border-l','top-0 right-0 border-t border-r','bottom-0 left-0 border-b border-l','bottom-0 right-0 border-b border-r'].map(p => <span key={p} className={`absolute size-4 border-[#a99af7]/75 ${p}`} />)}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#a99af710_1px,transparent_1px),linear-gradient(to_bottom,#a99af710_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse,#000,transparent_80%)]"/>
    </div>
    <div ref={visual} className="absolute inset-[0_0_2%_0] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-500">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_51%_48%,black_49%,transparent_75%)]">
        {assetOk ? <img src={portrait} onError={() => setAssetOk(false)} alt={ending ? 'A translucent neural profile dissolving into light' : 'Translucent violet human profile threaded with luminous neural pathways'} className={`absolute inset-0 size-full object-fill mix-blend-screen ${ending ? 'motion-safe:animate-dissolve' : 'motion-safe:animate-breathe'}`} /> : <div className="grid h-full place-items-center"><Sculpture /></div>}
        <ParticleField dissolve={ending} />
        {!ending && <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 720 576" preserveAspectRatio="none"><g fill="none" stroke="#e0ccff" strokeWidth="1.5" opacity=".85">{['M271 187Q323 132 381 166T505 144','M267 190Q311 215 379 202T520 242','M269 190Q276 250 327 288T426 347'].map((d,i) => <path key={d} d={d} pathLength="100" className="motion-safe:animate-neuron" style={{animationDelay:`${i*.65}s`}} />)}</g></svg>}
      </div>
    </div>
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 720 576" fill="none" preserveAspectRatio="none">
      <ellipse cx="370" cy="277" rx="230" ry="216" stroke="#a99af7" strokeOpacity=".21" strokeDasharray="2 7" />
      <path d="M370 52v16m0 420v16M130 277h16m448 0h16M481 195h57l34-36h47" stroke="#ae9ced" strokeOpacity=".55" />
      <circle cx="481" cy="195" r="3" stroke="#c8bcff" />
    </svg>
    <span className={`absolute top-[8%] left-[7%] ${fine} ${accent}`}>Fig. {ending ? '10' : '01'}</span>
    <span className={`absolute right-[6.5%] top-[24%] hidden sm:block ${fine} ${muted}`}>{ending ? 'Dissolution' : 'Neural activity'}</span>
    <span className={`absolute bottom-[10%] left-[7%] ${fine} ${muted}`}>{ending ? 'End of sequence' : 'Neural architecture'}</span>
    <span className={`absolute right-[6.5%] bottom-[10%] ${fine} ${accent}`}>// {ending ? '010' : '001'}</span>
  </div>
}

const profilePath = 'M110 209C110 182 107 169 91 163C77 157 60 159 58 146L56 132L47 126Q42 123 49 113L60 93C58 52 78 24 119 22C161 19 185 52 182 89C180 123 161 144 159 168L166 209Z'
function Sculpture({ mirror = false }: { mirror?: boolean }) {
  const ink = mirror ? '#e2a99f' : '#bba7ff'
  return <svg aria-hidden="true" viewBox="0 0 230 225" className="h-full max-h-80 w-full overflow-visible transition-transform duration-500 group-hover:[transform:rotateY(-13deg)_rotateZ(-3deg)_scale(1.05)]">
    <ellipse cx="115" cy="115" rx="105" ry="103" fill="none" stroke={ink} opacity=".3" strokeDasharray="2 5"/>
    <g transform={mirror ? 'translate(230 0) scale(-1 1)' : undefined}>
      {Array.from({length: 13},(_,i) => <path key={i} d={profilePath} transform={`translate(${i*1.62} ${i*-.62})`} fill={i===0 ? ink : 'none'} fillOpacity=".06" stroke={ink} strokeWidth={i === 12 ? '1.5' : '.65'} opacity={.25+i*.05}/>)}
      {mirror ? <><ellipse cx="129" cy="109" rx="33" ry="55" fill="none" stroke={ink}/><path d="m129 61 24 48-24 48-24-48Z M129 61v96" stroke={ink} fill="none"/></> : Array.from({length:9},(_,i) => <path key={i} d={`M74 ${65+i*6}Q99 ${33+i*9} 120 ${64+i*6}T172 ${61+i*6}`} pathLength="100" stroke={ink} fill="none" className="motion-safe:animate-neuron" style={{animationDelay:`${i*.22}s`}}/>)}
    </g>
  </svg>
}

const archiveLayers: [string, number, number][] = [
  ['d90aafec21d2e450',37,26],['423813aa0fc36b33',72,61],['ca73a8048b3364e1',78,100],
  ['46d793aa0da329fa',129,161],['446a137e5388b001',123,185],['8124cce36e6999be',133,210],
  ['12ce577a0a96b439',158,154],['4ac1248d05f3b091',190,180],['dd644e75606efd94',150,205],
  ['f4159cde2de24c7e',198,100],['936a498e83fb2d6c',246,145],['9f13b5ad051b6eb0',257,156],
  ['065865bbee22ef68',223,85],['fc8cd18935e5c222',193,169],['22119bc353a3cebd',184,216],
]
function ArchiveDiagram() {
  return <div className="relative mx-auto h-[365px] w-[450px] origin-top-left scale-[.58] sm:h-[426px] sm:scale-[.88] lg:scale-100">
    {archiveLayers.map(([file,x,y]) => <img key={file} className="absolute max-w-none" src={`${plate}${file}.svg`} alt="" style={{left:x,top:y}} />)}
    <div className="absolute left-[63px] top-[374px] flex gap-5 whitespace-nowrap text-xs tracking-wide"><span className="text-[#97f1f6]">EMOTIONAL INTELLIGENCE</span><span className="text-[#f1be6e]">SELF-CONCEPT</span></div>
  </div>
}

function Heading({ section, children, subtitle }: { section: number; children: ReactNode; subtitle?: string }) {
  return <div><p className={`${fine} mb-3`}>Chapter {pad(section)} / {chapters[section-1]}</p><h1 className="font-editorial text-[clamp(2.6rem,5.65vw,6rem)] leading-[.97] tracking-[-.06em]">{children}</h1>{subtitle && <p className="mt-5 max-w-xl text-[clamp(.96rem,1.4vw,1.2rem)] leading-relaxed">{subtitle}</p>}</div>
}

function Concepts() {
  const [archive, setArchive] = useState(false)
  return <div className="w-full">
    <Heading section={2}>Emotions <span className="text-[#d88c83]">&amp;</span> identity.</Heading>
    <div className="relative mt-5">
      {archive ? <div className="h-[250px] overflow-hidden sm:h-[380px] lg:h-[430px]"><ArchiveDiagram /></div> : <div className="grid gap-7 sm:grid-cols-2 sm:gap-14">
        {[false,true].map(mirror => <div className="group grid content-end border-b border-white/20 pb-5 [perspective:850px]" key={String(mirror)}>
          <div className="h-[clamp(150px,30vh,320px)]"><Sculpture mirror={mirror} /></div>
          <h2 className={`font-editorial text-[clamp(1.7rem,3vw,3.2rem)] leading-tight ${mirror ? 'text-[#f1aaa2]' : accent}`}>{mirror ? 'Self-concept' : 'Emotional intelligence'}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#e1dce8]">{mirror ? 'The beliefs and perceptions that shape how we describe and understand who we are.' : 'How we perceive, understand and manage emotions in ourselves and in others.'}</p>
        </div>)}
        <span aria-hidden="true" className="pointer-events-none absolute top-[35%] left-1/2 hidden -translate-x-1/2 text-4xl text-[#bdb1ff] sm:block">⟷</span>
      </div>}
    </div>
    <button className={`${choice} mt-4`} onClick={() => setArchive(!archive)} aria-pressed={archive}>{archive ? 'Return to sculptures' : 'View original proposal diagram'}</button>
  </div>
}

function Discoveries() {
  const [i, set] = useState(0)
  const [year, author, title, finding] = studies[i]
  return <div className="w-full">
    <Heading section={3} subtitle="Six publications that frame the study of emotion and the self.">Research discoveries.</Heading>
    <div className="mt-6 grid grid-cols-2 gap-2 [perspective:900px] sm:grid-cols-3 lg:mt-12 lg:grid-cols-6">
      {studies.map(([y,a], n) => <button key={y} aria-pressed={i===n} onClick={() => set(n)} className="group min-h-20 border border-[#51406d]/35 bg-[#f5eff9] p-3 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg aria-pressed:-translate-y-1 aria-pressed:border-[#51406d] aria-pressed:bg-[#51406d] aria-pressed:text-white lg:min-h-28">
        <span className="block font-editorial text-2xl lg:text-4xl">{y}</span><span className="text-sm">{a}</span>
      </button>)}
    </div>
    <article aria-live="polite" className="mt-7 grid gap-4 border-t border-[#51406d]/40 pt-6 md:grid-cols-[.5fr_1fr]">
      <p className={`${fine} text-[#51406d]`}>{author} / {year}</p><div><h2 className="font-editorial text-2xl lg:text-4xl">{title}</h2><p className="mt-3 max-w-2xl text-base leading-relaxed">{finding}</p></div>
    </article>
  </div>
}

function Gap() {
  const [i,set] = useState(0)
  const layers = [['The wider field','Emotional intelligence and self-concept have each been studied as distinct constructs.'],['The population','Findings from other settings may not describe young adults living in Nandurbar City.'],['The local question','How are emotional intelligence and self-concept related in this proposed local sample?']]
  return <div className="grid w-full items-center gap-7 lg:grid-cols-[.86fr_1.14fr]">
    <div><Heading section={4}>The research <span className="text-[#eda69d]">gap.</span></Heading><div className="mt-6 flex flex-wrap gap-2">{layers.map(([title],n) => <button key={title} aria-pressed={i===n} onClick={()=>set(n)} className={choice}>{title}</button>)}</div><p aria-live="polite" className="mt-5 max-w-xl text-lg leading-relaxed">{layers[i][1]}</p></div>
    <svg viewBox="0 0 520 410" className="mx-auto max-h-[49vh] w-full" role="img" aria-label="Nested perspective frames converge at the local research question">
      <g fill="none" stroke="#eda69d">{Array.from({length:12},(_,n) => <rect key={n} x={25+n*18.5} y={22+n*15} width={470-n*37} height={366-n*30} rx={2+n*2.5} opacity={n===i*4+2 ? 1 : .2+n*.035} strokeWidth={n===i*4+2 ? 2.5 : 1} transform={`rotate(${n*4} 260 205)`} className={n===i*4+2 ? 'origin-center motion-safe:animate-tunnel' : ''}/>)}</g>
      <text x="260" y="210" textAnchor="middle" fill="#f8e5df" fontSize="14" letterSpacing="2">LOCAL FOCUS</text>
    </svg>
  </div>
}

function Purpose() {
  const [i,set] = useState(0)
  return <div className="grid w-full items-center gap-7 lg:grid-cols-[1fr_1fr]">
    <div><Heading section={5}>The purpose.</Heading><p className="mt-5 max-w-xl text-lg leading-relaxed">To examine the relationship between emotional intelligence and self-concept among young adults in Nandurbar City.</p>
      <div className="mt-5 divide-y divide-[#51406d]/25 border-y border-[#51406d]/25">{objectives.map(([label, detail],n) => <div key={label}><button className="flex min-h-11 w-full items-center gap-4 text-left text-sm font-strong hover:text-[#51406d]" aria-expanded={i===n} aria-controls={`objective-${n}`} onClick={() => set(n)}><span className={fine}>{pad(n+1)}</span>{label}<span aria-hidden="true" className="ml-auto">{i===n?'−':'+'}</span></button><p id={`objective-${n}`} hidden={i!==n} className="pb-3 pl-9 text-sm leading-relaxed">{detail}</p></div>)}</div>
    </div>
    <div className="relative mx-auto aspect-square w-full max-w-[440px] text-[#51406d]">
      <svg viewBox="0 0 440 440" className="absolute inset-0 size-full" aria-hidden="true">
        {[81,115,148,184,209].map(r => <circle key={r} cx="220" cy="220" r={r} stroke="currentColor" strokeOpacity={r===148?.65:.3} fill="none" strokeDasharray={r===209?'3 6':undefined}/>)}
        <g className="origin-center motion-safe:animate-orbit"><path d="M220 11v418M11 220h418" stroke="currentColor" strokeOpacity=".3"/><circle cx="220" cy="105" r="5" fill="currentColor"/></g>
      </svg>
      <div className="absolute inset-[31%] grid place-items-center text-center font-editorial text-[clamp(1.3rem,3vw,2.45rem)] leading-tight">Research<br/>aim</div>
      {['left-1/2 top-[16.4%]','left-[83.6%] top-1/2','left-1/2 top-[83.6%]','left-[16.4%] top-1/2'].map((p,n)=><button key={p} type="button" title={objectives[n][0]} aria-label={objectives[n][0]} aria-pressed={i===n} onClick={()=>set(n)} className={`absolute ${p} grid size-11 -translate-1/2 place-items-center rounded-full border border-[#51406d] bg-[#e9e4f5] font-mono text-sm transition hover:scale-110 aria-pressed:bg-[#51406d] aria-pressed:text-white`}>{pad(n+1)}</button>)}
    </div>
  </div>
}

function Variables() {
  const [i,set] = useState(0)
  const notes = ['Gender is the grouping variable for the proposed comparison of male and female participants.','Emotional intelligence and self-concept are measured variables. Correlation estimates association, not causation.','The proposal tests associations and group differences; the framework does not imply any outcome.']
  return <div className="w-full"><Heading section={6}>The variables.</Heading>
    <div className="relative mx-auto mt-5 grid max-w-3xl grid-cols-2 justify-items-center gap-x-2 gap-y-10 py-6 text-center sm:gap-x-6">
      <svg className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true">
        <g fill="none" stroke="#bdb1ff"><path d="M200 32V60H102V111M200 60H298V111M102 120V192M298 120V192M102 226H298" opacity=".36" /><path d="M102 226H298" pathLength="100" className="motion-safe:animate-neuron"/><path d="M200 32V60H102V111M200 60H298V111" pathLength="100" className="motion-safe:animate-neuron"/></g>
      </svg>
      <button className={`${choice} z-10 col-span-2 bg-[#201b30]`} aria-pressed={i===0} onClick={()=>set(0)}>Gender</button>
      {['Male','Female'].map(s=><span key={s} className="z-10 grid min-h-11 min-w-24 place-items-center border border-white/25 bg-[#201b30] px-3 text-sm">{s}</span>)}
      {['Emotional intelligence','Self-concept'].map(s=><button key={s} aria-pressed={i===1} onClick={()=>set(1)} className={`${choice} z-10 bg-[#201b30] text-center`}>{s}</button>)}
    </div>
    <div className="mx-auto mt-4 flex max-w-3xl flex-wrap items-baseline gap-4 border-t border-white/20 pt-4"><button className={choice} onClick={()=>set(2)} aria-pressed={i===2}>Interpret the framework</button><p aria-live="polite" className="max-w-md text-sm leading-relaxed">{notes[i]}</p></div>
  </div>
}

function Sample() {
  const [count, setCount] = useState(0)
  const [filter, setFilter] = useState(0)
  const [run, replay] = useState(0)
  useEffect(() => {
    let id = 0, start = 0
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(100); return }
    const tick = (t: number) => { if (!start) start = t; const n = Math.min(100, Math.floor((t-start)/13)); setCount(n); if (n<100) id = requestAnimationFrame(tick) }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [run])
  const people = Array.from({length:100}, (_,i) => {
    const ring = Math.floor(i/20), angle = i%20 * Math.PI /10 + ring*.12
    return {i,x:280+Math.cos(angle)*(75+ring*38),y:190+Math.sin(angle)*(38+ring*24),s:.82+(Math.sin(angle)+1)*.19,f:i%20>=10}
  }).sort((a,b)=>a.y-b.y)
  return <div className="grid w-full items-center gap-4 lg:grid-cols-[.8fr_1.2fr]">
    <div><Heading section={7}>The sample.</Heading><p className="mt-3 font-editorial text-[clamp(4rem,10vw,10rem)] leading-none text-[#c7bcff]" aria-hidden="true">{count}</p><p className="mt-2 text-lg">100 planned participants · young adults in Nandurbar City</p>
      <div className="mt-5 flex flex-wrap gap-2">{['All 100','50 male','50 female'].map((s,n)=><button key={s} className={choice} aria-pressed={filter===n} onClick={()=>setFilter(n)}>{s}</button>)}<button className={`${choice} grid place-items-center`} aria-label="Replay participant animation" onClick={()=>{ setCount(0); replay(run+1) }}><Icon name="reset" /></button></div>
    </div>
    <svg role="img" aria-label="Five concentric rows of planned participants, evenly divided across two groups" viewBox="0 0 560 370" className="mx-auto w-full max-w-[680px]">
      {[0,1,2,3,4].map(r=><ellipse key={r} cx="280" cy="195" rx={75+r*38} ry={38+r*24} fill="none" stroke="#a99af7" opacity=".28"/>)}
      {people.map(({i,x,y,s,f})=><g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={f?'#eba399':'#b4a4ff'} opacity={i>=count ? 0 : filter && (filter===2)!==f ? .18 : 1}>
        <circle cy="-14" r="2.7"/><path d="M-3 -10Q0 -12 3 -10L5 -3 3 -2 2 -6 2 6H0L-1 0-2 6H-4L-3 -6-5 -2-6 -3Z"/>
      </g>)}
    </svg>
  </div>
}

function Tools() {
  const [i,set] = useState(0)
  return <div className="w-full"><Heading section={8}>The research tools.</Heading>
    <div className="mt-4 grid gap-5 sm:grid-cols-2">
      {instruments.map(([label],n)=><button aria-pressed={i===n} onClick={()=>set(n)} key={label} className="group border-b border-white/20 px-3 pb-4 text-left transition hover:border-white aria-pressed:border-[#c7bcff] [perspective:850px]">
        <div className="h-[clamp(120px,26vh,260px)]"><Sculpture mirror={n===1}/></div><span className={`${fine} ${accent}`}>Instrument {pad(n+1)}</span><span className="mt-1 block font-editorial text-2xl sm:text-3xl">{label}</span>
      </button>)}
    </div>
    <div aria-live="polite" className="mt-5"><h2 className="font-editorial text-2xl sm:text-3xl">{instruments[i][1]}</h2><p className={`mt-1 text-sm ${accent}`}>{instruments[i][2]}</p><p className="mt-2 text-sm">{instruments[i][3]} Proposed instrument; confirm against the approved protocol.</p></div>
  </div>
}

function Analysis() {
  const [i,set] = useState(0)
  const labels = ['Distribution','Pearson correlation','Group comparison']
  const notes = ['A bell curve illustrates a theoretical normal distribution; check the observed distributions before interpreting the tests.','Pearson’s r estimates the direction and strength of a linear association. Inspect the scatterplot for nonlinearity and influential outliers.','An independent-samples t-test compares mean scores between groups for each measure. Check assumptions and consider Welch’s test if equal variances are not assumed.']
  return <div className="grid w-full items-center gap-7 lg:grid-cols-[.9fr_1.1fr]">
    <div><Heading section={9}>The science<br/>of analysis.</Heading><div className="mt-5 flex flex-wrap gap-2">{labels.map((s,n)=><button className={choice} aria-pressed={i===n} onClick={()=>set(n)} key={s}>{s}</button>)}</div><p aria-live="polite" className="mt-4 max-w-xl text-base leading-relaxed">{notes[i]}</p></div>
    <figure className="border-y border-[#51406d]/35 py-3"><figcaption className={`${fine} text-[#51406d]`}>Illustrative example · Not research results</figcaption>
      <svg key={i} viewBox="0 0 480 300" className="mt-3 w-full" role="img" aria-label={`Illustrative ${labels[i].toLowerCase()}`}>
        <path d="M55 22V250H452M55 190H452M55 130H452M55 70H452" stroke="#51406d" strokeOpacity=".3" fill="none" />
        {i===0 && <path d="M57 249C167 249 173 38 253 38S340 249 451 249" stroke="#51406d" strokeWidth="3" fill="none" pathLength="100" className="motion-safe:animate-chart"/>}
        {i===1 && <><path d="M75 230 433 46" stroke="#51406d" strokeWidth="2" pathLength="100" className="motion-safe:animate-chart"/>{Array.from({length:28},(_,n)=><circle key={n} cx={75+n*13} cy={220-n*6.1+Math.sin(n*2.9)*29} r="4" fill="#635186" className="motion-safe:animate-enter" style={{animationDelay:`${n*.025}s`}}/>)}</>}
        {i===2 && <>{['#635186','#a3564d'].map((c,n)=><g key={c} className="origin-bottom motion-safe:animate-bar [transform-box:fill-box]"><rect x={127+n*153} y={109-n*22} width="91" height={141+n*22} fill={c}/></g>)}<text x="173" y="273" textAnchor="middle" fontSize="17">Male</text><text x="325" y="273" textAnchor="middle" fontSize="17">Female</text></>}
        {i!==2 && <text x="250" y="280" textAnchor="middle" fontSize="17">{i===0?'Example score':'Emotional intelligence (example)'}</text>}
        <text transform="translate(20 147) rotate(-90)" textAnchor="middle" fontSize="16">{['Relative frequency','Self-concept (example)','Example mean'][i]}</text>
      </svg>
    </figure>
  </div>
}

export default function App() {
  const [slide,setSlide] = useState(0)
  const [direction,setDirection] = useState(1)
  const [full,setFull] = useState(false)
  const [message,setMessage] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const stage = useRef<HTMLElement>(null)
  const previous = useRef(0)
  const light = [2,4,8].includes(slide)
  function go(i: number) {
    const next = Math.max(0,Math.min(9,i))
    setDirection(next>=slide?1:-1)
    setSlide(next)
  }
  useEffect(() => {
    if (previous.current !== slide) { stage.current?.focus({preventScroll:true}); stage.current?.scrollTo(0,0); previous.current=slide }
    const key = (e: KeyboardEvent) => {
      if (dialog.current?.open || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(slide+(e.key==='ArrowRight'?1:-1)) }
    }
    window.addEventListener('keydown',key)
    return () => window.removeEventListener('keydown',key)
  },[slide])
  useEffect(()=>{
    const changed=()=>setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange',changed)
    return ()=>document.removeEventListener('fullscreenchange',changed)
  },[])
  async function fullscreen() {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); setMessage('') }
    catch { setMessage('Full screen is unavailable in this preview. Try opening it in a separate tab.') }
  }
  const scene = [
    <div className="grid w-full items-center gap-4 lg:grid-cols-[.9fr_1.1fr] lg:gap-0">
      <div className="relative z-10 py-2 lg:py-8">
        <p className={`${fine} ${accent} flex items-center gap-3`}><span className="size-2 shrink-0 rounded-full bg-[#b1a0ff] shadow-[0_0_13px_#a99af7] motion-safe:animate-pulse"/>M.A. Psychology Research Project</p>
        <h1 className="mt-6 font-editorial text-[clamp(3.25rem,7.5vw,8.1rem)] leading-[.87] tracking-[-.074em] lg:whitespace-nowrap"><span className="block motion-safe:animate-title">THE HUMAN</span><span className="block text-[#b7a5fb] motion-safe:animate-title [animation-delay:.11s]">MIND<span className="text-[#e0d5fa]">.</span></span></h1>
        <p className="mt-6 max-w-[450px] text-[clamp(1rem,1.42vw,1.3rem)] leading-relaxed text-[#d7d0e0]">Relationship Between Emotional Intelligence and Self-Concept Among Young Adults in Nandurbar City.</p>
        <button onClick={()=>go(1)} className="group mt-6 inline-flex min-h-12 items-center gap-7 border border-[#bdadff] bg-[#bdadff] px-5 text-sm font-bold text-[#181224] transition hover:bg-[#ddd4ff]">START EXPLORING <span className="transition-transform group-hover:translate-x-1"><Icon name="arrow" size={19}/></span></button>
        <Credits />
      </div>
      <div className="mx-auto w-full max-w-[900px] lg:w-[108%] lg:-translate-x-[5%]"><NeuralPlate /></div>
    </div>,
    <Concepts/>,<Discoveries/>,<Gap/>,<Purpose/>,<Variables/>,<Sample/>,<Tools/>,<Analysis/>,
    <div className="grid w-full items-center gap-5 lg:grid-cols-[.9fr_1.1fr]"><div className="relative z-10"><Heading section={10}>Understanding emotions.<br/><span className={accent}>Discovering the self.</span></Heading><p className={`${fine} mt-7 ${accent}`}>Thank you.</p><Credits ending /></div><NeuralPlate ending /></div>,
  ]
  return <div className="relative grid h-dvh min-h-[300px] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-[#121116] text-[#f1ece4]">
    <header className="relative z-20 flex min-h-[68px] items-center justify-between gap-3 border-b border-[#a99af7]/20 bg-[#121116] px-5 sm:px-[4.7vw]">
      <div className="flex items-center gap-3"><span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-[#a99af7]/70 text-xl text-[#bfadff]">✳</span><div><p className="font-strong text-sm tracking-[.13em] uppercase">The Mind Atlas</p><p className={`${fine} hidden text-[#b8b5c2] sm:block`}>An exhibition in ten chapters</p></div></div>
      <p className={`${fine} ${muted} hidden lg:block`}>Psychology / Research Proposal</p>
      <div className="flex items-center gap-2">
        <button className="flex min-h-11 items-center gap-2 border border-[#a99af7]/30 px-2.5 text-sm hover:bg-[#a99af7]/15 sm:px-4" ref={menu} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}><PlateIcon file="e1173324d4b852ef"/>Menu</button>
        <button type="button" aria-label={full?'Exit full screen':'Enter full screen'} aria-pressed={full} onClick={fullscreen} className="grid size-11 place-items-center border border-[#a99af7]/30 hover:bg-[#a99af7]/15"><PlateIcon file="b2db174029bcb9b7"/></button>
      </div>
      {message && <button onClick={()=>setMessage('')} className="absolute top-full right-4 z-30 min-h-11 max-w-[85vw] border border-[#a99af7] bg-[#201b30] px-4 py-2 text-sm" role="status">{message} ×</button>}
    </header>
    <main ref={stage} tabIndex={-1} aria-label={`Chapter ${slide+1}: ${chapters[slide]}`} className={`relative overflow-y-auto overflow-x-hidden outline-none transition-colors duration-500 ${light?'text-[#241b2d]':'text-[#f1ece4]'}`} style={{backgroundColor:slide===0?'#121116':colors[slide]}}>
      <div key={slide} className="relative mx-auto flex min-h-full max-w-[1800px] items-center px-5 py-7 sm:px-[4.7vw] lg:py-9 motion-safe:animate-scene" style={{'--direction':direction} as CSSProperties}>{scene[slide]}</div>
    </main>
    <footer className="relative z-10 border-t border-[#a99af7]/20 bg-[#121116] px-4 sm:px-[4.7vw]">
      <nav aria-label="Presentation controls" className="grid min-h-[104px] grid-cols-[auto_1fr_auto] items-center gap-x-3 sm:min-h-[96px] sm:grid-cols-[1fr_auto_1fr]">
        <button disabled={!slide} onClick={()=>go(slide-1)} className="row-start-2 flex min-h-11 w-fit items-center gap-3 disabled:opacity-45 sm:row-start-1" aria-label="Previous chapter"><PlateIcon file="133d3ceb5b63ca2f"/><span className="hidden text-sm sm:inline">Previous</span></button>
        <div className="relative col-span-3 col-start-1 row-start-1 mx-auto grid w-full max-w-[440px] grid-cols-10 sm:col-span-1 sm:col-start-2 sm:w-[min(37vw,440px)]">
          <div aria-hidden="true" className="absolute inset-x-[5%] top-1/2 h-px bg-[#5a516d]"><div className="h-px bg-[#bbabff] transition-all duration-500" style={{width:`${slide/9*100}%`}}/></div>
          {chapters.map((s,i)=><button key={s} title={s} aria-label={`${pad(i+1)} ${s}`} aria-current={i===slide?'step':undefined} onClick={()=>go(i)} className="group relative grid min-h-11 w-full place-items-center"><span className={`rounded-full transition-transform group-hover:scale-150 ${i===slide?'size-3 bg-[#cbb9ff] ring-4 ring-[#a99af7]/25':'size-1.5 bg-[#8f84a6]'}`}/></button>)}
        </div>
        <div className="col-span-2 col-start-2 row-start-2 mb-2 flex items-center justify-end gap-4 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:mb-0">
          <span className="font-mono text-xl tracking-tight sm:text-3xl" aria-label={`Chapter ${slide+1} of 10`}>{pad(slide+1)} <span className={accent}>—</span> 10</span>
          <button onClick={()=>go(slide===9?0:slide+1)} aria-label={slide===9?'Return to opening':'Next chapter'} className="group relative grid size-12 shrink-0 place-items-center rounded-full border border-[#a99af7]/55 bg-[#a99af7]/15 shadow-[0_0_21px_#a99af730] transition hover:bg-[#a99af7]/30 sm:size-16"><span aria-hidden="true" className="absolute inset-[-4px] rounded-full border border-transparent border-t-[#bcabff] border-r-[#bcabff]/40 motion-safe:animate-orbit"/><span className="transition group-hover:translate-x-0.5">{slide===9?<Icon name="reset"/>:<PlateIcon file="f3879ba68c861e5b"/>}</span></button>
        </div>
      </nav>
    </footer>
    <dialog ref={dialog} aria-labelledby="menu-title" onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}} onClose={()=>menu.current?.focus()} className="fixed inset-0 m-auto max-h-[88dvh] w-[min(92vw,1020px)] overflow-auto border border-[#a99af7]/45 bg-[#181521] p-5 text-[#f1ece4] backdrop:bg-black/75 sm:p-8">
      <div className="mb-5 flex items-center justify-between gap-4"><div><p className={`${fine} ${accent}`}>The Mind Atlas</p><h2 id="menu-title" className="font-editorial text-4xl">Explore the chapters.</h2></div><button autoFocus className="grid size-11 place-items-center border border-white/30" aria-label="Close chapter menu" onClick={()=>dialog.current?.close()}><Icon name="close"/></button></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{chapters.map((s,i)=><button key={s} onClick={()=>{dialog.current?.close();go(i)}} aria-current={i===slide?'step':undefined} className="group border border-white/20 text-left transition hover:border-white aria-[current=step]:border-[#bdb1ff]">
        <div className={`grid aspect-[1.8] place-items-center overflow-hidden text-4xl ${[2,4,8].includes(i)?'text-[#51406d]':accent}`} style={{background:colors[i]}}>{(i===0||i===9)?<img alt="" src={portrait} className="h-full w-full object-cover object-[center_35%] mix-blend-screen" onError={e=>{e.currentTarget.style.display='none';e.currentTarget.parentElement?.append('◉')}}/>:marks[i]}</div>
        <div className="min-h-16 p-2 text-sm"><span className={`mr-2 ${fine} ${accent}`}>{pad(i+1)}</span>{s}</div>
      </button>)}</div>
    </dialog>
  </div>
}
