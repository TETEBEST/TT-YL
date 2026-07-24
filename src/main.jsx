import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDownRight, ArrowUpRight, Mail, Menu, MoveRight, Phone, Play, Sparkles, X } from 'lucide-react'
import LaserFlow from './components/LaserFlow'
import SplitText from './components/SplitText'
import ClickSpark from './components/ClickSpark'
import './styles.css'

const works = [
  { title: 'Quiet Together', type: 'Character / 01', image: '/assets/portrait-01.png', className: 'work-tall' },
  { title: 'Sunday Window', type: 'Character / 02', image: '/assets/portrait-02.png', className: 'work-wide' },
  { title: 'A Way Home', type: 'Character / 03', image: '/assets/portrait-03.png', className: 'work-tall' },
  { title: 'Winter, Still Warm', type: 'Worldbuilding / 04', image: '/assets/winter-selfie.png', className: 'work-wide' },
]

function RevealedArtwork({ src, alt }) {
  const [cursor, setCursor] = useState({ x: '-9999px', y: '-9999px' })
  const updateCursor = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setCursor({ x: `${event.clientX - rect.left}px`, y: `${event.clientY - rect.top}px` })
  }

  return <div className="art-reveal" onPointerMove={updateCursor} onPointerLeave={() => setCursor({ x: '-9999px', y: '-9999px' })} style={{ '--mx': cursor.x, '--my': cursor.y }}>
    <img className="reveal-base" src={src} alt={alt} loading="lazy" />
    <img className="reveal-full" src={src} alt="" aria-hidden="true" />
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  const jump = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <ClickSpark sparkColor="#ffbe58" sparkSize={12} sparkRadius={30} sparkCount={9} duration={420}>
    <main>
      <section className="hero" id="top">
        <video className="hero-video" autoPlay muted loop playsInline poster="/assets/winter-selfie.png">
          <source src="/assets/hero-reel.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim" />
        <header className="nav shell">
          <a className="brand" href="#top" aria-label="TE and YL's space">TE<span>&amp;</span>YL<sup>01</sup></a>
          <nav className="desktop-nav" aria-label="主导航">
            <button onClick={() => jump('#about')}>角色介绍</button>
            <button onClick={() => jump('#work')}>作品案例</button>
            <button onClick={() => jump('#playground')}>互动体验</button>
            <button onClick={() => jump('#contact')}>联系方式</button>
          </nav>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="打开菜单">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </header>
        {menuOpen && <nav className="mobile-nav glass"><button onClick={() => jump('#about')}>角色介绍</button><button onClick={() => jump('#work')}>作品案例</button><button onClick={() => jump('#playground')}>互动体验</button><button onClick={() => jump('#contact')}>联系方式</button></nav>}
        <div className="hero-copy shell">
          <p className="eyebrow light"><span />AI DESIGNER / VISUAL STORYTELLER</p>
          <h1><SplitText text="TE" /><span className="hero-amp">&amp;</span><SplitText text="YL's" /><br /><SplitText text="space" /></h1>
          <div className="hero-bottom">
            <p>把想象做成可感知的画面，<br />让每一次相遇都带着一点温度。</p>
            <button className="round-play" onClick={() => jump('#work')} aria-label="浏览作品"><Play size={18} fill="currentColor" /></button>
          </div>
        </div>
        <button className="scroll-cue" onClick={() => jump('#about')}><span>SCROLL TO DISCOVER</span><ArrowDownRight size={18} /></button>
      </section>

      <section className="intro shell" id="about">
        <div className="section-marker">01 / ABOUT</div>
        <div className="about-lead">
          <p className="eyebrow">A LITTLE INTRODUCTION <Sparkles size={14} /></p>
          <h2><SplitText text="把每一次心动，" /><br /><SplitText tag="i" text="变成看得见的故事。" /></h2>
          <div className="about-rule"><span /> <b>TE&amp;YL / VISUAL LOVE NOTES</b> <span /></div>
        </div>
        <div className="about-story">
          <div className="about-note"><span className="tiny-label">01 / OUR OUTLINE</span><h3>不只是<br />一张自拍。</h3><p>从日常里捕捉微小的光，构成属于两个人的温柔叙事。</p><button onClick={() => jump('#work')}>查看作品 <ArrowDownRight size={16} /></button></div>
          <figure className="about-photo about-photo-one"><img src="/assets/character-kiki.png" alt="Kiki 角色档案" /><figcaption>KIKI / CHARACTER 01</figcaption></figure>
          <figure className="about-photo about-photo-two"><img src="/assets/character-leo.png" alt="Leo 角色档案" /><figcaption>LEO / CHARACTER 02</figcaption></figure>
          <div className="about-stamp">AI<br />LOVE<br />STORY</div>
        </div>
        <div className="capabilities"><span>ART DIRECTION</span><span>AI VISUAL DESIGN</span><span>MOTION &amp; FILM</span><span>CHARACTER DESIGN</span></div>
      </section>

      <section className="work-section" id="work">
        <div className="shell"><div className="section-head"><div><p className="eyebrow">SELECTED VISUAL WORLDS</p><SplitText tag="h2" text="作品案例" /></div><p>2024 - 2026<br />SELECTED WORKS</p></div></div>
        <div className="work-grid shell">
          {works.map((work, index) => <article className={`work-card ${work.className}`} key={work.title}><RevealedArtwork src={work.image} alt={work.title} /><div className="work-overlay"><p>{work.type}</p><div><h3>{work.title}</h3><button aria-label={`查看 ${work.title}`}><ArrowUpRight size={18} /></button></div></div><span className="work-index">0{index + 1}</span></article>)}
        </div>
      </section>

      <section className="playground shell" id="playground">
        <div className="play-card">
          <LaserFlow color="#f5a43d" />
          <div className="play-content"><p className="eyebrow light">INTERACTIVE PLAYGROUND</p><h2><SplitText text="和想象力" /><br /><SplitText text="玩一会儿。" /></h2><p>每个灵感都有自己的起点。点击切换，浏览不同的角色瞬间。</p><div className="pager">{works.map((_, index) => <button key={index} aria-label={`第 ${index + 1} 张`} className={index === active ? 'active' : ''} onClick={() => setActive(index)} />)}</div></div>
          <img src={works[active].image} alt="互动体验预览" />
          <span className="huge-number">0{active + 1}</span>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="shell"><p className="eyebrow">LET'S MAKE SOMETHING WONDERFUL</p><h2><SplitText text="保持一点好奇，" /><br /><SplitText tag="i" text="也保持联系。" /></h2><div className="contact-grid"><a href="tel:+8613800000000"><Phone size={17} /><span>电话</span><strong>+86 138 0000 0000</strong><ArrowUpRight size={17} /></a><a href="mailto:hello@teyl.space"><Mail size={17} /><span>邮箱</span><strong>hello@teyl.space</strong><ArrowUpRight size={17} /></a></div><div className="footer-last"><a className="brand" href="#top">TE<span>&amp;</span>YL<sup>01</sup></a><p>Copyright 2026 TE&YL's space</p><a href="#top">BACK TO TOP <MoveRight size={15} /></a></div></div>
      </footer>
    </main>
    </ClickSpark>
  )
}

export default App

createRoot(document.getElementById('root')).render(<App />)
