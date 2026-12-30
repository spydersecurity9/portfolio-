import { StrictMode, useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { ArrowUp, Github, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { likes, links, projects, skills } from './data'
import './index.css'

const nav = ['about', 'interests', 'skills', 'projects', 'learning', 'contact']
const btn = 'inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-semibold hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent'
const card = 'rounded-2xl border border-line bg-card p-6'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <motion.section id={id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border-t border-line py-20">
      <h2 className="mb-8 text-3xl font-bold tracking-tight">{title}</h2>{children}
    </motion.section>
  )
}

function App() {
  const [light, setLight] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [filter, setFilter] = useState('All')
  useEffect(() => { document.documentElement.classList.toggle('light', light) }, [light])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55%' })
    nav.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  const items = nav.map(id => (
    <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id ? 'true' : undefined} className={'capitalize ' + (active === id ? 'text-accent' : 'text-mute hover:text-ink')}>{id}</a>
  ))
  const shown = projects.filter(p => filter === 'All' || p.category === filter)
  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-6 px-5 py-4">
          <a href="#top" className="mr-auto font-bold">Sandesh Pantha</a>
          <nav className="hidden gap-6 md:flex">{items}</nav>
          <button onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={20} /> : <Sun size={20} />}</button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && <nav className="flex flex-col gap-4 px-5 pb-5 md:hidden">{items}</nav>}
      </header>
      <main id="top" className="mx-auto max-w-5xl px-5">
        <div className="grid items-center gap-10 py-24 md:grid-cols-[2fr_1fr]">
          <div>
            <p className="mb-3 text-accent">Sandesh Pantha (Spyder), web and API security, Kathmandu</p>
            <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">Finding weaknesses before attackers do.</h1>
            <p className="my-6 max-w-xl text-lg text-mute">I study Ethical Hacking and Cyber Security in Kathmandu and build tools and labs to learn how applications break and how to fix them.</p>
            <div className="flex flex-wrap gap-3">
              <a className={btn + ' bg-accent text-bg'} href="#projects">View projects</a>
              <a className={btn} href={links.github} target="_blank" rel="noreferrer"><Github size={18} />Explore GitHub</a>
              <a className={btn} href="#contact">Contact me</a>
            </div>
            <ul className="mt-6 space-y-1 break-all text-sm text-mute">
              <li><a href={'mailto:' + links.email}>{links.email}</a></li>
              <li><a href={links.github} target="_blank" rel="noreferrer">github.com/sandesh9978</a></li>
              <li><a href={links.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/sandesh-p-174834339</a></li>
            </ul>
          </div>
          <div aria-hidden className="mx-auto grid aspect-square w-56 place-items-center rounded-full border border-line bg-gradient-to-br from-card to-accent/30 text-6xl font-bold">SP</div>
        </div>
        <Section id="about" title="About me">
          <div className="max-w-2xl space-y-4 text-mute">
            <p>I am studying BSc (Hons) Ethical Hacking and Cyber Security at Softwarica College, affiliated with Coventry University, and expect to graduate in 2027.</p>
            <p>My main focus is penetration testing, especially web applications and APIs. My modules also cover digital forensics, networking, operating systems, programming and the legal and ethical side of security.</p>
            <p>I want to start as a junior web application penetration tester, finding real weaknesses and explaining clearly how to fix them.</p>
          </div>
        </Section>
        <Section id="interests" title="What I like to do">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{likes.map(([name, text]) => <div key={name} className={card}><h3 className="font-semibold">{name}</h3><p className="mt-2 text-sm text-mute">{text}</p></div>)}</div>
        </Section>
        <Section id="skills" title="Skills">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{skills.map(([name, how]) => <div key={name} className={card}><h3 className="font-semibold">{name}</h3><p className="mt-2 text-sm text-mute">{how}</p></div>)}</div>
        </Section>
        <Section id="projects" title="Projects">
          <div className="mb-6 flex flex-wrap gap-2">{['All', ...new Set(projects.map(p => p.category))].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={'rounded-full border border-line px-4 py-1.5 ' + (filter === c ? 'bg-accent text-bg' : '')}>{c}</button>)}</div>
          <div className="grid gap-4 md:grid-cols-2">
            <AnimatePresence mode="popLayout">{shown.map(p => (
              <motion.article layout key={p.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }} className={card}>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-mute">{p.text}</p>
                <p className="mt-3 text-sm"><b>Problem:</b> {p.problem}</p>
                <p className="mt-3 text-sm text-accent">{p.tech.join(', ')}</p>
                {p.repo && <a className="mt-3 inline-block underline" href={p.repo} target="_blank" rel="noreferrer">View repository</a>}
              </motion.article>
            ))}</AnimatePresence>
          </div>
        </Section>
        <Section id="learning" title="Practical learning">
          <p className="max-w-2xl text-mute">I practise offensive security on Hack The Box machines and in CTFs, write my own tools, and have studied CVE-2021-3490, CVE-2022-0185, CVE-2022-0435 and CVE-2024-1086 for proof-of-concept research.</p>
        </Section>
        <Section id="contact" title="Contact">
          <div className="flex flex-wrap gap-3">
            <a className={btn} href={'mailto:' + links.email}><Mail size={18} />Email</a>
            <a className={btn} href={links.github} target="_blank" rel="noreferrer"><Github size={18} />GitHub</a>
            <a className={btn} href={links.tryhackme} target="_blank" rel="noreferrer">TryHackMe</a>
            <a className={btn} href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />LinkedIn</a>
          </div>
        </Section>
      </main>
      <a href="#top" aria-label="Back to top" className="fixed bottom-5 right-5 rounded-full border border-line bg-card p-3"><ArrowUp size={18} /></a>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
