/* Story Quiz question bank. Pure ES module: no DOM.
   numberToWords is the British reader from mermaid-math.html ("and" before a
   final part under one hundred). Numbers are shown as digits and spoken as
   cast-word clips. Phrase clips are sq-<phrase id>. */

export const SCENES = ['shop', 'bakery', 'picnic', 'farm', 'garden', 'bus-stop', 'playground', 'kitchen']
export const SCENE_LABELS = {
  shop: 'Shop', bakery: 'Bakery', picnic: 'Picnic', farm: 'Farm',
  garden: 'Garden', 'bus-stop': 'Bus stop', playground: 'Playground', kitchen: 'Kitchen',
}
export const TOPICS = ['add', 'subtract', 'multiply', 'share', 'money', 'time', 'measure', 'compare']
export const TIER_RANGE = {
  1: { min: 0, max: 10, choices: 3 },
  2: { min: 0, max: 20, choices: 4 },
  3: { min: 0, max: 50, choices: 0 },
  4: { min: 0, max: 100, choices: 0 },
  5: { min: 0, max: 1000, choices: 0 },
}
export const NAMES = ['mia', 'leo', 'ava', 'sam', 'zara', 'ben', 'lily', 'max', 'nina', 'omar', 'ana', 'kai']
export const TIERS = [1, 2, 3, 4, 5]
export const UI_LINES = [
  'ui-thats-right', 'ui-nearly-hint', 'ui-answer-is', 'ui-round-done', 'ui-lets-go', 'ui-try-again',
  'ui-new-best',
]
const N1 = ['mia', 'leo', 'ava']
const N2 = ['sam', 'zara', 'ben']
const N3 = ['lily', 'max', 'nina']
const N4 = ['omar', 'ana', 'kai']

export const PHRASES = {}

/* File name of a clip (Claude, 2026-12-12). Phrase ids keep their punctuation
   ("how-many-now?", "more-stickers.") because the punctuation changes how the line is
   spoken, but a file name may not carry '?', ':' or a trailing '.': the canonical
   Windows checkout cannot hold '?' or ':' at all. Trailing marks become words, so
   "packs" and "packs." stay two different files. */
export function clipFileName(clipId) {
  if (!clipId.startsWith('sq-')) return clipId
  const safe = clipId.slice(3)
    .replace(/\?$/, '-q').replace(/\.$/, '-stop').replace(/:$/, '-colon').replace(/!$/, '-bang')
    .replace(/[^a-z0-9-]+/gi, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').toLowerCase()
  return 'sq-' + safe
}
function P(id, text) {
  if (PHRASES[id]) throw new Error('duplicate phrase ' + id)
  PHRASES[id] = text
}
const NAME_TEXT = {
  mia: 'Mia', leo: 'Leo', ava: 'Ava', sam: 'Sam', zara: 'Zara', ben: 'Ben',
  lily: 'Lily', max: 'Max', nina: 'Nina', omar: 'Omar', ana: 'Ana', kai: 'Kai',
}
for (const id of NAMES) P(id, NAME_TEXT[id])

const UI_TEXT = {
  'ui-thats-right': "That's right!",
  'ui-nearly-hint': 'Nearly! Here is a hint.',
  'ui-answer-is': 'The answer is',
  'ui-round-done': 'You finished the round! Great thinking!',
  'ui-lets-go': "Let's solve some story problems!",
  'ui-try-again': 'Have another go.',
  'ui-new-best': 'New best score!',
}
for (const id of UI_LINES) P(id, UI_TEXT[id])

function glue(map) { for (const id of Object.keys(map)) P(id, map[id]) }
glue({
  'has': 'has', 'gets': 'gets', 'puts': 'puts', 'picks': 'picks', 'bakes': 'bakes',
  'adds': 'adds', 'eats': 'eats', 'gives': 'gives', 'counts': 'counts',
  'uses': 'uses', 'buys': 'buys', 'walks': 'walks', 'finds': 'finds', 'plants': 'plants',
  'packs': 'packs', 'makes': 'makes', 'pays-with': 'pays with',
  'shares-them-fairly-between': 'shares them fairly between',
  'away.': 'away.', 'of-them.': 'of them.', 'than-that.': 'than that.',
  'o-clock.': "o'clock.", 'o-clock?': "o'clock?",
  'legs.': 'legs.', 'wheels.': 'wheels.', 'wings.': 'wings.',
  'centimetres.': 'centimetres.', 'centimetres-long.': 'centimetres long.',
  'centimetres-tall.': 'centimetres tall.', 'metres.': 'metres.',
  'the-bus-comes': 'The bus comes', 'the-cake-was-ready': 'The cake was ready',
  'the-game-ends': 'The game ends', 'the-show-starts': 'The show starts',
  'the-show-started': 'The show started',
  'it-is': 'It is', 'it-has-been-baking-for': 'It has been baking for',
  'the-pie-needs': 'The pie needs', 'half-an-hour-passes.': 'Half an hour passes.',
  'then': 'Then', 'the-walk-there-is': 'The walk there is', 'the-walk-back-is': 'The walk back is',
  'a-metre-is': 'A metre is', 'the-cloth-is': 'The cloth is', 'the-ribbon-is': 'The ribbon is',
  'another-string-is': 'Another string is',
  'the-string-is': 'The string is', 'a-red-ribbon-is': 'A red ribbon is',
  'a-blue-ribbon-is': 'A blue ribbon is', 'the-red-ribbon-is': 'The red ribbon is',
  'the-blue-ribbon-is': 'The blue ribbon is', 'the-tower-is': 'The tower is',
  'the-tall-tower-is': 'The tall tower is', 'the-short-tower-is': 'The short tower is',
  'the-train-has': 'The train has', 'it-sells': 'It sells',
  'the-path-is': 'The path is', 'the-long-path-is': 'The long path is',
  'the-short-path-is': 'The short path is', 'the-sunflower-is': 'The sunflower is',
  'the-daisy-is': 'The daisy is', 'the-slide-is': 'The slide is', 'the-swing-is': 'The swing is',
  'the-first-plant-is': 'The first plant is', 'it-grows': 'It grows',
  'the-other-plant-is': 'The other plant is', 'the-first-tower-is': 'The first tower is',
  'the-other-tower-is': 'The other tower is',
  'a-pencil-costs': 'A pencil costs', 'a-sticker-costs': 'A sticker costs',
  'a-bun-costs': 'A bun costs', 'a-book-costs': 'A book costs', 'a-cake-costs': 'A cake costs',
  'a-toy-costs': 'A toy costs', 'a-ball-costs': 'A ball costs', 'a-balloon-costs': 'A balloon costs',
  'an-orange-costs': 'An orange costs', 'a-crayon-costs': 'A crayon costs',
  'a-muffin-costs': 'A muffin costs', 'a-pencil-is': 'A pencil is', 'a-crayon-is': 'A crayon is',
  'a-red-scarf-is': 'A red scarf is', 'a-blue-scarf-is': 'A blue scarf is',
  'the-shop-has': 'The shop has', 'the-family-eats': 'The family eats',
  'the-friends-eat': 'The friends eat', 'each-duck-has': 'Each duck has',
  'each-bird-has': 'Each bird has', 'each-bike-has': 'Each bike has',
  'each-dog-has': 'Each dog has', 'each-car-has': 'Each car has',
  'each-pack-has': 'Each pack has', 'each-bag-has': 'Each bag has',
  'each-box-has': 'Each box has', 'each-row-has': 'Each row has',
  'each-team-has': 'Each team has', 'each-basket-has': 'Each basket has',
  'each-tray-has': 'Each tray has', 'each-jar-has': 'Each jar has',
  'put-them-in-a-line.': 'Put them in a line.',
  'put-them-end-to-end.': 'Put them end to end.',
  'blocks-tall.': 'blocks tall.',
  'of-them-away.': 'of them away.',
  'people-are-already-on.': 'people are already on.',
  'more-people-get-on.': 'more people get on.',
  'minutes-past': 'minutes past', 'now.': 'now.',
  'how-many-minutes-until': 'How many minutes until',
  'seeds-do-not-grow.': 'seeds do not grow.',
  'bags-are-by-the-stop.': 'bags are by the stop.',
  'ducks-sit-by-the-pond.': 'ducks sit by the pond.',
  'duck-sits-by-the-pond.': 'duck sits by the pond.',
  'bags-of-rolls.': 'bags of rolls.', 'teams-play.': 'teams play.',
  'boxes-of-cakes.': 'boxes of cakes.', 'carrots-are-in-the-basket.': 'carrots are in the basket.',
  'muffins-are-on-the-tray.': 'muffins are on the tray.',
  'sandwiches-are-on-the-plate.': 'sandwiches are on the plate.',
  'red-balloons-and': 'red balloons and', 'blue-balloons.': 'blue balloons.',
  'the-box-holds': 'The box holds', 'the-basket-holds': 'The basket holds',
  'the-tray-holds': 'The tray holds', 'the-tin-holds': 'The tin holds',
  'there-are': 'There are', 'the-bakery-has': 'The bakery has', 'and': 'and',
  'each-crate-has': 'Each crate has', 'a-jar-costs': 'A jar costs',
  'more-bag-arrives.': 'more bag arrives.', 'more-bags-arrive.': 'more bags arrive.',
  'more-sticker': 'more sticker', 'more-stickers': 'more stickers',
  'more-balloon': 'more balloon', 'more-balloons': 'more balloons',
  'how-many-metres-are-left?': 'How many metres are left?',
  'red-flower': 'red flower', 'red-flowers': 'red flowers',
  'yellow-flower.': 'yellow flower.', 'yellow-flowers.': 'yellow flowers.',
  'bag-of-rolls.': 'bag of rolls.', 'team-plays.': 'team plays.',
  'box-of-cakes.': 'box of cakes.',
  'carrot-is-in-the-basket.': 'carrot is in the basket.',
  'muffin-is-on-the-tray.': 'muffin is on the tray.',
  'sandwich-is-on-the-plate.': 'sandwich is on the plate.',
  'dog-stands-in-the-park.': 'dog stands in the park.',
  'dogs-stand-in-the-park.': 'dogs stand in the park.',
  'bag-is-by-the-stop.': 'bag is by the stop.',
})

glue({
  'how-many-now?': 'How many now?',
  'how-many-are-there-now?': 'How many are there now?',
  'how-many-altogether?': 'How many altogether?',
  'how-many-do-they-make-altogether?': 'How many do they make altogether?',
  'how-many-do-they-have-altogether?': 'How many do they have altogether?',
  'how-many-are-left?': 'How many are left?',
  'how-many-legs-altogether?': 'How many legs altogether?',
  'how-many-wheels-altogether?': 'How many wheels altogether?',
  'how-many-wings-altogether?': 'How many wings altogether?',
  'how-many-does-each-friend-get?': 'How many does each friend get?',
  'how-many-are-left-over?': 'How many are left over?',
  'how-many-coins-altogether?': 'How many coins altogether?',
  'how-many-coins-are-left?': 'How many coins does the shop give back?',
  'how-many-more-does': 'How many more does',
  'have?': 'have?',
  'what-o-clock-is-it-then?': 'What time is it then?',
  'what-o-clock-was-that?': 'What time was that?',
  'what-o-clock-does-it-end?': 'What time does it end?',
  'what-time-did-it-start?': 'What time did it start?',
  'how-many-minutes-are-left?': 'How many minutes are left?',
  'how-many-minutes-is-that?': 'How many minutes is that?',
  'how-many-minutes-altogether?': 'How many minutes altogether?',
  'how-many-minutes-past-the-next-hour?': 'How many minutes past the next hour will it be?',
  'how-many-centimetres-altogether?': 'How many centimetres altogether?',
  'how-many-centimetres-are-left?': 'How many centimetres are left?',
  'how-many-centimetres-is-that?': 'How many centimetres is that?',
  'how-many-centimetres-shorter-is-the-cloth?': 'How many centimetres shorter than a metre is the cloth?',
  'how-many-centimetres-taller-is-the-first-plant?': 'How many centimetres taller is the first plant?',
  'how-many-centimetres-taller-is-the-first-tower?': 'How many centimetres taller is the first tower?',
  'how-many-centimetres-taller-is-the-tall-tower?': 'How many centimetres taller is the tall tower?',
  'how-many-centimetres-longer-is-the-red-ribbon?': 'How many centimetres longer is the red ribbon?',
  'how-many-centimetres-longer-is-the-long-path?': 'How many centimetres longer is the long path?',
  'how-many-steps-are-left?': 'How many steps are left?',
  'how-many-blocks-tall-now?': 'How many blocks tall is it now?',
  'how-many-steps-altogether?': 'How many steps altogether?',
  'how-many-children-altogether?': 'How many children altogether?',
  'how-many-are-still-out?': 'How many are still out?',
  'how-many-empty-seats-are-left?': 'How many empty seats are left?',
  'how-many-flowers-altogether?': 'How many flowers altogether?',
  'how-many-books-are-left?': 'How many books are left?',
  'how-many-balloons-altogether?': 'How many balloons altogether?',
  'how-many-eggs-altogether?': 'How many eggs altogether?',
  'how-many-buns-now?': 'How many buns now?',
  'how-many-seeds-grow?': 'How many seeds grow?',
  'how-many-sandwiches-altogether?': 'How many sandwiches altogether?',
  'how-many-cakes-altogether?': 'How many cakes altogether?',
  'how-many-rolls-altogether?': 'How many rolls altogether?',
  'how-many-bags-now?': 'How many bags now?',
  'how-many-more-red-than-blue-now?': 'How many more red than blue now?',
  'how-many-centimetres-taller-is-the-slide?': 'How many centimetres taller is the slide?',
  'how-many-centimetres-taller-is-the-sunflower?': 'How many centimetres taller is the sunflower?',
  'how-many-centimetres-taller-is-the-first-plant-now?': 'How many centimetres taller is the first plant now?',
  'how-many-stickers-now?': 'How many stickers now?',
  'how-many-tarts-altogether?': 'How many tarts altogether?',
  'how-many-pies-altogether?': 'How many pies altogether?',
  'how-many-biscuits-altogether?': 'How many biscuits altogether?',
  'how-many-peaches-altogether?': 'How many peaches altogether?',
  'how-many-grapes-are-left?': 'How many grapes are left?',
  'how-many-cards-altogether?': 'How many cards altogether?',
  'how-many-tins-altogether?': 'How many tins altogether?',
  'start-at': 'Start at',
  'and-count-on': 'and count on',
  'more.': 'more.',
  'and-count-back': 'and count back',
  'add': 'Add',
  'again-for-each-group.': 'again for each group.',
  'give-1-each.': 'Give 1 to each friend, again and again, until they are all gone.',
  'share-them-out.': 'Share them out.',
  'left-over-fairly.': 'The ones you cannot share fairly are left over.',
  'count-up-from': 'Count up from',
  'to': 'to',
  'take': 'Take',
  'away-from': 'away from',
  'take-the-price-away.': 'Take the price away from the coins paid.',
  'first-find-the-cost.': 'First find what they all cost.',
  'then-take-that-away.': 'Then take that away from the coins paid.',
  'count-on': 'Count on',
  'count-back': 'Count back',
  'from': 'from',
  'multiply': 'Multiply',
  'by': 'by',
  'then-take-away': 'Then take away',
  'then-take': 'Then take',
  'then-add': 'Then add',
  'first-take': 'First take',
  'then-multiply-by': 'Then multiply by',
  'first-find-how-many': 'First find how many',
  'has:': 'has:',
  'then-add-both.': 'Then add both.',
  'first-add': 'First add',
})

function pair(oneId, oneText, manyId, manyText) {
  if (PHRASES[oneId] == null) P(oneId, oneText)
  else if (PHRASES[oneId] !== oneText) throw new Error('phrase text mismatch ' + oneId)
  if (PHRASES[manyId] == null) P(manyId, manyText)
  else if (PHRASES[manyId] !== manyText) throw new Error('phrase text mismatch ' + manyId)
  return { one: oneId, many: manyId }
}
function nounDots(one, many) {
  return pair(one + '.', one + '.', many + '.', many + '.')
}
function moreDots(one, many) {
  return pair('more-' + one + '.', 'more ' + one + '.', 'more-' + many + '.', 'more ' + many + '.')
}

const coin = nounDots('coin', 'coins')
const friend = nounDots('friend', 'friends')
const minute = nounDots('minute', 'minutes')
const hourLater = pair('hour-later.', 'hour later.', 'hours-later.', 'hours later.')
const hourAgo = pair('hour-ago.', 'hour ago.', 'hours-ago.', 'hours ago.')
const minuteLater = pair('minute-later.', 'minute later.', 'minutes-later.', 'minutes later.')
const step = nounDots('step', 'steps')
const stepLong = pair('step-long.', 'step long.', 'steps-long.', 'steps long.')
const centimetre = nounDots('centimetre', 'centimetres')
const metre = nounDots('metre', 'metres')
const metreAnd = pair('metre-and', 'metre and', 'metres-and', 'metres and')
const moreMinutePass = pair('more-minute-passes.', 'more minute passes.', 'more-minutes-pass.', 'more minutes pass.')
const bag = nounDots('bag', 'bags')
nounDots('sandwich', 'sandwiches')
nounDots('roll', 'rolls')
const redOnShelf = pair('red-cup-is-on-the-shelf.', 'red cup is on the shelf.', 'red-cups-are-on-the-shelf.', 'red cups are on the shelf.')
const blueOnShelf = pair('blue-cup-is-on-the-shelf.', 'blue cup is on the shelf.', 'blue-cups-are-on-the-shelf.', 'blue cups are on the shelf.')
const redCupThere = pair('more-red-cup-there.', 'more red cup there.', 'more-red-cups-there.', 'more red cups there.')
nounDots('child', 'children')
nounDots('seat', 'seats')

/* ── British number words, copied from mermaid-math.html ── */
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const SCALES = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion']
function threeToWords(n) {
  const out = []
  if (n >= 100) { out.push(ONES[Math.floor(n / 100)], 'hundred'); n %= 100; if (n) out.push('and') }
  if (n >= 20) { const t = TENS[Math.floor(n / 10)]; out.push(n % 10 ? t + ' ' + ONES[n % 10] : t) }
  else if (n > 0) out.push(ONES[n])
  return out.join(' ')
}
function digitGroups(digits) {
  const out = []
  for (let i = digits.length; i > 0; i -= 3) out.unshift(digits.slice(Math.max(0, i - 3), i))
  return out
}
export function numberToWords(s) {
  const clean = String(s).replace(/^0+(?=\d)/, '')
  if (clean === '' || /^0+$/.test(clean)) return 'zero'
  const groups = digitGroups(clean.split(''))
  const named = []
  groups.forEach((g, idx) => {
    const v = parseInt(g.join(''), 10)
    if (!v) return
    const scale = SCALES[groups.length - 1 - idx]
    named.push({ v, words: threeToWords(v) + (scale ? ' ' + scale : ''), last: idx === groups.length - 1 })
  })
  let out = ''
  named.forEach((p, i) => {
    out = i === 0 ? p.words : out + (p.last && p.v < 100 ? ' and ' : ' ') + p.words
  })
  return out
}

const UNIT = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']
const TENWORD = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']
const TWO_WORD = new Set()
for (const u of UNIT) TWO_WORD.add(u + ' hundred')
for (const t of TENWORD) for (const u of UNIT) TWO_WORD.add(t + ' ' + u)

/* Longest real cast-word clip: "two hundred" and "forty five" are one clip each. */
export function numberClipIds(n) {
  const words = numberToWords(n).split(' ')
  const ids = []
  for (let i = 0; i < words.length;) {
    if (i + 1 < words.length && TWO_WORD.has(words[i] + ' ' + words[i + 1])) {
      ids.push('cw-' + words[i] + '-' + words[i + 1])
      i += 2
      continue
    }
    ids.push('cw-' + words[i])
    i += 1
  }
  return ids
}

export function makeRng(seed) {
  const n = Number(seed)
  let a = Number.isFinite(n) ? (n >>> 0) : 1
  return function rng() {
    a |= 0
    a = (a + 0x6D2B79F5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function shuffle(list, rng) {
  const copy = list.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const tmp = copy[i]
    copy[i] = copy[j]
    copy[j] = tmp
  }
  return copy
}
export function expandDomain(spec) {
  if (Array.isArray(spec)) return spec.slice()
  if (spec && typeof spec.min === 'number' && typeof spec.max === 'number') {
    const step = spec.step || 1
    if (!(step > 0)) throw new Error('bad step')
    const out = []
    for (let n = spec.min; n <= spec.max; n += step) out.push(n)
    return out
  }
  throw new Error('bad domain')
}

const ANSWER_FN = {
  'a+b': (v) => v.a + v.b,
  'a-b': (v) => v.a - v.b,
  'a*b': (v) => v.a * v.b,
  'a/b': (v) => v.a / v.b,
  'a%b': (v) => v.a % v.b,
  'a*2': (v) => v.a * 2,
  'a*3': (v) => v.a * 3,
  'a*4': (v) => v.a * 4,
  'a*5': (v) => v.a * 5,
  'a*10': (v) => v.a * 10,
  '((h-1+a)%12)+1': (v) => ((v.h - 1 + v.a) % 12) + 1,
  '((h-1-a+12)%12)+1': (v) => ((v.h - 1 - v.a + 12) % 12) + 1,
  'a-b-c': (v) => v.a - v.b - v.c,
  'a+b-c': (v) => v.a + v.b - v.c,
  'a+c-b': (v) => v.a + v.c - v.b,
  'a+a+b': (v) => v.a + v.a + v.b,
  'pay-g*p': (v) => v.pay - v.g * v.p,
  'a*b-c': (v) => v.a * v.b - v.c,
  'a*100': (v) => v.a * 100,
  'a*100+b': (v) => v.a * 100 + v.b,
  '100-a': (v) => 100 - v.a,
  '(a-b)*100': (v) => (v.a - v.b) * 100,
  '10-a': (v) => 10 - v.a,
  '20-a': (v) => 20 - v.a,
  '50-a': (v) => 50 - v.a,
  '60-m': (v) => 60 - v.m,
  'm+a-60': (v) => v.m + v.a - 60,
  '30+a': (v) => 30 + v.a,
}

function T(spec) {
  const fn = ANSWER_FN[spec.solve]
  if (!fn) throw new Error('no answer function for ' + spec.solve + ' (' + spec.id + ')')
  return {
    id: spec.id,
    topic: spec.topic,
    tier: spec.tier,
    scene: spec.scene,
    vars: spec.vars,
    where: spec.where || null,
    parts: spec.parts,
    answer: fn,
    solve: spec.solve,
    hint: spec.hint,
    choiceStyle: spec.choiceStyle || (spec.tier <= 2 ? 'both' : 'near'),
    distractors: spec.distractors || null,
    clock: spec.clock || null,
    fixed: false,
  }
}

function renderPart(part, vars) {
  if (typeof part === 'string') {
    const text = PHRASES[part]
    if (text == null) throw new Error('missing phrase ' + part)
    return { text, say: ['sq-' + part] }
  }
  if (part && part.pick) {
    const id = vars[part.pick]
    const text = PHRASES[id]
    if (text == null) throw new Error('missing pick ' + id)
    return { text, say: ['sq-' + id] }
  }
  if (part && Object.prototype.hasOwnProperty.call(part, 'n')) {
    const n = typeof part.n === 'number' ? part.n : vars[part.n]
    if (!Number.isInteger(n)) throw new Error('bad number ' + part.n)
    let say = numberClipIds(n)
    let text = String(n)
    if (part.one || part.many) {
      const id = n === 1 ? part.one : part.many
      const noun = PHRASES[id]
      if (noun == null) throw new Error('missing noun ' + id)
      text = text + ' ' + noun
      say = say.concat(['sq-' + id])
    }
    if (part.tail) text += String(part.tail)
    return { text, say }
  }
  throw new Error('bad part')
}
function joinParts(parts, vars) {
  const texts = []
  const say = []
  for (const part of parts) {
    const bit = renderPart(part, vars)
    texts.push(bit.text)
    say.push(...bit.say)
  }
  return { text: texts.join(' '), say }
}

export function makeChoices(answer, tier, rng, extra = {}) {
  const meta = TIER_RANGE[tier]
  if (!meta || !meta.choices) return null
  const need = meta.choices
  const pool = []
  const push = (n) => {
    if (typeof n !== 'number' || !Number.isInteger(n)) return
    if (n < meta.min || n > meta.max || n < 0 || n === answer) return
    if (!pool.includes(n)) pool.push(n)
  }
  const style = extra.style || 'near'
  const distractors = extra.distractors || []
  if (style === 'ops' || style === 'both') for (const n of distractors) push(n)
  if (style === 'near' || style === 'both' || pool.length < need - 1) {
    for (const d of [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8, -8, 9, -9, 10, -10]) push(answer + d)
  }
  if (pool.length < need - 1) {
    for (let n = meta.min; n <= meta.max; n++) push(n)
  }
  if (pool.length < need - 1) return null
  return shuffle([answer, ...pool.slice(0, need - 1)], rng || makeRng(1))
}

export function render(q, rng) {
  const random = rng || makeRng(1)
  const vars = q.vars || {}
  const spoken = joinParts(q.parts, vars)
  const hinted = joinParts(q.hint || ['give-1-each.'], vars)
  const choices = makeChoices(q.answer, q.tier, random, {
    style: q.choiceStyle || 'near',
    distractors: q.distractors || [],
  })
  return {
    id: q.id,
    templateId: q.templateId || q.id,
    fixed: !!q.fixed,
    topic: q.topic,
    tier: q.tier,
    scene: q.scene,
    text: spoken.text,
    say: spoken.say,
    hintText: hinted.text,
    hintSay: hinted.say,
    answer: q.answer,
    choices,
    vars,
  }
}

export function renderInstance(entry, vars, rng) {
  const v = vars || {}
  const answer = typeof entry.answer === 'function' ? entry.answer(v) : entry.answer
  const distractors = typeof entry.distractors === 'function' ? entry.distractors(v) : (entry.distractors || [])
  return render({
    id: entry.id,
    templateId: entry.id,
    fixed: !!entry.fixed,
    topic: entry.topic,
    tier: entry.tier,
    scene: entry.scene,
    parts: entry.parts,
    hint: entry.hint,
    answer,
    choiceStyle: entry.choiceStyle || 'near',
    distractors,
    vars: v,
  }, rng || makeRng(1))
}

function cap(tier) { return TIER_RANGE[tier].max }
function style(tier) { return tier <= 2 ? 'both' : 'near' }

function hintAdd(a = 'a', b = 'b') {
  return ['start-at', { n: a }, 'and-count-on', { n: b }, 'more.']
}
function hintSub(a = 'a', b = 'b') {
  return ['start-at', { n: a }, 'and-count-back', { n: b, tail: '.' }]
}
function hintMul(groupSize = 'b') {
  return ['add', { n: groupSize }, 'again-for-each-group.']
}
function hintShare() {
  return ['give-1-each.']
}
function hintRemain() {
  return ['share-them-out.', 'left-over-fairly.']
}
function hintMore(low = 'b', high = 'a') {
  return ['count-up-from', { n: low }, 'to', { n: high, tail: '.' }]
}
function hintChange() {
  return ['take-the-price-away.']
}
function hintChangeTwo() {
  return ['first-find-the-cost.', 'then-take-that-away.']
}
function hintOn(from, by) {
  return ['count-on', { n: by }, 'from', { n: from, tail: '.' }]
}
function hintBack(from, by) {
  return ['count-back', { n: by }, 'from', { n: from, tail: '.' }]
}
function hintUntil(minute) {
  return ['count-up-from', { n: minute }, 'to', { n: 60, tail: '.' }]
}
function hintAcross(minute, add) {
  return ['add', { n: minute }, 'and', { n: add, tail: '.' }, 'then-take-away', { n: 60, tail: '.' }]
}
function hintTimesThen(taken = 'c') {
  return ['multiply', { n: 'a' }, 'by', { n: 'b', tail: '.' }, 'then-take', { n: taken }, 'away.']
}
function hintBoth(who, base, extra) {
  return ['first-find-how-many', who, 'has:', { n: base }, 'and', { n: extra }, 'more.', 'then-add-both.']
}
function hintAddThenSub(x, y, z) {
  return ['first-add', { n: x }, 'and', { n: y, tail: '.' }, 'then-take-away', { n: z, tail: '.' }]
}
function hintSubThenSub(total, x, y) {
  return ['take', { n: x }, 'away-from', { n: total, tail: '.' }, 'then-take', { n: y }, 'away.']
}
function hintBy100(n = 'a') {
  return ['multiply', { n }, 'by', { n: 100, tail: '.' }]
}
function hintFrom100(n = 'a') {
  return ['take', { n }, 'away-from', { n: 100, tail: '.' }]
}
function hintMetresAnd(cm = 'b') {
  return ['multiply', { n: 'a' }, 'by', { n: 100, tail: '.' }, 'then-add', { n: cm, tail: '.' }]
}
function hintDiffMetres() {
  return ['first-take', { n: 'b' }, 'from', { n: 'a', tail: '.' }, 'then-multiply-by', { n: 100, tail: '.' }]
}

function addGets(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  const more = moreDots(one, many)
  return T({
    id, topic: 'add', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a + v.b <= cap(tier),
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'gets', { n: 'b', one: more.one, many: more.many },
      'how-many-now?',
    ],
    solve: 'a+b', hint: hintAdd(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a + v.b + 1, Math.abs(v.a - v.b)],
  })
}
function addPicks(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  const more = moreDots(one, many)
  return T({
    id, topic: 'add', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a + v.b <= cap(tier),
    parts: [
      { pick: 'name' }, 'picks', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'picks', { n: 'b', one: more.one, many: more.many },
      'how-many-now?',
    ],
    solve: 'a+b', hint: hintAdd(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a + v.b + 1, Math.abs(v.a - v.b)],
  })
}
function addFinds(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  const more = moreDots(one, many)
  return T({
    id, topic: 'add', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a + v.b <= cap(tier),
    parts: [
      { pick: 'name' }, 'counts', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'finds', { n: 'b', one: more.one, many: more.many },
      'how-many-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a + v.b + 1, Math.abs(v.a - v.b)],
  })
}
function addTwo(id, tier, scene, names, names2, a, b, one, many, verb) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'add', tier, scene,
    vars: { name: names, name2: names2, a, b },
    where: (v) => v.a + v.b <= cap(tier),
    parts: [
      { pick: 'name' }, verb, { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name2' }, verb, { n: 'b', one: noun.one, many: noun.many },
      'how-many-do-they-make-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a + v.b + 1, Math.abs(v.a - v.b)],
  })
}
function addPlace(id, tier, scene, names, a, b, sit, one, many) {
  const more = moreDots(one, many)
  return T({
    id, topic: 'add', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a + v.b <= cap(tier) && v.a >= 1,
    parts: [
      { n: 'a', one: sit.one, many: sit.many },
      { pick: 'name' }, 'adds', { n: 'b', one: more.one, many: more.many },
      'how-many-are-there-now?',
    ],
    solve: 'a+b', hint: hintAdd(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a + v.b + 1, Math.abs(v.a - v.b)],
  })
}

function subEats(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'subtract', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a >= v.b,
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'eats', { n: 'b', one: noun.one, many: noun.many },
      'how-many-are-left?',
    ],
    solve: 'a-b', hint: hintSub(), choiceStyle: style(tier),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  })
}
function subGives(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'subtract', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a >= v.b,
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'gives', { n: 'b' }, 'away.',
      'how-many-are-left?',
    ],
    solve: 'a-b', hint: hintSub(), choiceStyle: style(tier),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  })
}
function subUses(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'subtract', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a >= v.b,
    parts: [
      { pick: 'name' }, 'counts', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'uses', { n: 'b' }, 'of-them.',
      'how-many-are-left?',
    ],
    solve: 'a-b', hint: hintSub(), choiceStyle: style(tier),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  })
}
function subFriends(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'subtract', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a >= v.b,
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      'the-friends-eat', { n: 'b', one: noun.one, many: noun.many },
      'how-many-are-left?',
    ],
    solve: 'a-b', hint: hintSub(), choiceStyle: style(tier),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  })
}
function subPacks(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'subtract', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a >= v.b,
    parts: [
      { pick: 'name' }, 'packs', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'gives', { n: 'b' }, 'away.',
      'how-many-are-left?',
    ],
    solve: 'a-b', hint: hintSub(), choiceStyle: style(tier),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  })
}

function mulLegs(id, tier, scene, a, factor, sit, each, unit, q, solve) {
  return T({
    id, topic: 'multiply', tier, scene,
    vars: { a },
    where: (v) => ANSWER_FN[solve](v) <= cap(tier) && ANSWER_FN[solve](v) >= 0,
    parts: [
      { n: 'a', one: sit.one, many: sit.many },
      each, { n: factor }, unit,
      q,
    ],
    solve, hint: hintMul(factor),
    choiceStyle: style(tier),
    distractors: (v) => [v.a + factor, v.a, factor, v.a * factor + v.a],
  })
}
function mulPacks(id, tier, scene, names, a, b, group, item, each, q) {
  return T({
    id, topic: 'multiply', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.a >= 1 && v.b >= 1 && v.a * v.b <= cap(tier),
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: group.one, many: group.many },
      each, { n: 'b', one: item.one, many: item.many },
      q,
    ],
    solve: 'a*b', hint: hintMul('b'), choiceStyle: style(tier),
    distractors: (v) => [v.a + v.b, v.a, v.b, v.a * v.b + v.a],
  })
}
function mulLeft(id, tier, scene, names, a, b, c, group, item) {
  return T({
    id, topic: 'multiply', tier, scene,
    vars: { name: names, a, b, c },
    where: (v) => v.a * v.b >= v.c && v.a * v.b - v.c <= cap(tier),
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: group.one, many: group.many },
      'each-pack-has', { n: 'b', one: item.one, many: item.many },
      { pick: 'name' }, 'eats', { n: 'c', one: item.one, many: item.many },
      'how-many-grapes-are-left?',
    ],
    solve: 'a*b-c', hint: hintTimesThen('c'), choiceStyle: style(tier),
    distractors: (v) => [v.a * v.b, v.a + v.b, v.c],
  })
}

function shareHas(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'share', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.b > 0 && v.a % v.b === 0,
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'shares-them-fairly-between', { n: 'b', one: friend.one, many: friend.many },
      'how-many-does-each-friend-get?',
    ],
    solve: 'a/b', hint: hintShare(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a - v.b, v.a + v.b],
  })
}
function shareHolds(id, tier, scene, names, a, b, hold, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'share', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.b > 0 && v.a % v.b === 0,
    parts: [
      hold, { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'shares-them-fairly-between', { n: 'b', one: friend.one, many: friend.many },
      'how-many-does-each-friend-get?',
    ],
    solve: 'a/b', hint: hintShare(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a - v.b],
  })
}
function shareLeft(id, tier, scene, names, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'share', tier, scene,
    vars: { name: names, a, b },
    where: (v) => v.b > 1 && v.a % v.b !== 0,
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name' }, 'shares-them-fairly-between', { n: 'b', one: friend.one, many: friend.many },
      'how-many-are-left-over?',
    ],
    solve: 'a%b', hint: hintRemain(), choiceStyle: style(tier),
    distractors: (v) => [v.b, v.a, Math.floor(v.a / v.b)],
  })
}

function moneySum(id, tier, scene, a, b, costA, costB) {
  return T({
    id, topic: 'money', tier, scene,
    vars: { a, b },
    where: (v) => v.a + v.b <= cap(tier),
    parts: [
      costA, { n: 'a', one: coin.one, many: coin.many },
      costB, { n: 'b', one: coin.one, many: coin.many },
      'how-many-coins-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, Math.abs(v.a - v.b)],
  })
}
function moneyChange(id, tier, scene, names, a, cost, payWord, solve, payValue) {
  return T({
    id, topic: 'money', tier, scene,
    vars: { name: names, a },
    where: (v) => payValue >= v.a && payValue - v.a <= cap(tier),
    parts: [
      cost, { n: 'a', one: coin.one, many: coin.many },
      { pick: 'name' }, 'pays-with', { n: payValue, one: coin.one, many: coin.many },
      'how-many-coins-are-left?',
    ],
    solve, hint: hintChange(), choiceStyle: style(tier),
    distractors: (v) => [v.a, payValue, payValue + v.a],
  })
}
function moneyTwo(id, tier, scene, names, p, g, pay, cost, item) {
  return T({
    id, topic: 'money', tier, scene,
    vars: { name: names, p, g, pay },
    where: (v) => v.g * v.p <= v.pay && v.pay - v.g * v.p <= cap(tier),
    parts: [
      cost, { n: 'p', one: coin.one, many: coin.many },
      { pick: 'name' }, 'buys', { n: 'g', one: item.one, many: item.many },
      { pick: 'name' }, 'pays-with', { n: 'pay', one: coin.one, many: coin.many },
      'how-many-coins-are-left?',
    ],
    solve: 'pay-g*p', hint: hintChangeTwo(), choiceStyle: style(tier),
    distractors: (v) => [v.pay, v.g * v.p, v.p],
  })
}

function timeLater(id, tier, scene, h, a, lead, q) {
  return T({
    id, topic: 'time', tier, scene,
    vars: { h, a },
    where: (v) => {
      const ans = ((v.h - 1 + v.a) % 12) + 1
      return v.h >= 1 && v.h <= 12 && v.a >= 1 && v.h <= cap(tier) && v.a <= cap(tier) && ans >= 1 && ans <= cap(tier) && (tier > 1 || v.h + v.a <= 10)
    },
    parts: [
      'it-is', { n: 'h' }, 'o-clock.',
      lead, { n: 'a', one: hourLater.one, many: hourLater.many },
      q,
    ],
    solve: '((h-1+a)%12)+1', hint: hintOn('h', 'a'), choiceStyle: style(tier),
    distractors: (v) => [v.h, v.a, v.h + v.a],
    clock: { op: 'later', hour: 'h', by: 'a' },
  })
}
function timeEarlier(id, tier, scene, h, a, lead, q) {
  return T({
    id, topic: 'time', tier, scene,
    vars: { h, a },
    where: (v) => {
      const ans = ((v.h - 1 - v.a + 12) % 12) + 1
      return v.h >= 1 && v.h <= 12 && v.a >= 1 && v.h <= cap(tier) && v.a <= cap(tier) && ans >= 1 && ans <= cap(tier)
    },
    parts: [
      'it-is', { n: 'h' }, 'o-clock.',
      lead, { n: 'a', one: hourAgo.one, many: hourAgo.many },
      q,
    ],
    solve: '((h-1-a+12)%12)+1', hint: hintBack('h', 'a'), choiceStyle: style(tier),
    distractors: (v) => [v.h, v.a, v.h + v.a],
    clock: { op: 'earlier', hour: 'h', by: 'a' },
  })
}

moreDots('metre', 'metres')

function timeClock(spec) {
  return T({
    id: spec.id, topic: 'time', tier: spec.tier, scene: spec.scene,
    vars: spec.vars, where: spec.where, parts: spec.parts, solve: spec.solve,
    hint: spec.hint, choiceStyle: style(spec.tier), clock: spec.clock,
    distractors: spec.distractors || ((v) => [v.a, v.b, v.m, v.h].filter((n) => Number.isInteger(n))),
  })
}
function measureStory(spec) {
  return T({
    id: spec.id, topic: spec.topic || 'measure', tier: spec.tier, scene: spec.scene,
    vars: spec.vars, where: spec.where || (() => true), parts: spec.parts,
    solve: spec.solve, hint: spec.hint, choiceStyle: style(spec.tier),
    distractors: spec.distractors || ((v) => [v.a, v.b, (v.a || 0) + (v.b || 0)]),
  })
}
function compareHas(id, tier, scene, names, names2, a, b, one, many) {
  const noun = nounDots(one, many)
  return T({
    id, topic: 'compare', tier, scene,
    vars: { name: names, name2: names2, a, b },
    where: (v) => v.a > v.b && v.a - v.b <= cap(tier),
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: noun.one, many: noun.many },
      { pick: 'name2' }, 'has', { n: 'b', one: noun.one, many: noun.many },
      'how-many-more-does', { pick: 'name' }, 'have?',
    ],
    solve: 'a-b', hint: hintMore(), choiceStyle: style(tier),
    distractors: (v) => [v.a, v.b, v.a + v.b],
  })
}

export const TEMPLATES = [
  /* ── add ── */
  addGets('add-stickers-t1', 1, 'shop', N1, [1, 2, 3, 4], [1, 2, 3], 'sticker', 'stickers'),
  addPlace('add-sandwiches-t1', 1, 'picnic', N2, [2, 3, 4], [1, 2, 3],
    pair('sandwich-is-on-the-rug.', 'sandwich is on the rug.', 'sandwiches-are-on-the-rug.', 'sandwiches are on the rug.'),
    'sandwich', 'sandwiches'),
  addPicks('add-flowers-t1', 1, 'garden', N3, [1, 2, 3, 5], [1, 2, 4], 'flower', 'flowers'),

  addTwo('add-buns-t2', 2, 'bakery', N1, N2, [6, 8, 9], [5, 7, 9], 'bun', 'buns', 'bakes'),
  addPlace('add-eggs-t2', 2, 'farm', N4, [4, 7, 10], [4, 6, 8],
    pair('egg-is-in-the-basket.', 'egg is in the basket.', 'eggs-are-in-the-basket.', 'eggs are in the basket.'),
    'egg', 'eggs'),
  addGets('add-balls-t2', 2, 'playground', N3, [5, 9, 12], [3, 6, 8], 'ball', 'balls'),

  addFinds('add-cups-t3', 3, 'kitchen', N2, [12, 18, 24], [9, 15, 21], 'cup', 'cups'),
  addTwo('add-books-t3', 3, 'shop', N1, N4, [16, 22, 27], [8, 14, 19], 'book', 'books', 'packs'),
  addPlace('add-bags-t3', 3, 'bus-stop', N3, [15, 20, 25], [10, 15, 20],
    pair('bag-is-by-the-bench.', 'bag is by the bench.', 'bags-are-by-the-bench.', 'bags are by the bench.'),
    'bag', 'bags'),

  addGets('add-carrots-t4', 4, 'farm', N4, [28, 39, 47, 58], [6, 7, 15, 26], 'carrot', 'carrots'),
  addPlace('add-rolls-t4', 4, 'bakery', N1, [25, 36, 49], [8, 17, 28],
    pair('roll-is-on-the-tray.', 'roll is on the tray.', 'rolls-are-on-the-tray.', 'rolls are on the tray.'),
    'roll', 'rolls'),
  addTwo('add-blocks-t4', 4, 'playground', N2, N3, [34, 45, 67], [9, 18, 29], 'block', 'blocks', 'makes'),

  addGets('add-balloons-t5', 5, 'shop', N1, [120, 240, 360], [150, 280, 410], 'balloon', 'balloons'),
  addFinds('add-jars-t5', 5, 'farm', N4, [180, 275, 430], [125, 260, 390], 'jar', 'jars'),
  addTwo('add-plates-t5', 5, 'kitchen', N2, N3, [205, 318, 450], [175, 240, 333], 'plate', 'plates', 'packs'),

  /* ── subtract ── */
  subEats('sub-muffins-t1', 1, 'kitchen', N1, [5, 6, 8, 10], [1, 2, 3], 'muffin', 'muffins'),
  subGives('sub-pears-t1', 1, 'picnic', N2, [4, 7, 9], [1, 2, 4], 'pear', 'pears'),
  T({
    id: 'sub-toys-t1', topic: 'subtract', tier: 1, scene: 'playground',
    vars: { name: N3, a: [6, 8, 10], b: [2, 3, 5] },
    where: (v) => v.a >= v.b,
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: nounDots('toy', 'toys').one, many: nounDots('toy', 'toys').many },
      { pick: 'name' }, 'puts', { n: 'b' }, 'of-them-away.',
      'how-many-are-still-out?',
    ],
    solve: 'a-b', hint: hintSub(), choiceStyle: style(1),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  }),

  subEats('sub-apples-t2', 2, 'farm', N4, [12, 15, 18, 20], [3, 5, 8], 'apple', 'apples'),
  subFriends('sub-cakes-t2', 2, 'bakery', N1, [11, 14, 17], [2, 6, 9], 'cupcake', 'cupcakes'),
  subGives('sub-crayons-t2', 2, 'shop', N2, [13, 16, 19], [4, 7, 10], 'crayon', 'crayons'),

  subUses('sub-spoons-t3', 3, 'kitchen', N3, [30, 36, 42, 50], [8, 12, 17], 'spoon', 'spoons'),
  subEats('sub-oranges-t3', 3, 'picnic', N4, [28, 35, 44], [9, 15, 21], 'orange', 'oranges'),
  subPacks('sub-tulips-t3', 3, 'garden', N1, [26, 33, 41], [7, 14, 18], 'tulip', 'tulips'),

  subGives('sub-seeds-t4', 4, 'garden', N2, [40, 50, 70, 90], [6, 15, 28], 'seed', 'seeds'),
  subUses('sub-caps-t4', 4, 'shop', N3, [31, 52, 74], [5, 8, 16], 'cap', 'caps'),
  subPacks('sub-tickets-t4', 4, 'bus-stop', N4, [33, 46, 81], [7, 9, 18], 'ticket', 'tickets'),

  subGives('sub-boxes-t5', 5, 'shop', N1, [400, 600, 800], [125, 250, 375], 'sticker', 'stickers'),
  subUses('sub-tiles-t5', 5, 'garden', N2, [350, 520, 910], [80, 160, 275], 'tile', 'tiles'),
  subPacks('sub-sheets-t5', 5, 'kitchen', N4, [280, 445, 760], [90, 135, 210], 'sheet', 'sheets'),

  /* ── multiply ── */
  mulLegs('mul-ducks-t1', 1, 'farm', [2, 3], 2,
    pair('duck-stands-by-the-pond.', 'duck stands by the pond.', 'ducks-stand-by-the-pond.', 'ducks stand by the pond.'),
    'each-duck-has', 'legs.', 'how-many-legs-altogether?', 'a*2'),
  mulLegs('mul-bikes-t1', 1, 'playground', [2, 3], 2,
    pair('bike-is-at-the-gate.', 'bike is at the gate.', 'bikes-are-at-the-gate.', 'bikes are at the gate.'),
    'each-bike-has', 'wheels.', 'how-many-wheels-altogether?', 'a*2'),
  mulLegs('mul-birds-t1', 1, 'garden', [2, 3], 2,
    pair('bird-sits-on-the-fence.', 'bird sits on the fence.', 'birds-sit-on-the-fence.', 'birds sit on the fence.'),
    'each-bird-has', 'wings.', 'how-many-wings-altogether?', 'a*2'),

  mulPacks('mul-apples-t2', 2, 'farm', N1, [2, 4], [5, 10],
    nounDots('bag', 'bags'), nounDots('apple', 'apples'),
    'each-bag-has', 'how-many-altogether?'),
  mulPacks('mul-crayons-t2', 2, 'shop', N2, [2, 3, 4], [2, 5],
    nounDots('box', 'boxes'), nounDots('crayon', 'crayons'),
    'each-box-has', 'how-many-altogether?'),
  mulPacks('mul-biscuits-t2', 2, 'kitchen', N3, [2, 3, 4], [5],
    nounDots('jar', 'jars'), nounDots('biscuit', 'biscuits'),
    'each-jar-has', 'how-many-biscuits-altogether?'),

  mulLegs('mul-cars-t3', 3, 'bus-stop', [2, 3, 4, 5], 4,
    pair('car-is-in-the-line.', 'car is in the line.', 'cars-are-in-the-line.', 'cars are in the line.'),
    'each-car-has', 'wheels.', 'how-many-wheels-altogether?', 'a*4'),
  mulPacks('mul-tarts-t3', 3, 'bakery', N4, [2, 3, 4, 5], [3],
    nounDots('tray', 'trays'), nounDots('tart', 'tarts'),
    'each-tray-has', 'how-many-tarts-altogether?'),
  mulPacks('mul-peaches-t3', 3, 'garden', N1, [2, 3, 4], [5, 10],
    nounDots('basket', 'baskets'), nounDots('peach', 'peaches'),
    'each-basket-has', 'how-many-peaches-altogether?'),

  T({
    id: 'mul-teams-t4', topic: 'multiply', tier: 4, scene: 'playground',
    vars: { a: [3, 6, 7, 9], b: [4, 6, 8, 10] },
    where: (v) => v.a >= 1 && v.b >= 1 && v.a * v.b <= cap(4),
    parts: [
      { n: 'a', one: 'team-plays.', many: 'teams-play.' },
      'each-team-has', { n: 'b', one: 'child.', many: 'children.' },
      'how-many-children-altogether?',
    ],
    solve: 'a*b', hint: hintMul('b'), choiceStyle: style(4),
    distractors: (v) => [v.a + v.b, v.a, v.b, v.a * v.b + v.a],
  }),
  mulPacks('mul-cards-t4', 4, 'shop', N4, [4, 6, 8, 10], [5, 7, 9, 10],
    nounDots('row', 'rows'), nounDots('card', 'cards'),
    'each-row-has', 'how-many-cards-altogether?'),
  mulPacks('mul-trays-t4', 4, 'bakery', N3, [6, 7, 8, 9], [5, 6, 7, 8],
    nounDots('tray', 'trays'), nounDots('muffin', 'muffins'),
    'each-tray-has', 'how-many-altogether?'),

  mulPacks('mul-cakes-t5', 5, 'bakery', N1, [6, 8, 10, 12], [6, 9, 12],
    nounDots('box', 'boxes'), nounDots('cake', 'cakes'),
    'each-box-has', 'how-many-cakes-altogether?'),
  mulPacks('mul-eggs-t5', 5, 'farm', N2, [8, 10, 12], [8, 10, 12],
    nounDots('crate', 'crates'), nounDots('egg', 'eggs'),
    'each-crate-has', 'how-many-eggs-altogether?'),
  mulLeft('mul-grapes-t5', 5, 'picnic', N3, [4, 6, 8, 12], [5, 8, 11], [2, 3, 4],
    nounDots('pack', 'packs'), nounDots('grape', 'grapes')),

  /* ── share ── */
  shareHas('share-oranges-t1', 1, 'picnic', N1, [4, 6, 8, 10], [2], 'orange', 'oranges'),
  shareHas('share-stickers-t1', 1, 'shop', N2, [4, 6, 8, 10], [2], 'sticker', 'stickers'),
  shareHas('share-carrots-t1', 1, 'garden', N3, [4, 6, 8, 10], [2], 'carrot', 'carrots'),
  shareHas('share-apples-t2', 2, 'farm', N4, [8, 10, 12, 15, 16, 18, 20], [2, 4, 5], 'apple', 'apples'),
  shareHas('share-muffins-t2', 2, 'bakery', N1, [10, 12, 16, 20], [2, 4, 5], 'muffin', 'muffins'),
  shareHas('share-blocks-t2', 2, 'playground', N2, [6, 9, 12, 15, 18], [2, 3, 5], 'block', 'blocks'),
  shareHas('share-cards-t3', 3, 'shop', N1, [20, 24, 30, 36, 40], [4, 5, 6], 'card', 'cards'),
  shareHolds('share-eggs-t3', 3, 'farm', N2, [18, 24, 32, 40], [2, 4, 8], 'the-basket-holds', 'egg', 'eggs'),
  shareHas('share-cups-t3', 3, 'kitchen', N3, [21, 28, 35], [3, 7], 'cup', 'cups'),
  shareHas('share-pencils-t4', 4, 'shop', N4, [40, 60, 80, 100], [4, 5, 10], 'pencil', 'pencils'),
  shareHolds('share-buns-t4', 4, 'bakery', N1, [36, 48, 72, 96], [3, 6, 8], 'the-tray-holds', 'bun', 'buns'),
  shareHas('share-seeds-t4', 4, 'garden', N2, [50, 80, 100], [2, 5, 10], 'seed', 'seeds'),
  shareLeft('share-berries-t5', 5, 'picnic', N3, [22, 25, 31, 40, 53], [3, 4, 6], 'strawberry', 'strawberries'),
  shareLeft('share-marbles-t5', 5, 'playground', N4, [17, 29, 44, 70], [3, 5, 8], 'marble', 'marbles'),
  shareLeft('share-cookies-t5', 5, 'kitchen', N1, [19, 26, 37, 50], [4, 6, 7], 'cookie', 'cookies'),

  /* ── money ── */
  moneySum('money-pencil-sticker-t1', 1, 'shop', [2, 3, 4], [2, 3, 4], 'a-pencil-costs', 'a-sticker-costs'),
  moneySum('money-bun-muffin-t1', 1, 'bakery', [1, 2, 3], [1, 2, 4], 'a-bun-costs', 'a-muffin-costs'),
  moneySum('money-balloon-ball-t1', 1, 'shop', [2, 3, 4], [2, 3, 5], 'a-balloon-costs', 'a-ball-costs'),
  moneyChange('money-book-10-t2', 2, 'shop', N1, [3, 4, 6, 8], 'a-book-costs', null, '10-a', 10),
  moneyChange('money-cake-20-t2', 2, 'bakery', N2, [5, 8, 12, 15], 'a-cake-costs', null, '20-a', 20),
  moneySum('money-orange-crayon-t2', 2, 'shop', [4, 6, 9], [5, 7, 10], 'an-orange-costs', 'a-crayon-costs'),
  moneyChange('money-toy-20-t3', 3, 'shop', N3, [6, 9, 14], 'a-toy-costs', null, '20-a', 20),
  moneyChange('money-cake-50-t3', 3, 'bakery', N4, [15, 22, 35], 'a-cake-costs', null, '50-a', 50),
  moneySum('money-bun-muffin-t3', 3, 'bakery', [12, 18, 24], [10, 16, 21], 'a-bun-costs', 'a-muffin-costs'),
  moneyChange('money-toy-50-t4', 4, 'shop', N1, [18, 27, 36], 'a-toy-costs', null, '50-a', 50),
  moneyChange('money-cake-100-t4', 4, 'bakery', N2, [25, 40, 65], 'a-cake-costs', null, '100-a', 100),
  moneySum('money-toy-ball-t4', 4, 'shop', [28, 35, 42], [19, 26, 33], 'a-toy-costs', 'a-ball-costs'),
  moneyTwo('money-buns-t5', 5, 'bakery', N3, [3, 4, 6, 8], [2, 3, 4, 5], [20, 50], 'a-bun-costs', nounDots('bun', 'buns')),
  moneyTwo('money-books-t5', 5, 'shop', N4, [5, 8, 10, 12], [3, 4, 6], [50, 100], 'a-book-costs', nounDots('book', 'books')),
  moneyTwo('money-jars-t5', 5, 'shop', N1, [7, 9, 11], [4, 6, 8], [100], 'a-jar-costs', nounDots('jar', 'jars')),

  /* ── time ── */
  timeLater('time-bus-later-t1', 1, 'bus-stop', [1, 2, 3, 5], [1, 2], 'the-bus-comes', 'what-o-clock-is-it-then?'),
  timeLater('time-game-later-t1', 1, 'playground', [2, 4, 6], [1, 2, 3], 'the-game-ends', 'what-o-clock-does-it-end?'),
  timeLater('time-show-later-t1', 1, 'playground', [1, 3, 4, 7], [1, 2, 3], 'the-show-starts', 'what-o-clock-is-it-then?'),
  timeLater('time-bus-later-t2', 2, 'bus-stop', [8, 9, 10, 11, 12], [1, 2, 3, 4], 'the-bus-comes', 'what-o-clock-is-it-then?'),
  timeEarlier('time-cake-earlier-t2', 2, 'kitchen', [1, 2, 6, 9, 12], [1, 3, 5], 'the-cake-was-ready', 'what-o-clock-was-that?'),
  timeEarlier('time-show-earlier-t2', 2, 'playground', [3, 5, 7, 11], [2, 4, 6], 'the-show-started', 'what-time-did-it-start?'),
  timeClock({
    id: 'time-pie-t3', tier: 3, scene: 'kitchen',
    vars: { a: [20, 30, 40, 50], b: [5, 10, 15] },
    where: (v) => v.a > v.b,
    parts: [
      'the-pie-needs', { n: 'a', one: minute.one, many: minute.many },
      'it-has-been-baking-for', { n: 'b', one: minute.one, many: minute.many },
      'how-many-minutes-are-left?',
    ],
    solve: 'a-b', hint: hintSub(),
    clock: { op: 'minutes-left', total: 'a', done: 'b' },
  }),
  timeClock({
    id: 'time-half-t3', tier: 3, scene: 'bakery',
    vars: { a: [5, 10, 15, 20] },
    where: (v) => 30 + v.a <= cap(3),
    parts: [
      'half-an-hour-passes.',
      'then', { n: 'a', one: moreMinutePass.one, many: moreMinutePass.many },
      'how-many-minutes-is-that?',
    ],
    solve: '30+a', hint: hintAdd(30, 'a'),
    clock: { op: 'half-plus', add: 'a' },
  }),
  timeClock({
    id: 'time-walk-t3', tier: 3, scene: 'garden',
    vars: { a: [10, 15, 20], b: [10, 15, 25] },
    where: (v) => v.a + v.b <= cap(3),
    parts: [
      'the-walk-there-is', { n: 'a', one: minute.one, many: minute.many },
      'the-walk-back-is', { n: 'b', one: minute.one, many: minute.many },
      'how-many-minutes-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(),
    clock: { op: 'minutes-sum', left: 'a', right: 'b' },
  }),
  timeClock({
    id: 'time-bus-until-t4', tier: 4, scene: 'bus-stop',
    vars: { h: [1, 2, 4, 5], m: [5, 15, 25, 35, 45, 55], next: [2, 3, 5, 6] },
    where: (v) => v.m % 5 === 0 && v.next === (v.h % 12) + 1,
    parts: [
      'it-is', { n: 'm' }, 'minutes-past', { n: 'h' }, 'now.',
      'how-many-minutes-until', { n: 'next' }, 'o-clock?',
    ],
    solve: '60-m', hint: hintUntil('m'),
    clock: { op: 'until-next', minute: 'm' },
  }),
  timeClock({
    id: 'time-show-until-t4', tier: 4, scene: 'playground',
    vars: { h: [7, 9, 11, 12], m: [10, 20, 30, 40, 50], next: [8, 10, 12, 1] },
    where: (v) => v.m % 5 === 0 && v.next === (v.h % 12) + 1,
    parts: [
      'it-is', { n: 'm' }, 'minutes-past', { n: 'h' }, 'now.',
      'how-many-minutes-until', { n: 'next' }, 'o-clock?',
    ],
    solve: '60-m', hint: hintUntil('m'),
    clock: { op: 'until-next', minute: 'm' },
  }),
  timeClock({
    id: 'time-walk-t4', tier: 4, scene: 'garden',
    vars: { a: [25, 30, 35], b: [10, 15, 20] },
    where: (v) => v.a + v.b <= cap(4),
    parts: [
      'the-walk-there-is', { n: 'a', one: minute.one, many: minute.many },
      'the-walk-back-is', { n: 'b', one: minute.one, many: minute.many },
      'how-many-minutes-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(),
    clock: { op: 'minutes-sum', left: 'a', right: 'b' },
  }),
  timeClock({
    id: 'time-bus-across-t5', tier: 5, scene: 'bus-stop',
    vars: { h: [1, 5, 8, 11], m: [40, 45, 50, 55], a: [15, 20, 25, 30] },
    where: (v) => v.m % 5 === 0 && v.a % 5 === 0 && v.m + v.a > 60 && v.m + v.a < 120,
    parts: [
      'it-is', { n: 'm' }, 'minutes-past', { n: 'h' }, 'now.',
      'the-bus-comes', { n: 'a', one: minuteLater.one, many: minuteLater.many },
      'how-many-minutes-past-the-next-hour?',
    ],
    solve: 'm+a-60', hint: hintAcross('m', 'a'),
    clock: { op: 'across', minute: 'm', add: 'a' },
  }),
  timeClock({
    id: 'time-pie-across-t5', tier: 5, scene: 'kitchen',
    vars: { h: [2, 4, 6, 9], m: [35, 50, 55], a: [30, 40] },
    where: (v) => v.m % 5 === 0 && v.a % 5 === 0 && v.m + v.a > 60 && v.m + v.a < 120,
    parts: [
      'it-is', { n: 'm' }, 'minutes-past', { n: 'h' }, 'now.',
      'then', { n: 'a', one: moreMinutePass.one, many: moreMinutePass.many },
      'how-many-minutes-past-the-next-hour?',
    ],
    solve: 'm+a-60', hint: hintAcross('m', 'a'),
    clock: { op: 'across', minute: 'm', add: 'a' },
  }),
  timeClock({
    id: 'time-game-across-t5', tier: 5, scene: 'playground',
    vars: { h: [2, 6, 10], m: [40, 45, 50, 55], a: [20, 25, 35] },
    where: (v) => v.m % 5 === 0 && v.a % 5 === 0 && v.m + v.a > 60 && v.m + v.a < 120,
    parts: [
      'it-is', { n: 'm' }, 'minutes-past', { n: 'h' }, 'now.',
      'the-game-ends', { n: 'a', one: minuteLater.one, many: minuteLater.many },
      'how-many-minutes-past-the-next-hour?',
    ],
    solve: 'm+a-60', hint: hintAcross('m', 'a'),
    clock: { op: 'across', minute: 'm', add: 'a' },
  }),

  /* ── measure ── */
  measureStory({
    id: 'measure-steps-t1', tier: 1, scene: 'garden',
    vars: { name: N1, a: [5, 7, 9, 10], b: [1, 2, 3] },
    where: (v) => v.a >= v.b,
    parts: [
      'the-path-is', { n: 'a', one: stepLong.one, many: stepLong.many },
      { pick: 'name' }, 'walks', { n: 'b', one: step.one, many: step.many },
      'how-many-steps-are-left?',
    ],
    solve: 'a-b', hint: hintSub(),
  }),
  measureStory({
    id: 'measure-blocks-t1', tier: 1, scene: 'playground',
    vars: { name: N3, a: [3, 4, 6], b: [1, 2, 4] },
    where: (v) => v.a + v.b <= cap(1),
    parts: [
      'the-tower-is', { n: 'a' }, 'blocks-tall.',
      { pick: 'name' }, 'adds', { n: 'b', one: moreDots('block', 'blocks').one, many: moreDots('block', 'blocks').many },
      'how-many-blocks-tall-now?',
    ],
    solve: 'a+b', hint: hintAdd(),
  }),
  measureStory({
    id: 'measure-ribbon-t1', tier: 1, scene: 'shop',
    vars: { name: N3, a: [4, 6, 8], b: [1, 2, 3] },
    where: (v) => v.a >= v.b,
    parts: [
      'the-ribbon-is', { n: 'a', one: centimetre.one, many: centimetre.many },
      { pick: 'name' }, 'uses', { n: 'b', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-are-left?',
    ],
    solve: 'a-b', hint: hintSub(),
  }),
  measureStory({
    id: 'measure-ribbons-t2', tier: 2, scene: 'shop',
    vars: { a: [6, 9, 12], b: [4, 7, 8] },
    where: (v) => v.a + v.b <= cap(2),
    parts: [
      'the-string-is', { n: 'a', one: centimetre.one, many: centimetre.many },
      'another-string-is', { n: 'b', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(),
  }),
  measureStory({
    id: 'measure-string-t2', tier: 2, scene: 'kitchen',
    vars: { name: N4, a: [12, 15, 18, 20], b: [3, 5, 8] },
    where: (v) => v.a >= v.b,
    parts: [
      'the-string-is', { n: 'a', one: centimetre.one, many: centimetre.many },
      { pick: 'name' }, 'uses', { n: 'b', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-are-left?',
    ],
    solve: 'a-b', hint: hintSub(),
  }),
  measureStory({
    id: 'measure-path-t2', tier: 2, scene: 'garden',
    vars: { name: N1, a: [8, 11, 14], b: [2, 4, 6] },
    where: (v) => v.a + v.b <= cap(2),
    parts: [
      { pick: 'name' }, 'walks', { n: 'a', one: step.one, many: step.many },
      'then', { pick: 'name' }, 'walks', { n: 'b', one: moreDots('step', 'steps').one, many: moreDots('step', 'steps').many },
      'how-many-steps-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(),
  }),
  measureStory({
    id: 'measure-sunflower-t3', tier: 3, scene: 'garden',
    vars: { a: [30, 38, 46], b: [12, 18, 22] },
    where: (v) => v.a > v.b,
    parts: [
      'the-sunflower-is', { n: 'a' }, 'centimetres-tall.',
      'the-daisy-is', { n: 'b' }, 'centimetres-tall.',
      'how-many-centimetres-taller-is-the-sunflower?',
    ],
    solve: 'a-b', hint: hintMore(),
  }),
  measureStory({
    id: 'measure-join-t3', tier: 3, scene: 'kitchen',
    vars: { a: [22, 28, 35], b: [8, 11, 16] },
    where: (v) => v.a + v.b <= cap(3),
    parts: [
      'a-red-ribbon-is', { n: 'a', one: centimetre.one, many: centimetre.many },
      'a-blue-ribbon-is', { n: 'b', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(),
  }),
  measureStory({
    id: 'measure-towers-t3', tier: 3, scene: 'playground',
    vars: { a: [20, 27, 33, 40], b: [5, 9, 14] },
    where: (v) => v.a > v.b,
    parts: [
      'the-tall-tower-is', { n: 'a' }, 'centimetres-tall.',
      'the-short-tower-is', { n: 'b' }, 'centimetres-tall.',
      'how-many-centimetres-taller-is-the-tall-tower?',
    ],
    solve: 'a-b', hint: hintMore(),
  }),
  measureStory({
    id: 'measure-cloth-t4', tier: 4, scene: 'shop',
    vars: { a: [15, 30, 45, 60, 80] },
    where: (v) => v.a <= 100,
    parts: [
      'a-metre-is', { n: 100, one: centimetre.one, many: centimetre.many },
      'the-cloth-is', { n: 'a', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-shorter-is-the-cloth?',
    ],
    solve: '100-a', hint: hintFrom100('a'),
  }),
  measureStory({
    id: 'measure-ribbons-t4', tier: 4, scene: 'shop',
    vars: { a: [28, 36, 47], b: [15, 24, 33] },
    where: (v) => v.a + v.b <= cap(4),
    parts: [
      'a-red-scarf-is', { n: 'a' }, 'centimetres-long.',
      'a-blue-scarf-is', { n: 'b' }, 'centimetres-long.',
      'put-them-end-to-end.',
      'how-many-centimetres-altogether?',
    ],
    solve: 'a+b', hint: hintAdd(),
  }),
  measureStory({
    id: 'measure-slide-t4', tier: 4, scene: 'playground',
    vars: { a: [70, 85, 96], b: [28, 40, 55] },
    where: (v) => v.a > v.b,
    parts: [
      'the-slide-is', { n: 'a' }, 'centimetres-tall.',
      'the-swing-is', { n: 'b' }, 'centimetres-tall.',
      'how-many-centimetres-taller-is-the-slide?',
    ],
    solve: 'a-b', hint: hintMore(),
  }),
  measureStory({
    id: 'measure-path-t5', tier: 5, scene: 'garden',
    vars: { a: [2, 3, 4, 5, 6, 9, 10] },
    parts: [
      'the-path-is', { n: 'a', one: metre.one, many: metre.many },
      'how-many-centimetres-is-that?',
    ],
    solve: 'a*100', hint: hintBy100(),
  }),
  measureStory({
    id: 'measure-path-and-t5', tier: 5, scene: 'garden',
    vars: { a: [1, 2, 3, 4, 5], b: [10, 25, 40] },
    parts: [
      'the-path-is', { n: 'a', one: metreAnd.one, many: metreAnd.many },
      { n: 'b', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-is-that?',
    ],
    solve: 'a*100+b', hint: hintMetresAnd(),
  }),
  measureStory({
    id: 'measure-paths-t5', tier: 5, scene: 'garden',
    vars: { a: [3, 5, 7], b: [2, 4, 6] },
    where: (v) => v.a > v.b,
    parts: [
      'the-long-path-is', { n: 'a', one: metre.one, many: metre.many },
      'the-short-path-is', { n: 'b', one: metre.one, many: metre.many },
      'how-many-centimetres-longer-is-the-long-path?',
    ],
    solve: '(a-b)*100', hint: hintDiffMetres(),
  }),

  /* ── compare ── */
  compareHas('compare-apples-t1', 1, 'picnic', N1, N2, [5, 7, 9, 10], [1, 2, 4], 'apple', 'apples'),
  compareHas('compare-cars-t1', 1, 'bus-stop', N3, N4, [4, 6, 8], [1, 3, 5], 'car', 'cars'),
  compareHas('compare-flowers-t1', 1, 'garden', N2, N3, [6, 8, 10], [2, 3, 5], 'flower', 'flowers'),
  compareHas('compare-eggs-t2', 2, 'farm', N4, N1, [12, 15, 18, 20], [4, 7, 9], 'egg', 'eggs'),
  compareHas('compare-books-t2', 2, 'shop', N1, N2, [11, 14, 19], [2, 6, 10], 'book', 'books'),
  compareHas('compare-blocks-t2', 2, 'playground', N2, N4, [13, 16, 20], [3, 8, 12], 'block', 'blocks'),
  measureStory({
    id: 'compare-plants-t3', topic: 'compare', tier: 3, scene: 'garden',
    vars: { a: [28, 36, 45], b: [10, 17, 24] },
    where: (v) => v.a > v.b,
    parts: [
      'the-first-plant-is', { n: 'a' }, 'centimetres-tall.',
      'the-other-plant-is', { n: 'b' }, 'centimetres-tall.',
      'how-many-centimetres-taller-is-the-first-plant?',
    ],
    solve: 'a-b', hint: hintMore(),
  }),
  measureStory({
    id: 'compare-towers-t3', topic: 'compare', tier: 3, scene: 'playground',
    vars: { a: [22, 31, 40, 50], b: [8, 15, 19] },
    where: (v) => v.a > v.b,
    parts: [
      'the-first-tower-is', { n: 'a' }, 'centimetres-tall.',
      'the-other-tower-is', { n: 'b' }, 'centimetres-tall.',
      'how-many-centimetres-taller-is-the-first-tower?',
    ],
    solve: 'a-b', hint: hintMore(),
  }),
  measureStory({
    id: 'compare-ribbons-t3', topic: 'compare', tier: 3, scene: 'shop',
    vars: { a: [26, 33, 42], b: [9, 14, 21] },
    where: (v) => v.a > v.b,
    parts: [
      'the-red-ribbon-is', { n: 'a', one: centimetre.one, many: centimetre.many },
      'the-blue-ribbon-is', { n: 'b', one: centimetre.one, many: centimetre.many },
      'how-many-centimetres-longer-is-the-red-ribbon?',
    ],
    solve: 'a-b', hint: hintMore(),
  }),
  T({
    id: 'compare-stickers-t4', topic: 'compare', tier: 4, scene: 'shop',
    vars: { name: N1, name2: N2, a: [12, 18, 24], b: [5, 9, 14] },
    where: (v) => v.a + v.a + v.b <= cap(4),
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: 'sticker.', many: 'stickers.' },
      { pick: 'name2' }, 'has', { n: 'b', one: 'more-sticker', many: 'more-stickers' }, 'than-that.',
      'how-many-do-they-have-altogether?',
    ],
    solve: 'a+a+b', hint: hintBoth({ pick: 'name2' }, 'a', 'b'), choiceStyle: style(4),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  }),
  T({
    id: 'compare-grow-t4', topic: 'compare', tier: 4, scene: 'garden',
    vars: { a: [20, 30, 40], b: [6, 10, 15], c: [12, 18, 25] },
    where: (v) => v.a + v.b > v.c && v.a + v.b - v.c <= cap(4),
    parts: [
      'the-first-plant-is', { n: 'a' }, 'centimetres-tall.',
      'it-grows', { n: 'b', one: centimetre.one, many: centimetre.many },
      'the-other-plant-is', { n: 'c' }, 'centimetres-tall.',
      'how-many-centimetres-taller-is-the-first-plant-now?',
    ],
    solve: 'a+b-c', hint: hintAddThenSub('a', 'b', 'c'), choiceStyle: style(4),
    distractors: (v) => [v.a + v.b, v.a - v.c, v.b],
  }),
  T({
    id: 'compare-cups-t4', topic: 'compare', tier: 4, scene: 'kitchen',
    vars: { name: N3, a: [20, 30, 40], c: [8, 12, 18], b: [10, 15, 22] },
    where: (v) => v.a + v.c > v.b && v.a + v.c - v.b <= cap(4),
    parts: [
      { n: 'a', one: redOnShelf.one, many: redOnShelf.many },
      { n: 'b', one: blueOnShelf.one, many: blueOnShelf.many },
      { pick: 'name' }, 'puts', { n: 'c', one: redCupThere.one, many: redCupThere.many },
      'how-many-more-red-than-blue-now?',
    ],
    solve: 'a+c-b', hint: hintAddThenSub('a', 'c', 'b'), choiceStyle: style(4),
    distractors: (v) => [v.a - v.b, v.a + v.c, v.c],
  }),
  T({
    id: 'compare-balloons-t5', topic: 'compare', tier: 5, scene: 'shop',
    vars: { name: N1, name2: N2, a: [120, 180, 250], b: [30, 45, 70] },
    where: (v) => v.a + v.a + v.b <= cap(5),
    parts: [
      { pick: 'name' }, 'has', { n: 'a', one: 'balloon.', many: 'balloons.' },
      { pick: 'name2' }, 'has', { n: 'b', one: 'more-balloon', many: 'more-balloons' }, 'than-that.',
      'how-many-balloons-altogether?',
    ],
    solve: 'a+a+b', hint: hintBoth({ pick: 'name2' }, 'a', 'b'), choiceStyle: style(5),
    distractors: (v) => [v.a + v.b, v.a, v.b],
  }),
  T({
    id: 'compare-path-t5', topic: 'compare', tier: 5, scene: 'garden',
    vars: { name: N3, a: [400, 600, 800], b: [100, 150, 200], c: [20, 40, 80] },
    where: (v) => v.a > v.b + v.c,
    parts: [
      'the-path-is', { n: 'a', one: metre.one, many: metre.many },
      { pick: 'name' }, 'walks', { n: 'b', one: metre.one, many: metre.many },
      { pick: 'name' }, 'walks', { n: 'c', one: 'more-metre.', many: 'more-metres.' },
      'how-many-metres-are-left?',
    ],
    solve: 'a-b-c', hint: hintSubThenSub('a', 'b', 'c'), choiceStyle: style(5),
    distractors: (v) => [v.a - v.b, v.b + v.c, v.a],
  }),
  T({
    id: 'compare-bus-t5', topic: 'compare', tier: 5, scene: 'bus-stop',
    vars: { a: [300, 450, 700], b: [80, 120, 200], c: [40, 60, 90] },
    where: (v) => v.a > v.b + v.c,
    parts: [
      'the-train-has', { n: 'a', one: 'seat.', many: 'seats.' },
      { n: 'b' }, 'people-are-already-on.',
      { n: 'c' }, 'more-people-get-on.',
      'how-many-empty-seats-are-left?',
    ],
    solve: 'a-b-c', hint: hintSubThenSub('a', 'b', 'c'), choiceStyle: style(5),
    distractors: (v) => [v.a - v.b, v.b + v.c, v.a],
  }),
]

function F(spec) {
  return {
    id: spec.id, topic: spec.topic, tier: spec.tier, scene: spec.scene,
    vars: {}, where: null, parts: spec.parts, answer: () => spec.answer, solve: spec.solve,
    hint: spec.hint, choiceStyle: spec.tier <= 2 ? 'both' : 'near',
    distractors: spec.distractors || [], clock: spec.clock || null, fixed: true,
  }
}

nounDots('pie', 'pies')
moreDots('pie', 'pies')
nounDots('tin', 'tins')
moreDots('bun', 'buns')

const coinOne = coin.one
const coinMany = coin.many
const friendOne = friend.one
const friendMany = friend.many

export const FIXED = [
  F({ id: 'fix-sandwiches-t1', topic: 'add', tier: 1, scene: 'picnic', answer: 5, solve: '2+3',
    parts: ['mia', 'has', { n: 2, one: 'sandwich.', many: 'sandwiches.' }, 'sam', 'has', { n: 3, one: 'sandwich.', many: 'sandwiches.' }, 'how-many-sandwiches-altogether?'],
    hint: hintAdd(2, 3) }),
  F({ id: 'fix-plants-t1', topic: 'add', tier: 1, scene: 'garden', answer: 7, solve: '4+3',
    parts: ['there-are', { n: 4, one: 'red-flower', many: 'red-flowers' }, 'and', { n: 3, one: 'yellow-flower.', many: 'yellow-flowers.' }, 'how-many-flowers-altogether?'],
    hint: hintAdd(4, 3) }),
  F({ id: 'fix-buns-t2', topic: 'add', tier: 2, scene: 'bakery', answer: 17, solve: '9+8',
    parts: ['ava', 'bakes', { n: 9, one: 'bun.', many: 'buns.' }, 'then', 'ava', 'bakes', { n: 8, one: 'more-bun.', many: 'more-buns.' }, 'how-many-buns-now?'],
    hint: hintAdd(9, 8) }),
  F({ id: 'fix-stickers-t2', topic: 'add', tier: 2, scene: 'shop', answer: 17, solve: '11+6',
    parts: ['sam', 'has', { n: 11, one: 'sticker.', many: 'stickers.' }, 'sam', 'gets', { n: 6, one: 'more-sticker.', many: 'more-stickers.' }, 'how-many-stickers-now?'],
    hint: hintAdd(11, 6) }),
  F({ id: 'fix-pies-t2', topic: 'add', tier: 2, scene: 'bakery', answer: 14, solve: '8+6',
    parts: ['the-bakery-has', { n: 8, one: 'pie.', many: 'pies.' }, 'leo', 'bakes', { n: 6, one: 'more-pie.', many: 'more-pies.' }, 'how-many-pies-altogether?'],
    hint: hintAdd(8, 6) }),
  F({ id: 'fix-tins-t2', topic: 'add', tier: 2, scene: 'shop', answer: 15, solve: '9+6',
    parts: ['mia', 'counts', { n: 9, one: 'tin.', many: 'tins.' }, 'ava', 'counts', { n: 6, one: 'tin.', many: 'tins.' }, 'how-many-tins-altogether?'],
    hint: hintAdd(9, 6) }),
  F({ id: 'fix-eggs-t3', topic: 'add', tier: 3, scene: 'farm', answer: 44, solve: '28+16',
    parts: ['ben', 'counts', { n: 28, one: 'egg.', many: 'eggs.' }, 'nina', 'finds', { n: 16, one: 'more-egg.', many: 'more-eggs.' }, 'how-many-eggs-altogether?'],
    hint: hintAdd(28, 16) }),
  F({ id: 'fix-bags-t4', topic: 'add', tier: 4, scene: 'bus-stop', answer: 83, solve: '47+36',
    parts: [{ n: 47, one: 'bag-is-by-the-stop.', many: 'bags-are-by-the-stop.' }, { n: 36, one: 'more-bag-arrives.', many: 'more-bags-arrive.' }, 'how-many-bags-now?'],
    hint: hintAdd(47, 36) }),
  F({ id: 'fix-balloons-t5', topic: 'add', tier: 5, scene: 'shop', answer: 420, solve: '240+180',
    parts: ['the-shop-has', { n: 240 }, 'red-balloons-and', { n: 180 }, 'blue-balloons.', 'how-many-balloons-altogether?'],
    hint: hintAdd(240, 180) }),
  F({ id: 'fix-muffins-t1', topic: 'subtract', tier: 1, scene: 'kitchen', answer: 4, solve: '6-2',
    parts: ['there-are', { n: 6, one: 'muffin.', many: 'muffins.' }, 'leo', 'eats', { n: 2, one: 'muffin.', many: 'muffins.' }, 'how-many-are-left?'],
    hint: hintSub(6, 2) }),
  F({ id: 'fix-pears-t2', topic: 'subtract', tier: 2, scene: 'picnic', answer: 9, solve: '15-6',
    parts: ['zara', 'packs', { n: 15, one: 'pear.', many: 'pears.' }, 'the-family-eats', { n: 6, one: 'pear.', many: 'pears.' }, 'how-many-are-left?'],
    hint: hintSub(15, 6) }),
  F({ id: 'fix-seeds-t4', topic: 'subtract', tier: 4, scene: 'garden', answer: 42, solve: '70-28',
    parts: ['omar', 'plants', { n: 70, one: 'seed.', many: 'seeds.' }, { n: 28 }, 'seeds-do-not-grow.', 'how-many-seeds-grow?'],
    hint: hintSub(70, 28) }),
  F({ id: 'fix-books-t5', topic: 'subtract', tier: 5, scene: 'shop', answer: 325, solve: '500-175',
    parts: ['the-shop-has', { n: 500, one: 'book.', many: 'books.' }, 'it-sells', { n: 175, one: 'book.', many: 'books.' }, 'how-many-books-are-left?'],
    hint: hintSub(500, 175) }),
  F({ id: 'fix-ducks-t1', topic: 'multiply', tier: 1, scene: 'farm', answer: 6, solve: '3*2',
    parts: [{ n: 3, one: 'duck-sits-by-the-pond.', many: 'ducks-sit-by-the-pond.' }, 'each-duck-has', { n: 2 }, 'legs.', 'how-many-legs-altogether?'],
    hint: hintMul(2) }),
  F({ id: 'fix-rolls-t2', topic: 'multiply', tier: 2, scene: 'bakery', answer: 20, solve: '4*5',
    parts: ['there-are', { n: 4, one: 'bag-of-rolls.', many: 'bags-of-rolls.' }, 'each-bag-has', { n: 5, one: 'roll.', many: 'rolls.' }, 'how-many-rolls-altogether?'],
    hint: hintMul(5) }),
  F({ id: 'fix-dogs-t3', topic: 'multiply', tier: 3, scene: 'playground', answer: 16, solve: '4*4',
    parts: [{ n: 4, one: 'dog-stands-in-the-park.', many: 'dogs-stand-in-the-park.' }, 'each-dog-has', { n: 4 }, 'legs.', 'how-many-legs-altogether?'],
    hint: hintMul(4) }),
  F({ id: 'fix-cards-t3', topic: 'multiply', tier: 3, scene: 'shop', answer: 24, solve: '6*4',
    parts: ['sam', 'has', { n: 6, one: 'pack.', many: 'packs.' }, 'each-pack-has', { n: 4, one: 'card.', many: 'cards.' }, 'how-many-cards-altogether?'],
    hint: hintMul(4) }),
  F({ id: 'fix-teams-t4', topic: 'multiply', tier: 4, scene: 'playground', answer: 56, solve: '8*7',
    parts: [{ n: 8, one: 'team-plays.', many: 'teams-play.' }, 'each-team-has', { n: 7, one: 'child.', many: 'children.' }, 'how-many-children-altogether?'],
    hint: hintMul(7) }),
  F({ id: 'fix-cakes-t5', topic: 'multiply', tier: 5, scene: 'bakery', answer: 144, solve: '12*12',
    parts: ['there-are', { n: 12, one: 'box-of-cakes.', many: 'boxes-of-cakes.' }, 'each-box-has', { n: 12, one: 'cake.', many: 'cakes.' }, 'how-many-cakes-altogether?'],
    hint: hintMul(12) }),
  F({ id: 'fix-oranges-t1', topic: 'share', tier: 1, scene: 'picnic', answer: 4, solve: '8/2',
    parts: ['lily', 'has', { n: 8, one: 'orange.', many: 'oranges.' }, 'lily', 'shares-them-fairly-between', { n: 2, one: friendOne, many: friendMany }, 'how-many-does-each-friend-get?'],
    hint: hintShare() }),
  F({ id: 'fix-carrots-t2', topic: 'share', tier: 2, scene: 'farm', answer: 4, solve: '20/5',
    parts: [{ n: 20, one: 'carrot-is-in-the-basket.', many: 'carrots-are-in-the-basket.' }, 'max', 'shares-them-fairly-between', { n: 5, one: friendOne, many: friendMany }, 'how-many-does-each-friend-get?'],
    hint: hintShare() }),
  F({ id: 'fix-box-t2', topic: 'share', tier: 2, scene: 'bakery', answer: 4, solve: '12/3',
    parts: ['the-box-holds', { n: 12, one: 'roll.', many: 'rolls.' }, 'zara', 'shares-them-fairly-between', { n: 3, one: friendOne, many: friendMany }, 'how-many-does-each-friend-get?'],
    hint: hintShare() }),
  F({ id: 'fix-tin-t3', topic: 'share', tier: 3, scene: 'kitchen', answer: 6, solve: '36/6',
    parts: ['the-tin-holds', { n: 36, one: 'biscuit.', many: 'biscuits.' }, 'kai', 'shares-them-fairly-between', { n: 6, one: friendOne, many: friendMany }, 'how-many-does-each-friend-get?'],
    hint: hintShare() }),
  F({ id: 'fix-muffins-share-t4', topic: 'share', tier: 4, scene: 'bakery', answer: 12, solve: '96/8',
    parts: [{ n: 96, one: 'muffin-is-on-the-tray.', many: 'muffins-are-on-the-tray.' }, 'ana', 'shares-them-fairly-between', { n: 8, one: friendOne, many: friendMany }, 'how-many-does-each-friend-get?'],
    hint: hintShare() }),
  F({ id: 'fix-sandwiches-share-t5', topic: 'share', tier: 5, scene: 'kitchen', answer: 2, solve: '50%8',
    parts: [{ n: 50, one: 'sandwich-is-on-the-plate.', many: 'sandwiches-are-on-the-plate.' }, 'ben', 'shares-them-fairly-between', { n: 8, one: friendOne, many: friendMany }, 'how-many-are-left-over?'],
    hint: hintRemain() }),
  F({ id: 'fix-pencil-t1', topic: 'money', tier: 1, scene: 'shop', answer: 8, solve: '3+5',
    parts: ['a-pencil-costs', { n: 3, one: coinOne, many: coinMany }, 'a-sticker-costs', { n: 5, one: coinOne, many: coinMany }, 'how-many-coins-altogether?'],
    hint: hintAdd(3, 5) }),
  F({ id: 'fix-book-t2', topic: 'money', tier: 2, scene: 'shop', answer: 4, solve: '10-6',
    parts: ['a-book-costs', { n: 6, one: coinOne, many: coinMany }, 'omar', 'pays-with', { n: 10, one: coinOne, many: coinMany }, 'how-many-coins-are-left?'],
    hint: hintChange() }),
  F({ id: 'fix-cake-t3', topic: 'money', tier: 3, scene: 'bakery', answer: 32, solve: '50-18',
    parts: ['a-cake-costs', { n: 18, one: coinOne, many: coinMany }, 'nina', 'pays-with', { n: 50, one: coinOne, many: coinMany }, 'how-many-coins-are-left?'],
    hint: hintChange() }),
  F({ id: 'fix-toy-t4', topic: 'money', tier: 4, scene: 'shop', answer: 65, solve: '100-35',
    parts: ['a-toy-costs', { n: 35, one: coinOne, many: coinMany }, 'omar', 'pays-with', { n: 100, one: coinOne, many: coinMany }, 'how-many-coins-are-left?'],
    hint: hintChange() }),
  F({ id: 'fix-buns-pay-t5', topic: 'money', tier: 5, scene: 'bakery', answer: 26, solve: '50-4*6',
    parts: ['a-bun-costs', { n: 6, one: coinOne, many: coinMany }, 'ana', 'buys', { n: 4, one: 'bun.', many: 'buns.' }, 'ana', 'pays-with', { n: 50, one: coinOne, many: coinMany }, 'how-many-coins-are-left?'],
    hint: hintChangeTwo() }),
  F({ id: 'fix-bus-t1', topic: 'time', tier: 1, scene: 'bus-stop', answer: 9, solve: '((6-1+3)%12)+1',
    parts: ['it-is', { n: 6 }, 'o-clock.', 'the-bus-comes', { n: 3, one: 'hour-later.', many: 'hours-later.' }, 'what-o-clock-is-it-then?'],
    hint: hintOn(6, 3), clock: { op: 'later', hour: 6, by: 3 } }),
  F({ id: 'fix-cake-time-t2', topic: 'time', tier: 2, scene: 'kitchen', answer: 2, solve: '((4-1-2+12)%12)+1',
    parts: ['it-is', { n: 4 }, 'o-clock.', 'the-cake-was-ready', { n: 2, one: hourAgo.one, many: hourAgo.many }, 'what-o-clock-was-that?'],
    hint: hintBack(4, 2), clock: { op: 'earlier', hour: 4, by: 2 } }),
  F({ id: 'fix-pie-t3', topic: 'time', tier: 3, scene: 'kitchen', answer: 30, solve: '45-15',
    parts: ['the-pie-needs', { n: 45, one: 'minute.', many: 'minutes.' }, 'it-has-been-baking-for', { n: 15, one: 'minute.', many: 'minutes.' }, 'how-many-minutes-are-left?'],
    hint: hintSub(45, 15), clock: { op: 'minutes-left', total: 45, done: 15 } }),
  F({ id: 'fix-until-t4', topic: 'time', tier: 4, scene: 'bus-stop', answer: 35, solve: '60-25',
    parts: ['it-is', { n: 25 }, 'minutes-past', { n: 7 }, 'now.', 'how-many-minutes-until', { n: 8 }, 'o-clock?'],
    hint: hintUntil(25), clock: { op: 'until-next', minute: 25 } }),
  F({ id: 'fix-across-t5', topic: 'time', tier: 5, scene: 'bus-stop', answer: 10, solve: '50+20-60',
    parts: ['it-is', { n: 50 }, 'minutes-past', { n: 3 }, 'now.', 'the-bus-comes', { n: 20, one: 'minute-later.', many: 'minutes-later.' }, 'how-many-minutes-past-the-next-hour?'],
    hint: hintAcross(50, 20), clock: { op: 'across', minute: 50, add: 20 } }),
  F({ id: 'fix-steps-t1', topic: 'measure', tier: 1, scene: 'garden', answer: 4, solve: '6-2',
    parts: ['the-path-is', { n: 6, one: 'step-long.', many: 'steps-long.' }, 'mia', 'walks', { n: 2, one: 'step.', many: 'steps.' }, 'how-many-steps-are-left?'],
    hint: hintSub(6, 2) }),
  F({ id: 'fix-line-t2', topic: 'measure', tier: 2, scene: 'shop', answer: 16, solve: '9+7',
    parts: ['a-pencil-is', { n: 9 }, 'centimetres-long.', 'a-crayon-is', { n: 7 }, 'centimetres-long.', 'put-them-in-a-line.', 'how-many-centimetres-altogether?'],
    hint: hintAdd(9, 7) }),
  F({ id: 'fix-slide-t3', topic: 'measure', tier: 3, scene: 'playground', answer: 24, solve: '42-18',
    parts: ['the-slide-is', { n: 42 }, 'centimetres-tall.', 'the-swing-is', { n: 18 }, 'centimetres-tall.', 'how-many-centimetres-taller-is-the-slide?'],
    hint: hintMore(18, 42) }),
  F({ id: 'fix-metres-t5', topic: 'measure', tier: 5, scene: 'garden', answer: 800, solve: '8*100',
    parts: ['the-path-is', { n: 8, one: 'metre.', many: 'metres.' }, 'how-many-centimetres-is-that?'],
    hint: hintBy100(8) }),
  F({ id: 'fix-apples-t1', topic: 'compare', tier: 1, scene: 'picnic', answer: 4, solve: '7-3',
    parts: ['leo', 'has', { n: 7, one: 'apple.', many: 'apples.' }, 'ava', 'has', { n: 3, one: 'apple.', many: 'apples.' }, 'how-many-more-does', 'leo', 'have?'],
    hint: hintMore(3, 7) }),
  F({ id: 'fix-blocks-t2', topic: 'compare', tier: 2, scene: 'playground', answer: 7, solve: '16-9',
    parts: ['max', 'has', { n: 16, one: 'block.', many: 'blocks.' }, 'nina', 'has', { n: 9, one: 'block.', many: 'blocks.' }, 'how-many-more-does', 'max', 'have?'],
    hint: hintMore(9, 16) }),
  F({ id: 'fix-flower-t3', topic: 'compare', tier: 3, scene: 'garden', answer: 27, solve: '46-19',
    parts: ['the-sunflower-is', { n: 46 }, 'centimetres-tall.', 'the-daisy-is', { n: 19 }, 'centimetres-tall.', 'how-many-centimetres-taller-is-the-sunflower?'],
    hint: hintMore(19, 46) }),
  F({ id: 'fix-stickers-t4', topic: 'compare', tier: 4, scene: 'shop', answer: 61, solve: '24+24+13',
    parts: ['mia', 'has', { n: 24, one: 'sticker.', many: 'stickers.' }, 'leo', 'has', { n: 13, one: 'more-sticker', many: 'more-stickers' }, 'than-that.', 'how-many-do-they-have-altogether?'],
    hint: hintBoth('leo', 24, 13) }),
]

export function eachInstance(entry, limit = 5000, seed = 1) {
  const vars = entry.vars || {}
  const keys = Object.keys(vars)
  const domains = keys.map((key) => expandDomain(vars[key]))
  const where = entry.where || (() => true)
  if (!keys.length) return where({}) ? [{}] : []
  const total = domains.reduce((n, d) => n * (d.length || 1), 1)
  const out = []
  if (total <= limit) {
    const acc = {}
    function walk(i) {
      if (i === keys.length) {
        if (where(acc)) out.push({ ...acc })
        return
      }
      for (const val of domains[i]) {
        acc[keys[i]] = val
        walk(i + 1)
      }
    }
    walk(0)
    return out
  }
  const rng = makeRng(seed)
  const seen = new Set()
  let guard = 0
  while (out.length < limit && guard < limit * 40) {
    guard += 1
    const acc = {}
    const stamp = []
    for (let i = 0; i < keys.length; i++) {
      const val = domains[i][Math.floor(rng() * domains[i].length)]
      acc[keys[i]] = val
      stamp.push(String(val))
    }
    const id = stamp.join('\u0000')
    if (seen.has(id)) continue
    seen.add(id)
    if (where(acc)) out.push(acc)
  }
  return out
}

export function generate(rng, opts = {}) {
  const random = rng || makeRng(1)
  const tier = opts.tier
  const topic = opts.topic
  const avoidT = new Set(opts.avoidTemplateIds || [])
  const avoidF = new Set(opts.avoidFixedIds || [])
  const usedT = new Set(opts.usedTemplateIds || [])
  const usedF = new Set(opts.usedFixedIds || [])
  const wantFixed = opts.preferFixed == null ? random() < 0.25 : !!opts.preferFixed
  const fixedPool = FIXED.filter((f) => f.tier === tier && f.topic === topic && !avoidF.has(f.id) && !usedF.has(f.id))
  if (wantFixed && fixedPool.length) {
    const picked = fixedPool[Math.floor(random() * fixedPool.length)]
    return renderInstance(picked, {}, random)
  }
  let pool = TEMPLATES.filter((t) => t.tier === tier && t.topic === topic && !usedT.has(t.id) && !avoidT.has(t.id))
  if (!pool.length) pool = TEMPLATES.filter((t) => t.tier === tier && t.topic === topic && !usedT.has(t.id))
  if (!pool.length) pool = TEMPLATES.filter((t) => t.tier === tier && t.topic === topic)
  if (!pool.length && fixedPool.length) {
    const picked = fixedPool[Math.floor(random() * fixedPool.length)]
    return renderInstance(picked, {}, random)
  }
  if (!pool.length) return null
  const picked = pool[Math.floor(random() * pool.length)]
  const instances = eachInstance(picked)
  if (!instances.length) return null
  const vars = instances[Math.floor(random() * instances.length)]
  return renderInstance(picked, vars, random)
}

export function coverage() {
  const grid = {}
  for (const topic of TOPICS) {
    grid[topic] = {}
    for (const tier of TIERS) grid[topic][tier] = TEMPLATES.filter((t) => t.topic === topic && t.tier === tier).length
  }
  return grid
}

function referencedIds(entry, into) {
  const eat = (part) => {
    if (typeof part === 'string') into.add(part)
    if (part && part.one) into.add(part.one)
    if (part && part.many) into.add(part.many)
  }
  for (const part of (entry.parts || []).concat(entry.hint || [])) eat(part)
  for (const key of Object.keys(entry.vars || {})) {
    for (const val of expandDomain(entry.vars[key])) {
      if (typeof val === 'string') into.add(val)
    }
  }
}

export function usedPhraseIds() {
  const used = new Set(UI_LINES)
  for (const entry of TEMPLATES.concat(FIXED)) referencedIds(entry, used)
  return used
}

function assertBank() {
  const seen = new Set()
  const grid = {}
  const errors = []
  for (const entry of TEMPLATES.concat(FIXED)) { try {
    if (seen.has(entry.id)) throw new Error('duplicate id ' + entry.id)
    seen.add(entry.id)
    if (!SCENES.includes(entry.scene)) throw new Error('bad scene ' + entry.id)
    if (!TOPICS.includes(entry.topic)) throw new Error('bad topic ' + entry.id)
    if (entry.topic === 'time' && !entry.clock) throw new Error('time needs clock ' + entry.id)
    const instances = eachInstance(entry)
    if (!entry.fixed && instances.length < 2) throw new Error('too few instances ' + entry.id + ' ' + instances.length)
    if (!instances.length) throw new Error('no instances ' + entry.id)
    const bag = new Set()
    referencedIds(entry, bag)
    for (const id of bag) {
      if (PHRASES[id] == null) throw new Error('missing phrase ' + id + ' in ' + entry.id)
    }
    const sample = instances[0]
    const ans = entry.answer(sample)
    const max = cap(entry.tier)
    if (!Number.isInteger(ans) || ans < 0 || ans > max) throw new Error('bad answer ' + entry.id + ' ' + ans)
    renderInstance(entry, sample, makeRng(1))
    if (!entry.fixed) grid[entry.topic + entry.tier] = (grid[entry.topic + entry.tier] || 0) + 1
  } catch (e) { errors.push(e.message) } }
  for (const topic of TOPICS) {
    for (const tier of TIERS) {
      if ((grid[topic + tier] || 0) < 2) errors.push('coverage ' + topic + ' ' + tier)
    }
  }
  if (errors.length) throw new Error('Story Quiz bank: ' + errors.length + ' problem(s):\n  ' + errors.join('\n  '))
}
assertBank()
