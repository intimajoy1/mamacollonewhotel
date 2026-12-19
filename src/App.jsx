import { useEffect, useRef, useState } from 'react'
import Player from './Player.jsx'

function Reveal({ children, delay = 0, className = '' }) {
  const r = useRef(null)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { r.current.classList.add('in'); o.disconnect() } }, { threshold: 0.4 })
    o.observe(r.current); return () => o.disconnect()
  }, [])
  return <div ref={r} className={`reveal ${className}`} style={{ animationDelay: `${delay}ms` }}>{children}</div>
}

const MEMORIES = [
  ['🍗', 'Kienyeji chicken', 'The kind of meal people remember.', 'bg-wine text-cream'],
  ['🍚', 'Ugali', 'Because some meals just need ugali.', 'bg-paper text-soot'],
  ['🌶️', 'Pilipili', 'A little heat. A lot of memories.', 'bg-ember text-cream'],
  ['❤️', 'Good company', 'Because food tastes better when the table is full.', 'bg-pine text-cream'],
]

export default function App() {
  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="relative grain bg-wine text-cream px-5 pt-14 pb-12">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 flex justify-around">
          {['#E0A526', '#B3261E', '#1F3D2B', '#E0A526', '#B3261E', '#1F3D2B', '#E0A526'].map((c, i) => (
            <span key={i} className="w-3 h-3 rounded-full mt-1.5" style={{ background: c, animation: `glow ${2 + (i % 3)}s ease-in-out infinite` }} />
          ))}
        </div>
        <div className="mx-auto max-w-xl">
          <p className="font-display italic text-gold text-lg">A little Christmas gift, made with love.</p>
          <h1 className="font-display font-extrabold text-6xl sm:text-7xl leading-[0.95] mt-3">Mama Collo</h1>
          <p className="mt-3 text-cream/80">A Christmas gift from Scenius Solutions</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl mt-10 mb-3">🎵 Tuko Mama Collo</h2>
          <p className="text-cream/85 mb-6 max-w-md">A little song inspired by the food, laughter, memories and people that make Mama Collo special.</p>
          <Player />
        </div>
      </section>

      {/* STORY */}
      <section className="px-5 py-16 mx-auto max-w-xl">
        <h2 className="font-display font-extrabold text-3xl leading-tight">Some places serve food.<br />Some places create memories.</h2>
        <div className="mt-6 space-y-4 text-lg leading-relaxed">
          <p>We heard Kisumu talking about Mama Collo.</p>
          <p className="font-display text-xl italic text-ember">The chicken.<br />The ugali.<br />The pilipili.<br />The laughter.<br />The stories around the table.</p>
          <p>So this Christmas, we decided to turn a little of that spirit into a song.</p>
        </div>
        <p className="mt-8 border-l-4 border-gold pl-4 text-lg">
          <span className="font-display font-bold">🎵 Tuko Mama Collo</span> is a small Christmas gift celebrating the people, food and memories that make Mama Collo special.
        </p>
      </section>

      {/* FOOD + MEMORY */}
      <section className="px-5 pb-16 mx-auto max-w-3xl">
        {/* Replace the emoji blocks with Mama Collo food photos: <img loading="lazy" src="/images/..." /> */}
        <div className="grid gap-4 sm:grid-cols-2">
          {MEMORIES.map(([e, h, p, c], i) => (
            <Reveal key={h} delay={i * 80}>
              <div className={`${c} rounded-[2rem] p-6 h-full ${i % 2 ? 'sm:mt-8' : ''}`}>
                <div className="text-5xl" aria-hidden="true">{e}</div>
                <h3 className="font-display font-bold text-2xl mt-3">{h}</h3>
                <p className="mt-1 opacity-90">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CALL AND RESPONSE: the memorable moment */}
      <section className="bg-gold px-5 py-16 text-wine">
        <div className="mx-auto max-w-xl space-y-8">
          {[['Where are we?', 'Tuko Mama Collo!'], ['What are we eating?', 'Kuku! 🔥'], ["What's the vibe?", 'Christmas! 🎄']].map(([q, a], i) => (
            <Reveal key={q} delay={0}>
              <p className="font-semibold text-lg">{q}</p>
              <p className="font-display font-extrabold text-5xl sm:text-6xl leading-none mt-1 uppercase">{a}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* RETURN */}
      <section className="px-5 py-16 mx-auto max-w-xl">
        <h2 className="font-display font-extrabold text-3xl leading-tight">Some memories make you want to come back.</h2>
        <div className="mt-6 space-y-3 text-lg leading-relaxed">
          <p>Maybe it's the first bite.</p>
          <p>Maybe it's the laughter at the table.</p>
          <p>Maybe it's that unforgettable chicken.</p>
          <p>Maybe it's the person you came with.</p>
          <p className="pt-2">Whatever it is, some places become part of our memories. And somehow, we find ourselves coming back.</p>
        </div>
        <p className="font-display font-extrabold text-4xl text-ember mt-10 leading-tight">See you at Mama Collo. ❤️</p>
      </section>

      {/* CHRISTMAS */}
      <section className="grain bg-pine text-cream px-5 py-16 text-center">
        <div className="mx-auto max-w-md">
          <h2 className="font-display font-extrabold text-3xl">Merry Christmas, Mama Collo 🎄</h2>
          <p className="font-display italic text-xl mt-6 leading-relaxed text-cream/95">May the tables stay full,<br />the chicken stay hot,<br />the customers keep coming,<br />and the story keep growing.</p>
          <p className="mt-8 text-cream/70">With appreciation,</p>
          <p className="font-display font-bold text-2xl text-gold">Scenius Solutions</p>
        </div>
      </section>

      {/* WHO MADE THIS */}
      <section className="px-5 py-16 mx-auto max-w-xl">
        <h2 className="font-display font-bold text-2xl">Who made this?</h2>
        <p className="mt-4 text-lg leading-relaxed">We are Scenius Solutions, a Kisumu-based technology and business solutions company helping businesses turn technology, ideas and everyday operations into systems that support growth.</p>
        <p className="mt-4 font-display italic text-xl text-ember">For now, consider this simply a gift.</p>
        <div className="mt-10 rounded-[2rem] bg-paper p-6">
          <p className="font-display font-bold text-xl">Scenius Solutions</p>
          <p className="text-soot/80">Building the systems behind business growth.</p>
          <a href="https://wa.me/254181868224" className="inline-block mt-4 rounded-full bg-pine text-cream font-semibold px-6 py-3 hover:bg-wine transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold">
            Say hello on WhatsApp
          </a>
          <p className="mt-3 text-sm"><a href="tel:+254181868224" className="underline">+254 181 868 224</a></p>
        </div>
      </section>

      <footer className="bg-wine text-cream/80 text-center px-5 py-10 text-sm">
        <p className="font-display font-bold text-cream text-lg">TUKO MAMA COLLO 🎵</p>
        <p className="mt-2">A Christmas gift from Scenius Solutions</p>
        <p>Kisumu, Kenya 🇰🇪</p>
        <p className="mt-3 text-cream/50">© 2026 Scenius Solutions</p>
      </footer>
    </main>
  )
}
