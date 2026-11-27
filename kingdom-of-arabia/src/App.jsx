import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, VolumeX, Coins, Trophy, LockKeyhole, ArrowLeft, ArrowRight, Sparkles, Shield, WandSparkles, Crosshair, BookOpen, Star, RotateCcw, Map, Swords } from 'lucide-react'
import { regions } from './data'

const SAVE_KEY = 'kingdom-arabia-save-v1'
const avatars = [
  { id: 'knight', name: 'Knight', role: 'Ksatria', icon: '🛡️', desc: 'Berani dan tangguh' },
  { id: 'mage', name: 'Mage', role: 'Penyihir', icon: '🧙', desc: 'Bijak dan penuh sihir' },
  { id: 'archer', name: 'Archer', role: 'Pemanah', icon: '🏹', desc: 'Lincah dan cermat' }
]
const initial = { screen: 'gate', player: '', avatar: 'knight', unlocked: 0, completed: [], coins: 0, xp: 0 }

function readSave() {
  try { const raw = localStorage.getItem(SAVE_KEY); return raw ? { ...initial, ...JSON.parse(raw) } : initial } catch { return initial }
}

function useSound(muted) {
  const ctx = useRef(null)
  return (kind) => {
    if (muted) return
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (!AudioContext) return
      if (!ctx.current) ctx.current = new AudioContext()
      const audio = ctx.current
      if (audio.state === 'suspended') audio.resume()
      const notes = {
        click: [[420, .07, 'triangle']], correct: [[660, .12, 'sine'], [880, .2, 'sine']],
        wrong: [[170, .22, 'sawtooth']], victory: [[523, .16, 'triangle'], [659, .16, 'triangle'], [784, .2, 'triangle'], [1046, .4, 'sine']],
        gate: [[110, .35, 'sawtooth'], [165, .4, 'triangle'], [330, .5, 'sine']]
      }
      let offset = 0
      notes[kind].forEach(([freq, duration, wave]) => {
        const osc = audio.createOscillator(), gain = audio.createGain()
        osc.type = wave; osc.frequency.setValueAtTime(freq, audio.currentTime + offset)
        gain.gain.setValueAtTime(.0001, audio.currentTime + offset)
        gain.gain.exponentialRampToValueAtTime(.12, audio.currentTime + offset + .02)
        gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + offset + duration)
        osc.connect(gain); gain.connect(audio.destination)
        osc.start(audio.currentTime + offset); osc.stop(audio.currentTime + offset + duration + .03)
        offset += duration * .72
      })
    } catch { /* Audio is optional; gameplay remains available. */ }
  }
}

function App() {
  const [save, setSave] = useState(readSave)
  const [muted, setMuted] = useState(false)
  const [nameInput, setNameInput] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('knight')
  const [regionIndex, setRegionIndex] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [shake, setShake] = useState(false)
  const [showVictory, setShowVictory] = useState(false)
  const [gateOpen, setGateOpen] = useState(false)
  const sound = useSound(muted)
  const avatar = avatars.find(a => a.id === save.avatar) || avatars[0]
  const region = regions[regionIndex]
  const question = region?.questions[questionIndex]
  const totalCompleted = save.completed.length
  const totalQuestions = regions.length * 5
  const progress = Math.round((totalCompleted * 5 / totalQuestions) * 100)

  useEffect(() => { localStorage.setItem(SAVE_KEY, JSON.stringify(save)) }, [save])

  const updateSave = (patch) => setSave(prev => ({ ...prev, ...patch }))
  const enterGate = () => { sound('gate'); setGateOpen(true); window.setTimeout(() => updateSave({ screen: 'intro' }), 1100) }
  const startGame = () => {
    if (!nameInput.trim()) return
    sound('click'); updateSave({ player: nameInput.trim().slice(0, 20), avatar: selectedAvatar, screen: 'map' })
  }
  const openRegion = (index) => {
    if (index > save.unlocked || save.completed.includes(index)) return
    sound('click'); setRegionIndex(index); setQuestionIndex(0); setFeedback(null); setShowVictory(false); updateSave({ screen: 'quiz' })
  }
  const answerQuestion = (option) => {
    if (feedback === 'correct') return
    if (option === question.answer) {
      sound('correct'); setFeedback('correct'); setSave(prev => ({ ...prev, xp: prev.xp + 10 }))
      window.setTimeout(() => {
        if (questionIndex === 4) {
          sound('victory'); setShowVictory(true)
          setSave(prev => ({ ...prev, coins: prev.coins + 50, completed: [...new Set([...prev.completed, regionIndex])], unlocked: Math.max(prev.unlocked, Math.min(regionIndex + 1, 3)) }))
        } else { setQuestionIndex(i => i + 1); setFeedback(null) }
      }, 850)
    } else {
      sound('wrong'); setFeedback('wrong'); setShake(true)
      window.setTimeout(() => { setFeedback(null); setShake(false) }, 650)
    }
  }
  const backToMap = () => { setShowVictory(false); updateSave({ screen: 'map' }) }
  const resetGame = () => { if (window.confirm('Hapus seluruh progres petualangan dan mulai dari awal?')) { localStorage.removeItem(SAVE_KEY); setSave(initial); setGateOpen(false); setNameInput(''); setSelectedAvatar('knight') } }

  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <div className="brand-mark"><span>✦</span><div><strong>KINGDOM <i>OF</i> ARABIA</strong><small>THE LOST LANGUAGE KINGDOM</small></div></div>
      <div className="top-actions">
        {save.player && <><div className="stat-pill"><Coins size={16}/><b>{save.coins}</b><span>GOLD</span></div><div className="stat-pill"><Star size={16}/><b>{save.xp}</b><span>XP</span></div></>}
        <button className="icon-button" onClick={() => setMuted(v => !v)} aria-label={muted ? 'Aktifkan suara' : 'Matikan suara'}>{muted ? <VolumeX/> : <Volume2/>}</button>
      </div>
    </header>

    <AnimatePresence mode="wait">
      {save.screen === 'gate' && <motion.main key="gate" className="gate-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: .97 }}>
        <div className="gate-sky"><div className="moon"/><div className="castle-silhouette"><div className="tower t1"/><div className="tower t2"/><div className="keep"/><div className="wall"/></div></div>
        <div className={`gate-arch ${gateOpen ? 'opened' : ''}`}>
          <div className="arch-stone"><div className="gate-door left-door"/><div className="gate-door right-door"/><div className="gate-glow"/></div>
        </div>
        <div className="gate-copy"><p className="eyebrow">✧ A FANTASY LANGUAGE ADVENTURE ✧</p><h1>THE LOST<br/><em>LANGUAGE</em> KINGDOM</h1><p className="gate-description">Sebuah kerajaan kehilangan bahasanya. Taklukkan empat wilayah dan pulihkan kekuatan kata-kata Arab.</p>
          <button className="gold-button" onClick={enterGate} disabled={gateOpen}><Swords size={18}/> {gateOpen ? 'GERBANG TERBUKA...' : 'KETUK GERBANG UNTUK MASUK'} <ArrowRight size={17}/></button>
          <span className="micro-copy">✦ YOUR JOURNEY BEGINS HERE ✦</span></div>
      </motion.main>}

      {save.screen === 'intro' && <motion.main key="intro" className="setup-screen page-wrap" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        <div className="section-heading"><span className="eyebrow">CHAPTER 00 · THE AWAKENING</span><h1>Siapa <em>Petualangmu?</em></h1><p>Raja menunggumu. Sebelum memulai perjalanan, kenalkan dirimu kepada kerajaan.</p></div>
        <div className="setup-card"><label className="field-label" htmlFor="player-name">NAMA PETUALANG</label><input id="player-name" maxLength="20" value={nameInput} onChange={e => setNameInput(e.target.value)} placeholder="Masukkan nama panggilanmu..." onKeyDown={e => e.key === 'Enter' && startGame()}/>
          <div className="field-label avatar-label">PILIH KARAKTER</div><div className="avatar-grid">{avatars.map(a => <button key={a.id} className={`avatar-card ${selectedAvatar === a.id ? 'selected' : ''}`} onClick={() => { setSelectedAvatar(a.id); sound('click') }}><span className="avatar-art">{a.icon}</span><b>{a.name}</b><small>{a.role}</small><em>{a.desc}</em></button>)}</div>
          <button className="gold-button full-button" disabled={!nameInput.trim()} onClick={startGame}>MULAI PETUALANGAN <ArrowRight size={18}/></button>
        </div>
      </motion.main>}

      {save.screen === 'map' && <motion.main key="map" className="map-screen page-wrap" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        <div className="welcome-row"><div><span className="eyebrow">THE KINGDOM MAP · SEASON I</span><h1>Selamat datang, <em>{save.player}</em></h1><p>Perjalananmu baru saja dimulai. Pulihkan bahasa kerajaan!</p></div><div className="hero-avatar"><span>{avatar.icon}</span><div><b>{avatar.name}</b><small>ROYAL ADVENTURER</small></div></div></div>
        <div className="progress-panel"><div className="progress-top"><span><Trophy size={16}/> KEMAJUAN PETUALANGAN</span><b>{progress}%</b></div><div className="progress-track"><div className="progress-fill" style={{ width: `${progress}%` }}/></div><div className="progress-bottom"><span>{totalCompleted} dari 4 wilayah dikuasai</span><span>{save.xp} XP terkumpul</span></div></div>
        <div className="map-title"><div><span className="eyebrow">CHOOSE YOUR DESTINATION</span><h2>Peta <em>Kerajaan</em></h2></div><span className="map-legend"><i/> TERBUKA <i className="locked-dot"/> TERKUNCI</span></div>
        <div className="world-map"><div className="map-contours"/><div className="map-path"/><div className="region-grid">{regions.map((r, i) => {
          const done = save.completed.includes(i), unlocked = i <= save.unlocked
          return <motion.button key={r.id} whileHover={unlocked && !done ? { y: -5, scale: 1.02 } : {}} className={`region-card region-${i} ${!unlocked ? 'locked' : ''} ${done ? 'done' : ''} ${i === save.unlocked && !done ? 'current' : ''}`} onClick={() => openRegion(i)} disabled={!unlocked || done}>
            <div className="region-art"><span>{r.icon}</span>{!unlocked && <div className="lock-overlay"><LockKeyhole size={26}/></div>}{done && <div className="done-stamp">✓</div>}</div>
            <div className="region-info"><span className="region-number">REGION 0{i + 1} · {r.difficulty}</span><h3>{r.name}</h3><p>{r.subtitle}</p><div className="region-footer"><span>{done ? 'WILAYAH DIKUASAI' : unlocked ? 'MASUK WILAYAH' : 'SELESAIKAN WILAYAH SEBELUMNYA'}</span>{done ? <Trophy size={15}/> : unlocked ? <ArrowRight size={15}/> : <LockKeyhole size={15}/>}</div></div>
          </motion.button>
        })}</div><div className="map-caption">✦ THE FOUR REALMS OF THE KINGDOM ✦</div></div>
        <div className="map-footer"><span><Shield size={15}/> PETUALANG: {save.player.toUpperCase()}</span><button onClick={resetGame}><RotateCcw size={14}/> RESET PROGRES</button></div>
      </motion.main>}

      {save.screen === 'quiz' && <motion.main key="quiz" className="quiz-screen page-wrap" initial={{ opacity: 0, x: 25 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -25 }}>
        <button className="back-button" onClick={backToMap}><ArrowLeft size={16}/> KEMBALI KE PETA</button>
        <div className="quiz-heading"><span className="eyebrow">REGION 0{regionIndex + 1} · {region.difficulty}</span><h1>{region.name}</h1><p>{region.story}</p></div>
        <div className="quiz-layout"><aside className="quest-sidebar"><div className="quest-emblem">{region.icon}</div><span className="eyebrow">YOUR COMPANION</span><div className="companion">{avatar.icon}<div><b>{save.player}</b><small>{avatar.role}</small></div></div><div className="quest-divider"/><span className="eyebrow">QUEST PROGRESS</span><div className="quest-progress"><b>{questionIndex + (feedback === 'correct' ? 1 : 0)}<small> / 5</small></b><div className="mini-track"><div style={{ width: `${((questionIndex + (feedback === 'correct' ? 1 : 0)) / 5) * 100}%` }}/></div></div><div className="quest-reward"><Coins size={17}/><span>REWARD</span><b>+50 GOLD</b></div></aside>
          <section className="question-card"><div className="question-top"><span><BookOpen size={15}/> KNOWLEDGE TRIAL</span><span>QUESTION {questionIndex + 1} / 5</span></div><div className="question-progress">{region.questions.map((_, i) => <i key={i} className={i < questionIndex ? 'passed' : i === questionIndex ? 'active' : ''}/>)}</div><div className="question-body"><span className="question-label">PILIH JAWABAN YANG PALING TEPAT</span><h2>{question.q}</h2><div className="answers">{question.options.map((opt, i) => <motion.button key={opt} whileTap={{ scale: .98 }} animate={feedback === 'wrong' && i === -1 ? { x: [0, -5, 5, 0] } : {}} className={`answer-option ${feedback === 'wrong' ? 'wrong' : ''} ${feedback === 'correct' && opt === question.answer ? 'correct' : ''}`} onClick={() => answerQuestion(opt)} disabled={feedback === 'correct'}><span>{String.fromCharCode(65 + i)}</span><b className={/[ء-ي]/.test(opt) ? 'arabic-option' : ''}>{opt}</b>{feedback === 'correct' && opt === question.answer && <span className="answer-check">✓</span>}</motion.button>)}</div>
            <AnimatePresence>{feedback === 'wrong' && <motion.div className="feedback wrong-feedback" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>✕ Belum tepat! Coba lagi, petualang.</motion.div>}{feedback === 'correct' && <motion.div className="feedback correct-feedback" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>✦ BENAR! {question.explain}</motion.div>}</AnimatePresence>
          </div><div className="question-bottom"><span><Sparkles size={14}/> Jawab dengan teliti untuk memperoleh XP</span><span>+10 XP / JAWABAN BENAR</span></div></section></div>
        <div className="quiz-footer"><span>✦ KNOWLEDGE IS THE GREATEST TREASURE ✦</span><span>{save.coins} GOLD · {save.xp} XP</span></div>
      </motion.main>}
    </AnimatePresence>

    <AnimatePresence>{showVictory && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="victory-modal" initial={{ opacity: 0, scale: .8, y: 25 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .9 }}><div className="victory-spark">✦</div><span className="eyebrow">QUEST COMPLETED · REGION 0{regionIndex + 1}</span><h2>Wilayah <em>Dikuasai!</em></h2><p>{region.name} berhasil kamu taklukkan. Pengetahuanmu semakin kuat!</p><div className="reward-row"><div><Coins/><b>+50</b><small>GOLD</small></div><div><Star/><b>+50</b><small>XP</small></div><div><Trophy/><b>5/5</b><small>SOAL SELESAI</small></div></div><div className="next-unlock">{regionIndex < 3 ? <><LockKeyhole size={17}/> Wilayah berikutnya telah terbuka!</> : <><Trophy size={17}/> Kamu telah memulihkan bahasa kerajaan!</>}</div><button className="gold-button full-button" onClick={backToMap}>{regionIndex < 3 ? 'LANJUTKAN PETUALANGAN' : 'KEMBALI KE KERAJAAN'} <ArrowRight size={18}/></button></motion.div></motion.div>}</AnimatePresence>
    <footer className="site-footer">CRAFTED FOR CURIOUS MINDS <span>✦</span> KINGDOM OF ARABIA © 2026</footer>
  </div>
}

export default App
