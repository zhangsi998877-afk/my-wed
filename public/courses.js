// Each poster is a small, local illustration. No camera or code execution is needed.
const spark = (x,y,s=1,fill='#fff') => `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" d="M0 -12Q1 -1 11 0Q1 1 0 12Q-1 1 -11 0Q-1 -1 0 -12Z"/>`

const scratch = `
  ${spark(252,42,.8)}${spark(196,55,.55,'#ff763c')}
  <g transform="translate(28 43) rotate(-5 74 60)" stroke-width="1.6">
    <path fill="#ffc329" stroke="#cd7d12" d="M0 30V4Q36 -22 77 0H118Q124 0 124 6V25Q124 30 118 30H42l-5 5H23l-5 -5Z"/>
    <path fill="#418aff" stroke="#2353ad" d="M0 30H18l5 5h14l5 -5H140q6 0 6 6v20q0 6 -6 6H42l-5 5H23l-5 -5H0Z"/>
    <path fill="#ff9632" stroke="#c26514" d="M0 62H18l5 5h14l5 -5H112q6 0 6 6v20q0 6 -6 6H42l-5 5H23l-5 -5H0Z"/>
    <path fill="#418aff" stroke="#2353ad" d="M0 94H18l5 5h14l5 -5H140q6 0 6 6v20q0 6 -6 6H42l-5 5H23l-5 -5H5q-5 0 -5 -5Z"/>
    <path fill="#36c875" stroke="#137844" d="M36 23V6c8 -6 12 5 21 -1v12c-9 6 -13 -5 -21 1"/>
    <g fill="white" stroke="none" font-weight="600" font-size="14">
      <text x="11" y="20">当</text><text x="67" y="20">被点击</text>
      <text x="11" y="52">将 y 增加</text><text x="11" y="84">等待</text><text x="94" y="84">秒</text><text x="11" y="116">将 y 增加</text>
      <rect x="87" y="36" width="47" height="21" rx="11"/><rect x="49" y="68" width="38" height="21" rx="11"/><rect x="87" y="100" width="47" height="21" rx="11"/>
      <g fill="#244484" text-anchor="middle"><text x="110" y="52">60</text><text x="68" y="84">0.5</text><text x="110" y="116">-60</text></g>
    </g>
  </g>
  <ellipse cx="232" cy="169" rx="40" ry="5" stroke="none" fill="#eba327" opacity=".6"/>
  <g class="sprite">
    <path fill="#ff714f" d="M200 150v-29h7v-10h8v-10h8v10h20v-10h8v10h7v10h7v29h-7v7h-6v8h-13v-8h-14v8h-13v-8h-5v-7Z"/>
    <path fill="#fff6d6" stroke="none" d="M208 150v-14h6v-6h32v6h6v14Z"/>
    <path stroke-width="5" stroke-linecap="square" d="M219 134v5m20 -5v5"/>
    <path d="M225 143q4 5 8 0M190 135h-8m11 -8 -6 -5m83 12h7m-9 -7 6 -5"/>
  </g>`

const python = `
  ${spark(273,35,.75)}${spark(20,147,.6)}
  <g transform="translate(33 27) rotate(-4 115 75)">
    <rect x="4" y="6" width="224" height="139" rx="12" fill="#7496f6"/>
    <rect width="224" height="139" rx="12" fill="#202e4b"/>
    <path d="M0 30V12Q0 0 12 0H212Q224 0 224 12V30Z" fill="#fff"/>
    <circle cx="16" cy="15" r="4" fill="#ff7867" stroke="none"/><circle cx="29" cy="15" r="4" fill="#ffbd29" stroke="none"/><circle cx="42" cy="15" r="4" fill="#39c797" stroke="none"/>
    <g font-family="Consolas,monospace" font-size="15" font-weight="bold" stroke="none" fill="#fbfbff">
      <text x="88" y="20" fill="#202e4b" font-size="13">star.py</text>
      <text x="13" y="54"><tspan fill="#ef9ffd">from</tspan> turtle <tspan fill="#ef9ffd">import</tspan> *</text>
      <text x="13" y="76"><tspan fill="#ef9ffd">for</tspan> i <tspan fill="#ef9ffd">in</tspan> <tspan fill="#74d8ff">range</tspan>(<tspan fill="#ffd862">5</tspan>):</text>
      <text x="43" y="98">forward(<tspan fill="#ffd862">80</tspan>)</text>
      <text x="43" y="120">right(<tspan fill="#ffd862">144</tspan>)</text>
    </g>
    <path stroke="#64758f" stroke-width="1" d="M18 84v39"/>
  </g>
  <g transform="rotate(9 228 141)">
    <path class="star-fill" fill="#ffda3b" d="M228 93 240 127H276L247 148 258 183 228 162 198 183 209 148 180 127H216Z"/>
    <path class="star-line" pathLength="1" d="M180 127H276L198 183 228 93 258 183Z"/>
  </g>
  ${spark(277,96,.6,'#ffe05c')}`

const wheel = x => `<g transform="translate(${x} 148)">
  <circle r="25" fill="#293349"/><circle r="17" fill="#ffcc3c"/>
  <circle r="6" fill="#fff"/><path stroke-width="3" d="M0 -9v-3M0 9v3M-9 0h-3M9 0h3"/>
</g>`
const robot = `
  ${spark(245,34,.85)}${spark(32,81,.6)}
  <path d="M20 174H280" opacity=".6"/>
  <g class="rover">
    <path fill="#09ae91" d="M69 115V85H101V115Z"/>
    <path d="M73 85V50M82 85V61" stroke-width="3"/>
    <circle cx="73" cy="48" r="6" fill="#ff7451"/>
    <path fill="#ffcf3e" d="M86 112C84 95 96 95 111 97V112Z"/>
    <path fill="#2a3851" d="M119 85H143V116H119Z"/>
    <g transform="rotate(-6 132 65)">
      <rect x="89" y="39" width="92" height="57" rx="14" fill="#fff"/>
      <rect x="99" y="49" width="75" height="36" rx="11" fill="#244060"/>
      <g fill="#95ffe0" stroke="none"><rect x="119" y="57" width="10" height="19" rx="5"/><rect x="150" y="57" width="10" height="19" rx="5"/></g>
      <path fill="#12c79e" d="M89 56h-2q-8 0 -8 8v8q0 6 10 6Z"/>
    </g>
    <rect x="36" y="109" width="146" height="37" rx="9" fill="#16c49d"/>
    <path d="M36 120H181M98 129h7m8 0h7"/>
    <rect x="170" y="119" width="18" height="21" rx="4" fill="#fff"/>
    ${wheel(70)}${wheel(148)}
    <path class="signal" d="M192 56q7 8 0 16m8 -22q13 14 0 28" stroke="#11756b" stroke-width="4"/>
  </g>
  <g fill="#ff7846">
    <path d="M224 166 241 108Q244 101 248 108L266 166Z"/>
    <path d="M233 135 237 122H252L256 135Z" fill="white"/>
    <rect x="217" y="163" width="55" height="10" rx="4"/>
  </g>
  <path class="brake" stroke-width="4" d="M249 83V67M238 89l-7 -9m29 9 7 -9"/>`

const ai = `
  ${spark(250,66,.85,'#fffffe')}${spark(50,125,.7,'#fff')}${spark(230,122,.47,'#9865f4')}
  <g stroke="#6435cc" stroke-width="5">
    <path d="M71 59V40q0 -12 12 -12h19m96 0h19q12 0 12 12v19M71 141v19q0 12 12 12h19m96 0h19q12 0 12 -12v-19"/>
  </g>
  <g transform="rotate(-8 148 100)">
    <path fill="#ffcb45" d="M128 164c-11 -11 -24 -25 -22 -48l10 -17 -13 -48c-4 -15 14 -20 20 -5l20 46 19 -59c5 -15 25 -9 21 6l-14 55c14 1 25 14 21 34q-3 22 -20 36Z"/>
    <path fill="#ffad30" stroke="none" d="M127 107q0 32 29 54h-27q-23 -22 -20 -45Z"/>
    <path fill="#ffcf4e" d="M135 105l-9 -11c-10 -10 -25 1 -18 14l11 17c9 13 24 1 18 -10"/>
    <path fill="#ffcf4e" d="M119 119l-4 -5c-8 -10 -21 2 -16 12l8 11c8 9 21 1 17 -10Z"/>
    <path fill="#ffcf4e" d="M166 147q0 -17 -16 -26l-15 -9c-11 -7 -3 -21 9 -19l26 2q17 2 20 21"/>
    <path d="M154 122q-15 0 -20 15"/>
    <g stroke="#7844d7" stroke-width="2.4" fill="#fff">
      <path fill="none" d="M114 50 143 143 173 37M125 84 159 80" stroke-dasharray="4 5"/>
      <circle cx="114" cy="50" r="4"/><circle cx="125" cy="84" r="4"/><circle cx="143" cy="143" r="4"/><circle cx="159" cy="80" r="4"/><circle cx="173" cy="37" r="4"/>
    </g>
  </g>
  <path class="scan" stroke="#6935ff" stroke-width="4" d="M61 39H239"/>
  <g class="prediction">
    <rect x="158" y="139" width="94" height="36" rx="18" fill="#6435cc" stroke="#fff"/>
    <path d="m175 157 5 5 9 -10" stroke="white" stroke-width="3"/>
    <text x="198" y="163" font-size="17" font-weight="600" fill="white" stroke="none">剪刀</text>
  </g>`

const art = { scratch, python, robot, ai }

const soundKey = 'zyf.courseSound'
let playingSound
export function stopCourseSound() {
  playingSound?.pause()
  playingSound = null
}

function setupSound(slide, courses) {
  const toggle = slide.querySelector('.course-sound')
  const clips = courses.map(({id}) => new Audio(`sounds/${id}.mp3`))
  let enabled = true
  // Storage can be unavailable in private browsing.
  try { enabled = localStorage.getItem(soundKey) !== 'off' } catch {}
  function update() {
    toggle.setAttribute('aria-pressed', String(enabled))
    toggle.title = enabled ? '关闭课程音效' : '开启课程音效'
    toggle.querySelector('span').textContent = enabled ? '音效开' : '音效关'
  }
  update()
  toggle.onclick = () => {
    enabled = !enabled
    if (!enabled) stopCourseSound()
    update()
    try { localStorage.setItem(soundKey, enabled ? 'on' : 'off') } catch {}
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopCourseSound()
  })
  return i => {
    if (!enabled) return
    stopCourseSound()
    playingSound = clips[i]
    playingSound.currentTime = 0
    // Playback may be interrupted by a second tap or blocked by the browser.
    playingSound.play().catch(() => {})
  }
}

function courseArticle({ id, title, text, play }) {
  return `<article class="course ${id}">
    <div class="course-poster" aria-hidden="true">
      <svg viewBox="0 0 300 200">${art[id]}</svg>
    </div>
    <h3>${title}</h3>
    <p>${text}</p>
    <button type="button" aria-label="${title} · ${play}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6 18 12 9 18Z"/></svg>
      ${play}
    </button>
    <span class="status" aria-live="polite"></span>
  </article>`
}

export function renderCourses(slide, courses, number, title, en, doodle) {
  slide.innerHTML = `<div class="sheet-scroll"><div class="course-sheet">
    <div class="course-title">
      <p>${number} <span>${en}</span></p>
      <h2>${title}<svg viewBox="0 0 110 50" aria-hidden="true">${doodle}</svg></h2>
      <button class="course-sound" type="button" aria-label="课程音效">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3Z"/>
          <path class="sound-on" d="M16 8.5a5 5 0 0 1 0 7M19 5.5a9 9 0 0 1 0 13"/>
          <path class="sound-off" d="m16 9 6 6m0-6-6 6"/>
        </svg>
        <span></span>
      </button>
    </div>
    ${courses.map(courseArticle).join('')}
  </div></div>`
  const playSound = setupSound(slide, courses)
  slide.querySelectorAll('.course').forEach((card, i) => {
    const result = card.querySelector('.status')
    card.querySelector('button').onclick = () => {
      card.classList.add('playing')
      // Restart only this demonstration on replay.
      card.getAnimations({subtree:true}).forEach(animation => {
        if (animation instanceof CSSAnimation) animation.currentTime = 0
      })
      result.textContent = courses[i].result
      playSound(i)
    }
  })
}
