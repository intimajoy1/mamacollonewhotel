import { useEffect, useRef, useState } from 'react'

// Put the MP3 at public/music/tuko-mama-collo.mp3
const SRC = `${import.meta.env.BASE_URL}music/tuko-mama-collo.mp3`
const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')

export default function Player() {
  const a = useRef(null)
  const [ready, setReady] = useState(null) // null=checking, true, false
  const [playing, setPlaying] = useState(false)
  const [t, setT] = useState(0)
  const [d, setD] = useState(0)
  const [vol, setVol] = useState(1)

  useEffect(() => {
    // Dev servers return index.html for missing files, so check the content type too.
    fetch(SRC, { method: 'HEAD' })
      .then((r) => setReady(r.ok && (r.headers.get('content-type') || '').startsWith('audio')))
      .catch(() => setReady(false))
  }, [])

  if (ready !== true) {
    return (
      <div className="rounded-3xl bg-cream/10 border border-gold/30 p-6 text-center text-cream/90">
        <p className="font-display text-xl">{ready === null ? '\u00A0' : 'The song is getting ready... 🎵'}</p>
      </div>
    )
  }
  const toggle = () => (playing ? a.current.pause() : a.current.play())
  return (
    <div className="rounded-3xl bg-cream text-soot p-5 shadow-2xl shadow-black/40">
      <audio ref={a} src={SRC} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setT(e.target.currentTime)} onLoadedMetadata={(e) => setD(e.target.duration)} />
      <div className="flex items-center gap-4">
        <button onClick={toggle} aria-label={playing ? 'Pause the song' : 'Listen to the song'}
          className="relative h-16 w-16 shrink-0 rounded-full bg-ember text-cream text-2xl grid place-items-center active:scale-95 transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold">
          {playing && <span className="absolute inset-0 rounded-full bg-gold" style={{ animation: 'glow 1.6s infinite', zIndex: -1, filter: 'blur(10px)' }} />}
          {playing ? '❚❚' : '▶'}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-end gap-1 h-7 mb-2" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <span key={i} className={`w-1.5 h-full rounded-full bg-pine ${playing ? 'eq-bar' : ''}`}
                style={{ animationDelay: `${i * 90}ms`, transform: playing ? undefined : 'scaleY(.25)' }} />
            ))}
          </div>
          <input type="range" min="0" max={d || 0} step="0.1" value={t} aria-label="Song progress"
            onChange={(e) => { a.current.currentTime = +e.target.value }}
            className="w-full accent-ember" />
          <div className="flex justify-between text-xs font-semibold text-soot/70"><span>{fmt(t)}</span><span>{fmt(d)}</span></div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span aria-hidden="true">🔈</span>
        <input type="range" min="0" max="1" step="0.05" value={vol} aria-label="Volume"
          onChange={(e) => { setVol(+e.target.value); a.current.volume = +e.target.value }}
          className="w-24 accent-pine hidden sm:block" />
        <a href={SRC} download="Tuko-Mama-Collo.mp3"
          className="ml-auto rounded-full bg-pine text-cream font-semibold px-5 py-3 hover:bg-wine transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-gold">
          ↓ Download the song
        </a>
      </div>
    </div>
  )
}
