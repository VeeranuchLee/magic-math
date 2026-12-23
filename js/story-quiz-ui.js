/* Story Quiz page. Plain DOM, no build step.
   Narration is scheduled m4a clips. A missing clip stays silent.
   Sounds other than narration are WebAudio tones. */

import {
  PHRASES, SCENE_LABELS, TOPICS, clipFileName, generate, makeRng, numberClipIds, shuffle,
} from '../engine/story-quiz-bank.js'
import { clampTier, initialState, nextState, points } from '../engine/story-quiz-adapt.js'

const params = new URLSearchParams(location.search)
const askedWorld = params.get('world')
const world = askedWorld === 'unicorn' || askedWorld === 'mermaid' ? askedWorld : 'space'
const backHref = world + '-math.html'
const seed = params.has('seed') ? Number(params.get('seed')) : Math.random()
const rng = makeRng(seed)

document.documentElement.classList.add('world-' + world)
document.body.classList.add('world-' + world)

const ROUND = 10
let adapt = initialState(openingTier())
let best = loadBest()
let recent = loadRecent()
let phase = 'intro'
let current = null
let index = 0
let score = 0
let stars = new Array(ROUND).fill(null)
let plan = []
let roundTemplates = []
let roundFixed = []
let typed = ''
let clearOnNext = false
let picked = null
let floatText = ''
let popNow = false
let wobbleNow = false
let newBest = false
let advanceTimer = null
let lastLive = null

const app = document.getElementById('app')
let audio = null
const clipCache = new Map()
let sources = []
let speakToken = 0

function storageKey(name) {
  return 'cg.math.storyQuiz.' + world + '.' + name
}
function storageGet(name) {
  try { return localStorage.getItem(storageKey(name)) } catch (e) { return null }
}
function storageSet(name, value) {
  try { localStorage.setItem(storageKey(name), value) } catch (e) { /* private mode */ }
}
function openingTier() {
  if (params.has('tier')) return clampTier(params.get('tier'))
  const raw = storageGet('tier')
  if (raw == null || raw === '') return 2
  return clampTier(raw)
}
function loadBest() {
  const raw = storageGet('best')
  if (raw == null || raw === '') return null
  const n = Number(raw)
  return Number.isFinite(n) ? n : null
}
function loadRecent() {
  const raw = storageGet('recent')
  if (!raw) return []
  try {
    const data = JSON.parse(raw)
    if (!Array.isArray(data)) return []
    return data.slice(-2).map((round) => ({
      templates: Array.isArray(round && round.templates) ? round.templates.filter((id) => typeof id === 'string') : [],
      fixed: Array.isArray(round && round.fixed) ? round.fixed.filter((id) => typeof id === 'string') : [],
    }))
  } catch (e) {
    return []
  }
}
function saveTier() {
  storageSet('tier', String(adapt.tier))
}
function avoidLists() {
  const templates = []
  const fixed = []
  for (const round of recent) {
    templates.push(...round.templates)
    fixed.push(...round.fixed)
  }
  return { templates, fixed }
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[ch]))
}
function iconBack() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
}
function iconSpeaker() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 5L6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a4 4 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M17.8 6a7 7 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
}
function iconBackspace() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-5-7 5-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 9l5 6M16 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
}
function iconStar() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.2l2.6 5.6 6.2.8-4.5 4.2 1.2 6.1L12 16.2 6.5 19l1.2-6.1L3.2 8.6l6.2-.8z" fill="currentColor"/></svg>'
}

function getContext() {
  const Ctor = window.AudioContext || window.webkitAudioContext
  if (!Ctor) return null
  if (!audio || audio.state === 'closed') {
    audio = new Ctor()
    clipCache.clear()
  }
  if (audio.state === 'suspended') {
    const pending = audio.resume()
    if (pending && typeof pending.catch === 'function') pending.catch(() => {})
  }
  return audio
}
if (typeof AudioWake !== 'undefined') {
  AudioWake.attach(getContext, () => {
    speakToken += 1
    sources = []
    audio = null
    clipCache.clear()
  })
}

function stopLine() {
  speakToken += 1
  for (const src of sources) {
    try { src.stop() } catch (e) { /* already ended */ }
  }
  sources = []
}
function clipUrl(id) {
  const folder = id.indexOf('cw-') === 0 ? 'cast-words' : 'story-quiz'
  return 'assets-runtime/narration/' + folder + '/' + clipFileName(id) + '.m4a'
}
function decodeBuffer(ctx, bytes) {
  const copy = bytes.slice(0)
  return new Promise((resolve, reject) => {
    try {
      const result = ctx.decodeAudioData(copy, resolve, reject)
      if (result && typeof result.then === 'function') result.then(resolve, reject)
    } catch (err) {
      reject(err)
    }
  })
}
async function loadBuffer(ctx, id) {
  if (clipCache.has(id)) return clipCache.get(id)
  try {
    const res = await fetch(clipUrl(id))
    if (!res || !res.ok) {
      clipCache.set(id, null)
      return null
    }
    const bytes = await res.arrayBuffer()
    if (ctx.state === 'closed') return null
    const buf = await decodeBuffer(ctx, bytes)
    clipCache.set(id, buf)
    return buf
  } catch (e) {
    clipCache.set(id, null)
    return null
  }
}
/* Fetch every clip before starting. One miss and the line stays silent. */
async function speak(ids) {
  stopLine()
  const token = speakToken
  const ctx = getContext()
  if (!ctx || !ids || !ids.length) return
  const buffers = await Promise.all(ids.map((id) => loadBuffer(ctx, id)))
  if (token !== speakToken || ctx.state === 'closed') return
  if (buffers.some((buf) => !buf)) return
  let when = ctx.currentTime + 0.05
  const playing = []
  for (const buf of buffers) {
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.connect(ctx.destination)
    src.start(when)
    playing.push(src)
    when += buf.duration + 0.06
  }
  if (token !== speakToken) {
    for (const src of playing) {
      try { src.stop() } catch (e) { /* replaced */ }
    }
    return
  }
  sources = playing
}
function tone(kind) {
  const ctx = getContext()
  if (!ctx || ctx.state === 'closed') return
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.connect(gain)
  gain.connect(ctx.destination)
  const now = ctx.currentTime
  gain.gain.setValueAtTime(0.0001, now)
  if (kind === 'chime') {
    osc.frequency.setValueAtTime(523, now)
    osc.frequency.exponentialRampToValueAtTime(784, now + 0.18)
    gain.gain.exponentialRampToValueAtTime(0.13, now + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42)
    osc.start(now)
    osc.stop(now + 0.44)
  } else {
    osc.frequency.setValueAtTime(240, now)
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.16)
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28)
    osc.start(now)
    osc.stop(now + 0.3)
  }
}

function hasPictures(q) {
  return !!(q && Array.isArray(q.choices) && q.choices.length)
}
function drawFor(slot) {
  const avoid = avoidLists()
  const first = plan[slot % plan.length]
  const order = [first].concat(plan.filter((topic) => topic !== first))
  const preferFixed = rng() < 0.25
  for (const topic of order) {
    const made = generate(rng, {
      tier: adapt.tier,
      topic,
      avoidTemplateIds: avoid.templates,
      avoidFixedIds: avoid.fixed,
      usedTemplateIds: roundTemplates,
      usedFixedIds: roundFixed,
      preferFixed,
    })
    if (!made) continue
    if (made.fixed) roundFixed.push(made.id)
    else roundTemplates.push(made.templateId || made.id)
    return made
  }
  return null
}
function startRound(greet) {
  if (advanceTimer) {
    clearTimeout(advanceTimer)
    advanceTimer = null
  }
  index = 0
  score = 0
  stars = new Array(ROUND).fill(null)
  roundTemplates = []
  roundFixed = []
  plan = shuffle(TOPICS.slice(), rng)
  typed = ''
  clearOnNext = false
  picked = null
  floatText = ''
  newBest = false
  saveTier()
  const drawn = drawFor(0)
  if (!drawn) {
    phase = 'intro'
    current = null
    render()
    return
  }
  current = drawn
  phase = 'ask'
  const line = greet ? ['sq-ui-lets-go'].concat(current.say) : current.say.slice()
  speak(line)
  render()
}
function armAdvance() {
  if (advanceTimer) clearTimeout(advanceTimer)
  advanceTimer = setTimeout(() => {
    advanceTimer = null
    goNext()
  }, 1800)
}
function goNext() {
  if (phase !== 'solved') return
  phase = 'advancing'
  if (advanceTimer) {
    clearTimeout(advanceTimer)
    advanceTimer = null
  }
  floatText = ''
  picked = null
  typed = ''
  clearOnNext = false
  index += 1
  if (index >= ROUND) {
    finish()
    return
  }
  const drawn = drawFor(index)
  if (!drawn) {
    finish()
    return
  }
  current = drawn
  phase = 'ask'
  speak(current.say.slice())
  render()
}
function addPoints(gained) {
  if (!gained) {
    floatText = ''
    return
  }
  score += gained
  floatText = '+' + gained
  popNow = true
}
function win(attempt) {
  addPoints(points(current.tier, { try: attempt, correct: true }))
  stars[index] = attempt === 1 ? 'gold' : 'silver'
  adapt = nextState(adapt, { try: attempt, correct: true })
  saveTier()
  phase = 'solved'
  tone('chime')
  speak(['sq-ui-thats-right'])
  armAdvance()
  render()
}
function miss(attempt) {
  tone('boop')
  if (attempt === 1) {
    phase = 'retry'
    clearOnNext = true
    wobbleNow = true
    floatText = ''
    speak(['sq-ui-nearly-hint'].concat(current.hintSay, ['sq-ui-try-again']))
    render()
    return
  }
  addPoints(points(current.tier, { try: 2, correct: false }))
  stars[index] = 'learned'
  adapt = nextState(adapt, { try: 2, correct: false })
  saveTier()
  phase = 'solved'
  speak(['sq-ui-answer-is'].concat(numberClipIds(current.answer), current.hintSay))
  render()
}
function checkPad() {
  if (phase !== 'ask' && phase !== 'retry') return
  if (!current || hasPictures(current)) return
  const prev = phase
  phase = 'marking'
  if (typed === '') {
    phase = prev
    return
  }
  const value = Number.parseInt(typed, 10)
  if (value === current.answer) win(prev === 'retry' ? 2 : 1)
  else miss(prev === 'retry' ? 2 : 1)
}
function choose(raw) {
  if (phase !== 'ask' && phase !== 'retry') return
  if (!current || !hasPictures(current)) return
  const prev = phase
  phase = 'marking'
  const value = Number(raw)
  picked = value
  if (value === current.answer) win(prev === 'retry' ? 2 : 1)
  else miss(prev === 'retry' ? 2 : 1)
}
function pressDigit(digit) {
  if (phase !== 'ask' && phase !== 'retry') return
  if (!/^[0-9]$/.test(digit || '')) return
  if (clearOnNext) {
    typed = ''
    clearOnNext = false
  }
  if (typed.length >= 4) return
  typed += digit
  render()
}
function pressBackspace() {
  if (phase !== 'ask' && phase !== 'retry') return
  if (clearOnNext) {
    typed = ''
    clearOnNext = false
    render()
    return
  }
  typed = typed.slice(0, -1)
  render()
}
function finish() {
  phase = 'done'
  const prev = best
  const beaten = prev == null || score > prev
  newBest = beaten
  if (beaten) {
    best = score
    storageSet('best', String(score))
  }
  recent = recent.concat([{ templates: roundTemplates.slice(), fixed: roundFixed.slice() }]).slice(-2)
  storageSet('recent', JSON.stringify(recent))
  const line = ['sq-ui-round-done']
  if (beaten) line.push('sq-ui-new-best')
  speak(line)
  render()
}
function speakCurrent() {
  if (phase === 'intro') speak(['sq-ui-lets-go'])
  else if (phase === 'done') {
    const line = ['sq-ui-round-done']
    if (newBest) line.push('sq-ui-new-best')
    speak(line)
  } else if (current) speak(current.say.slice())
}

function ladderHtml() {
  let bars = ''
  for (let level = 1; level <= 5; level++) {
    bars += '<i class="bar' + (level <= adapt.tier ? ' on' : '') + '"></i>'
  }
  return '<div class="ladder" role="img" aria-label="Level ' + adapt.tier + ' of 5">' + bars + '</div>'
}
function pipsHtml() {
  let html = ''
  for (let i = 0; i < ROUND; i++) {
    const kind = stars[i]
    let cls = 'pip'
    if (kind) cls += ' ' + kind
    if (phase !== 'intro' && phase !== 'done' && i === index) cls += ' now'
    html += '<i class="' + cls + '"></i>'
  }
  return '<div class="pips" aria-hidden="true">' + html + '</div>'
}
function topHtml() {
  return '<header class="top">'
    + '<a class="icon-btn" href="' + esc(backHref) + '" aria-label="Back">' + iconBack() + '</a>'
    + '<h1 class="title">Story Quiz</h1>'
    + ladderHtml()
    + pipsHtml()
    + '<div class="score' + (popNow ? ' pop' : '') + '" aria-label="Score ' + score + '">'
    + '<span class="score-star" aria-hidden="true">' + iconStar() + '</span>'
    + '<span class="score-num">' + score + '</span></div>'
    + '</header>'
}
function tenFrame(n) {
  if (n < 1 || n > 10) return ''
  let dots = ''
  for (let i = 0; i < 10; i++) dots += '<i class="piplet' + (i < n ? ' on' : '') + '"></i>'
  return '<span class="ten" aria-hidden="true">' + dots + '</span>'
}
function choicesHtml() {
  const locked = phase !== 'ask' && phase !== 'retry'
  return '<div class="choices">' + current.choices.map((n) => {
    const cls = 'choice' + (picked === n ? ' picked' : '')
    return '<button type="button" class="' + cls + '" data-action="choice" data-value="' + n + '"'
      + (locked ? ' disabled' : '') + '><span class="num">' + n + '</span>' + tenFrame(n) + '</button>'
  }).join('') + '</div>'
}
function padHtml() {
  const locked = phase !== 'ask' && phase !== 'retry'
  const off = locked ? ' disabled' : ''
  const digit = (n) => '<button type="button" class="key" data-action="digit" data-digit="' + n + '"' + off + '>' + n + '</button>'
  const keys = digit(1) + digit(2) + digit(3)
    + '<button type="button" class="key" data-action="backspace" aria-label="Backspace"' + off + '>' + iconBackspace() + '</button>'
    + digit(4) + digit(5) + digit(6) + digit(0)
    + digit(7) + digit(8) + digit(9)
    + '<button type="button" class="key check" data-action="check"' + off + '>Check</button>'
  const shown = typed === '' ? '&#160;' : esc(typed)
  return '<div class="readout">' + shown + '</div><div class="pad">' + keys + '</div>'
}
function sceneHtml() {
  const id = current.scene
  const label = SCENE_LABELS[id] || id
  return '<figure class="scene no-photo scene-' + esc(id) + '">'
    + '<img alt="" src="assets-runtime/story-quiz/' + esc(id) + '.webp">'
    + '<figcaption>' + esc(label) + '</figcaption></figure>'
}
function feedbackCopy() {
  if (!current) return ''
  if (phase === 'retry') return PHRASES['ui-nearly-hint']
  if (phase === 'solved' && stars[index] === 'learned') {
    return PHRASES['ui-answer-is'] + ' ' + current.answer + '. ' + current.hintText
  }
  if (phase === 'solved') return PHRASES['ui-thats-right']
  return ''
}
function feedbackHtml() {
  const text = feedbackCopy()
  if (!text && !floatText) return '<div class="feedback"></div>'
  const learned = phase === 'solved' && stars[index] === 'learned'
  const cls = phase === 'retry' ? 'feedback soft' : (learned ? 'feedback answer' : 'feedback')
  const spark = phase === 'solved' && !learned
    ? '<span class="sparkles" aria-hidden="true">' + iconStar() + iconStar() + iconStar() + '</span>'
    : ''
  const floater = floatText ? '<span class="float" aria-hidden="true">' + esc(floatText) + '</span>' : ''
  return '<div class="' + cls + '">' + spark + '<p>' + esc(text) + '</p>' + floater + '</div>'
}
function hintHtml() {
  return '<aside class="hint"><button type="button" class="icon-btn" data-action="hint" aria-label="Hear the hint">'
    + iconSpeaker() + '</button><p>' + esc(current.hintText) + '</p></aside>'
}
function playHtml() {
  const showHint = phase === 'retry' || (phase === 'solved' && stars[index] !== 'gold')
  const again = phase === 'retry' ? '<p class="again">' + esc(PHRASES['ui-try-again']) + '</p>' : ''
  const next = phase === 'solved' ? '<button type="button" class="btn next" data-action="next">Next</button>' : ''
  const hint = showHint ? hintHtml() : ''
  const sideHint = showHint ? '<div class="hint-slot hint-slot-side">' + hint + '</div>' : ''
  const inlineHint = showHint ? '<div class="hint-slot hint-slot-inline">' + hint + '</div>' : ''
  return '<div class="stage' + (showHint ? ' with-hint' : '') + '">'
    + '<div class="scene-col">' + sceneHtml() + sideHint + '</div>'
    + '<section class="card' + (wobbleNow ? ' wobble' : '') + '">'
    + '<div class="qrow"><p class="question">' + esc(current.text) + '</p>'
    + '<button type="button" class="icon-btn" data-action="speak" aria-label="Hear the question">'
    + iconSpeaker() + '</button></div>'
    + again
    + inlineHint
    + (hasPictures(current) ? choicesHtml() : padHtml())
    + feedbackHtml()
    + next
    + '</section></div>'
}
function collageHtml() {
  return '<div class="collage">' + ['shop', 'garden', 'bakery'].map((id) => {
    return '<img alt="" src="assets-runtime/story-quiz/' + id + '.webp">'
  }).join('') + '</div>'
}
function introHtml() {
  return '<div class="stage solo"><section class="card intro-card">'
    + collageHtml()
    + '<p class="question">' + esc(PHRASES['ui-lets-go']) + '</p>'
    + '<button type="button" class="icon-btn" data-action="speak" aria-label="Hear it">' + iconSpeaker() + '</button>'
    + '<button type="button" class="btn" data-action="go">Let&#39;s go</button>'
    + '</section></div>'
}
function starsHtml() {
  return '<div class="stars" aria-hidden="true">' + stars.map((kind) => {
    return '<span class="star ' + (kind || '') + '">' + iconStar() + '</span>'
  }).join('') + '</div>'
}
function finishHtml() {
  const bestShown = best == null ? 0 : best
  const banner = newBest ? '<p class="new-best">' + esc(PHRASES['ui-new-best']) + '</p>' : ''
  return '<div class="stage solo"><section class="card finish-card">'
    + '<h2>' + esc(PHRASES['ui-round-done']) + '</h2>'
    + starsHtml()
    + '<p class="score-label">Score</p>'
    + '<p class="big-score">' + score + '</p>'
    + '<p class="best-line">Best score ' + bestShown + '</p>'
    + banner
    + ladderHtml()
    + '<div class="actions">'
    + '<button type="button" class="btn" data-action="again">Play again</button>'
    + '<a class="btn secondary" href="' + esc(backHref) + '">Back</a>'
    + '</div></section></div>'
}
function screenHtml() {
  const body = phase === 'intro' ? introHtml() : (phase === 'done' ? finishHtml() : playHtml())
  return '<div class="screen">' + topHtml() + body + '</div>'
}
function liveMessage() {
  if (phase === 'done') {
    return PHRASES['ui-round-done'] + (newBest ? ' ' + PHRASES['ui-new-best'] : '')
  }
  if (phase === 'retry' && current) {
    return PHRASES['ui-nearly-hint'] + ' ' + current.hintText + ' ' + PHRASES['ui-try-again']
  }
  return feedbackCopy()
}
function armPhoto() {
  const frame = document.querySelector('#sq-view .scene')
  if (!frame) return
  const img = frame.querySelector('img')
  if (!img) return
  const show = () => {
    if (img.naturalWidth > 0) frame.classList.remove('no-photo')
  }
  img.addEventListener('load', show)
  img.addEventListener('error', () => frame.classList.add('no-photo'))
  show()
}
function render() {
  let view = document.getElementById('sq-view')
  let live = document.getElementById('sq-live')
  if (!view || !live) {
    app.innerHTML = '<div id="sq-live" class="sr" aria-live="polite" aria-atomic="true"></div><div id="sq-view"></div>'
    view = document.getElementById('sq-view')
    live = document.getElementById('sq-live')
  }
  view.innerHTML = screenHtml()
  const message = liveMessage()
  if (message !== lastLive) {
    lastLive = message
    live.textContent = message
  }
  armPhoto()
  popNow = false
  wobbleNow = false
}

window.storyQuiz = {
  state() {
    return {
      score, best, index, seed, world, phase,
      stars: stars.slice(),
      streak: adapt.streak,
      tier: adapt.tier,
    }
  },
  tier() { return adapt.tier },
  question() {
    if (!current || phase === 'intro') return null
    return {
      id: current.id,
      topic: current.topic,
      tier: current.tier,
      scene: current.scene,
      text: current.text,
      answer: current.answer,
      choices: current.choices ? current.choices.slice() : null,
    }
  },
}

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]')
  if (!el || !app.contains(el)) return
  const action = el.getAttribute('data-action')
  if (action === 'go') startRound(true)
  else if (action === 'again') startRound(false)
  else if (action === 'next') goNext()
  else if (action === 'choice') choose(el.getAttribute('data-value'))
  else if (action === 'digit') pressDigit(el.getAttribute('data-digit'))
  else if (action === 'backspace') pressBackspace()
  else if (action === 'check') checkPad()
  else if (action === 'speak') speakCurrent()
  else if (action === 'hint') speak(current ? current.hintSay.slice() : [])
})
document.addEventListener('keydown', (event) => {
  if (!current || hasPictures(current)) return
  if (phase !== 'ask' && phase !== 'retry') return
  if (event.metaKey || event.ctrlKey || event.altKey) return
  if (/^[0-9]$/.test(event.key)) {
    event.preventDefault()
    pressDigit(event.key)
  } else if (event.key === 'Backspace') {
    event.preventDefault()
    pressBackspace()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    checkPad()
  }
})

render()
