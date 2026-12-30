import { chapters, contact, band } from './content.js'
import { photos } from './media.js'
import { renderCourses, stopCourseSound } from './courses.js'

const $ = selector => document.querySelector(selector)
const post = $('#post'), track = $('#track'), viewer = $('#viewer')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const names = ['封面', ...chapters.map(c => c.title), '联系我']
const ids = ['home', ...chapters.map(c => c.id), 'contact']
const icon = '<svg><use href="#up-right"/></svg>'
const pad = n => String(n).padStart(2, '0')
const wrap = (i, n) => (i + n) % n
const thumbFor = new Map(photos.map((item, i) => [item.src, 'optimized/thumb-' + i + '.webp']))
const appFor = new Map(photos.map(({src}, i) => [src, src.endsWith('.png') ? 'optimized/app-' + i + '.webp' : src]))
let cur = 0
const doodles = {
  courses: '<path d="M7 34C40 -19 31 68 59 19S74 65 106 8"/>',
  projects: '<path d="M6 35 25 7 35 40 49 11 60 38 74 9 87 34 104 6"/>',
  classroom: '<path d="M5 40Q32 4 70 9L98 17M80 3 102 17 77 28"/>',
  awards: '<path d="m42 4 8 15 23 1-19 9 5 16-17-10-18 9 7-16-20-9 24-1Z"/>'
}

function projectArticle({id, name, category, tagline, url, description, details}) {
  return `<article class="project-feature" data-project="${id}" aria-label="${name}">
    <button class="project-poster" aria-label="放大${name}海报">
      <img data-file="optimized/poster-${id}.webp" width="1774" height="887" decoding="async" alt="${name} · ${tagline}">
    </button>
    <h3>${name}<small>${category}</small></h3>
    <p>${description}</p>
    <p>${details}</p>
    <a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="体验平台 · ${name}">体验平台 ${icon}</a>
  </article>`
}

chapters.forEach(({id, title, en, copy, pieces, actions, projects, courses, intro}, i) => {
  const slide = document.createElement('section')
  slide.className = 'slide chapter'
  slide.dataset.chapter = id
  slide.setAttribute('aria-label', title)
  if (courses) {
    renderCourses(slide, courses, pad(i+1), title, en, doodles[id])
    track.append(slide)
    return
  }
  if (projects) {
    slide.innerHTML = `<div class="sheet-scroll"><div class="project-sheet">
      <div class="project-head">
        <div class="project-title"><p>${pad(i+1)} <span>${en}</span></p><h2>${title}</h2></div>
        <div class="project-intro">
          <strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3Q11 12 20 13Q11 14 10 23Q9 14 0 13Q9 12 10 3M19 0Q19.5 4.5 24 5Q19.5 5.5 19 10Q18.5 5.5 14 5Q18.5 4.5 19 0"/></svg>${intro.title}</strong>
          <p>${intro.text}</p>
        </div>
      </div>
      ${projects.map(projectArticle).join('')}
    </div></div>`
    slide.querySelectorAll('.project-poster').forEach((button, n) => {
      const {id, name} = projects[n]
      button.onclick = () => openViewer([{src:`optimized/large-${id}.webp`, title:name+' · 项目海报'}])
    })
    track.append(slide)
    return
  }
  slide.innerHTML = `<p class="copy">${copy}</p>
    <div class="collage">${doodles[id] ? `<svg class="deco" viewBox="0 0 110 50" aria-hidden="true">${doodles[id]}</svg>` : ''}</div>
    <div class="heading"><p>${pad(i+1)} <span>${en}</span></p><h2><span>${title}</span></h2></div>
    <div class="actions"></div>`
  const collage = slide.querySelector('.collage')
  pieces.forEach(([photo, x, y, w, h], k) => {
    const p = document.createElement('button')
    p.className = 'piece'
    p.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%;--delay:${0.10 + k*.34/pieces.length}s`
    p.innerHTML = `<img draggable="false" data-file="optimized/piece-${photo}.webp" alt="${photos[photo].title}" decoding="async">`
    const set = actions.find(([, entries]) => entries.some(item => item.src === photos[photo].src))[1]
    p.onclick = () => openViewer(set, set.findIndex(item => item.src === photos[photo].src))
    collage.append(p)
  })
  actions.forEach(([title, items]) => {
    const b = document.createElement('button')
    b.innerHTML = title + icon
    b.onclick = () => openViewer(items)
    slide.querySelector('.actions').append(b)
  })
  track.append(slide)
})
track.insertAdjacentHTML('beforeend', `<section class="slide end" aria-label="联系我">
  <div class="invitation">
    <p>联系与合作</p><h2>聊聊孩子的<br>下一个作品吧。</h2>
    <p>聊课程、谈合作，欢迎加我微信。<br>也可以在抖音看看最新的课堂片段。</p>
    <button>联系我 <svg viewBox="0 0 200 80"><path pathLength="1" d="M150 14C112 2 34 6 12 30c-18 20 22 38 82 38 62 0 104-12 102-32C194 16 140 8 96 10 58 12 28 20 22 28"/></svg></button>
  </div>
  <div class="codes">${contact.map(({src,title},i) => `<button><img data-file="${src}" alt="${title}" decoding="async">${i?'抖音':'微信'} ${icon}</button>`).join('')}</div>
  <a href="#home">回到封面 ↑</a>
  <small>© ${new Date().getFullYear()} 周玉锋 · 乐启享</small>
</section>`)
$('.portrait button').onclick = () => openViewer(chapters[0].actions[0][1])
$('.invitation button').onclick = () => openViewer(contact)
document.querySelectorAll('.codes button').forEach((b,i) => b.onclick = () => openViewer(contact,i))
const slides = [...track.children]
const last = slides.length - 1
$('#dots').innerHTML = names.map((name, i) => `<a href="#${ids[i]}" aria-label="第 ${i+1} 页 · ${name}"></a>`).join('')

// The two equal sets meet exactly at the filmstrip loop point.
const row = $('#row')
for (let i=0; i<2; i++) {
  const group = document.createElement('div')
  if (i) group.setAttribute('aria-hidden','true')
  band.forEach((photo, j) => {
    const b = document.createElement('button')
    b.innerHTML = `<img data-strip="optimized/strip-${photos.indexOf(photo)}.webp" alt="${photo.title}" draggable="false" decoding="async" fetchpriority="low">`
    b.tabIndex = -1
    b.onclick = () => openViewer(band, j)
    group.append(b)
  })
  row.append(group)
}
// Only promote the next few photos as the strip approaches the viewport.
function loadStrip(img) {
  img.src = img.dataset.strip
  stripObserver.unobserve(img)
}
const stripObserver = new IntersectionObserver(entries => {
  for (const {target,isIntersecting} of entries) {
    if (isIntersecting && cur === 0) loadStrip(target)
  }
}, {rootMargin:'0px 300px'})
for (const img of row.querySelectorAll('img')) stripObserver.observe(img)
let paused = reduced.matches
function motion() {
  $('#motion').classList.toggle('paused', paused)
  $('#motion').setAttribute('aria-label', paused ? '继续照片滚动' : '暂停照片滚动')
  row.style.animationPlayState = paused || cur !== 0 || viewer.open || document.hidden ? 'paused' : 'running'
}
$('#motion').onclick = () => { paused = !paused; motion() }
document.addEventListener('visibilitychange', () => {
  motion()
  if (document.hidden) stage.querySelector('video')?.pause()
})
reduced.onchange = () => { paused = reduced.matches; motion() }
function speed(rate) {row.getAnimations()[0]?.updatePlaybackRate(rate)}
$('.band').onpointerenter = e => { if (e.pointerType === 'mouse') speed(.18) }
$('.band').onpointerleave = () => speed(1)

function menu(open) {
  post.classList.toggle('expanded',open)
  $('#menu').setAttribute('aria-expanded',open)
  $('#menu').setAttribute('aria-label',open ? '关闭目录' : '打开目录')
}
$('#menu').onclick = () => {
  const open = !post.classList.contains('expanded')
  menu(open)
  if (open) $('#chapters a').focus({preventScroll:true})
}
$('header').addEventListener('focusout', e => {
  if (post.classList.contains('expanded') && e.relatedTarget && !$('header').contains(e.relatedTarget)) menu(false)
})
function place(dx = 0) {
  track.style.transform = `translate3d(calc(${-cur*100}% + ${dx}px),0,0)`
}
function render() {
  menu(false)
  const [chapterId, projectId] = location.hash.slice(1).split('/')
  if (chapterId !== 'courses') stopCourseSound()
  cur = Math.max(0, ids.indexOf(chapterId))
  const pane = slides[cur].querySelector('.sheet-scroll')
  if (pane) {
    pane.tabIndex = 0
    const project = [...pane.querySelectorAll('[data-project]')].find(el => el.dataset.project === projectId)
    pane.scrollTop = project ? project.offsetTop - 8 : 0
  }
  slides.forEach((slide,i) => {
    slide.classList.toggle('on',i === cur)
    slide.inert = i !== cur
    if (i === cur) {
      for (const img of slide.querySelectorAll('img[data-file]')) {
        img.src = img.dataset.file
        img.removeAttribute('data-file')
      }
    }
  })
  post.classList.toggle('light', ['about','courses','projects','awards'].includes(ids[cur]))
  post.classList.toggle('home',cur === 0)
  $('.prev').disabled = cur === 0
  $('.next').disabled = cur === last
  post.querySelectorAll('a').forEach(a => {
    if (a.hash === '#' + ids[cur]) a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  })
  $('#post > .status').textContent = `${cur + 1} / ${slides.length}  ${names[cur]}`
  place()
  motion()
}
function go(i) {
  i = Math.max(0,Math.min(last,i))
  if (cur === i) {
    if (location.hash.includes('/')) history.replaceState(null, '', '#' + ids[cur])
    slides[cur].querySelector('.sheet-scroll')?.scrollTo({top:0})
    return place()
  }
  history.pushState(null,'','#'+ids[i])
  render()
}
post.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]')
  if (link && !e.ctrlKey && !e.metaKey) {
    e.preventDefault()
    const fromMenu = post.classList.contains('expanded')
    menu(false)
    go(ids.indexOf(link.hash.slice(1)))
    if (fromMenu) $('#menu').focus({preventScroll:true})
  } else if (!e.target.closest('header')) menu(false)
})
$('.prev').onclick = () => go(cur-1)
$('.next').onclick = () => go(cur+1)
window.addEventListener('hashchange', () => {viewer.close(); render()})
render()
requestAnimationFrame(() => requestAnimationFrame(() => post.classList.add('ready')))

// Use the native modal for focus, Escape and keyboard navigation.
let items, index
const rail = $('#rail'), stage = $('#stage')
function openViewer(set, initial = 0) {
  items = set
  rail.replaceChildren()
  const list = Boolean(items[0].text || items[0].src.endsWith('.mp4'))
  rail.classList.toggle('list', list)
  rail.hidden = items === contact || items.length === 1
  $('.controls').hidden = items.length === 1
  const railItems = rail.hidden ? [] : items
  railItems.forEach(({title,src}, i) => {
    const b = document.createElement('button')
    b.innerHTML = list ? pad(i+1)+' '+title : `<img loading="lazy" decoding="async" src="${thumbFor.get(src) || src}" alt="${title}">`
    b.onclick = () => show(i)
    rail.append(b)
  })
  viewer.showModal()
  motion()
  show(initial)
}
function clearStage() {
  const player = stage.querySelector('video')
  if (player) {
    player.pause()
    player.removeAttribute('src')
    player.load()
  }
  stage.replaceChildren()
  stage.removeAttribute('aria-busy')
}
function show(i) {
  clearStage()
  index = wrap(i,items.length)
  const {src, title, text} = items[index]
  $('#caption').textContent = title
  $('#counter').textContent = pad(index+1)+' / '+pad(items.length)
  stage.setAttribute('aria-busy','true')
  if (src.endsWith('.mp4')) {
    stage.innerHTML = `<video controls playsinline autoplay src="${src}" aria-label="${title}"></video>`
  } else {
    const asset = appFor.get(src) || src
    stage.innerHTML = `<img src="${asset}" alt="${title}" decoding="async">` + (text ? `<p>${text}</p>` : '')
  }
  const media = stage.firstElementChild
  const ready = () => {
    if (media === stage.firstElementChild) stage.removeAttribute('aria-busy')
  }
  const video = media.tagName === 'VIDEO'
  media.addEventListener(video ? 'loadedmetadata' : 'load', ready, {once:true})
  media.addEventListener('error', () => {
    if (media !== stage.firstElementChild) return
    ready()
    const retry = document.createElement('button')
    retry.className = 'retry'
    retry.textContent = '加载失败，点击重试'
    retry.onclick = () => show(index)
    stage.replaceChildren(retry)
  }, {once:true})
  if (video ? media.readyState : media.complete && media.naturalWidth) ready()
  if (rail.hidden) return
  Array.from(rail.children).forEach((b,j) => {
    b.classList.toggle('current', j === index)
    if (j === index) b.setAttribute('aria-current','true')
    else b.removeAttribute('aria-current')
  })
  const b = rail.children[index]
  rail.scrollLeft = b.offsetLeft - (rail.clientWidth - b.offsetWidth)/2
}
let swipe
stage.addEventListener('touchstart', e => {
  swipe = e.touches.length === 1 && e.target.matches('img') ? e.touches[0] : null
}, {passive:true})
stage.addEventListener('touchend', e => {
  if (!swipe || items.length < 2 || window.visualViewport?.scale > 1) return
  const dx = e.changedTouches[0].clientX - swipe.clientX
  const dy = e.changedTouches[0].clientY - swipe.clientY
  swipe = null
  if (Math.abs(dx) > Math.max(44,Math.abs(dy)*1.5)) show(index - Math.sign(dx))
}, {passive:true})
viewer.onclose = () => { clearStage(); motion() }
viewer.onclick = e => { if (e.target === viewer) viewer.close() }
$('.dismiss').onclick = () => viewer.close()
$('.back').onclick = () => show(index-1)
$('.forward').onclick = () => show(index+1)
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && post.classList.contains('expanded')) {
    menu(false)
    $('#menu').focus()
  }
  if (e.altKey || e.metaKey || e.ctrlKey || e.target.matches('video')) return
  const dir = {ArrowLeft:-1,ArrowRight:1}[e.key]
  if (!dir) return
  e.preventDefault()
  if (viewer.open) { if (items.length>1) show(index+dir) }
  else go(cur+dir)
})

// Move individual photos with the mouse. A finger swipe anywhere changes pages.
let drag, topLayer = 3, suppress = false
post.addEventListener('pointerdown', e => {
  suppress = false
  if (!e.isPrimary || e.button || e.target.closest('header,.nav,#dots,.actions,#motion,a,.end button')) return
  const piece = e.pointerType === 'touch' || matchMedia('(max-aspect-ratio:4/5)').matches ? null : e.target.closest('.piece')
  const parent = piece?.parentElement
  drag = {x:e.clientX, y:e.clientY, id:e.pointerId, time:performance.now(), piece,
    left:piece?.offsetLeft, top:piece?.offsetTop, parent, target:e.target}
})
post.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return
  const d = drag, dx = e.clientX-d.x, dy = e.clientY-d.y
  if (!d.moved) {
    if (Math.hypot(dx,dy) < 7) return
    if (!d.piece && Math.abs(dy)>Math.abs(dx)) { drag=null; return }
    d.moved = true
    d.target.setPointerCapture(e.pointerId)
    if (d.piece) {
      d.piece.classList.add('lift')
      d.piece.style.zIndex = ++topLayer
    } else post.classList.add('drag')
  }
  if (d.piece) {
    const p = d.piece, w = d.parent.clientWidth, h = d.parent.clientHeight
    p.style.left = 100*Math.min(w-p.offsetWidth,Math.max(0,d.left+dx))/w+'%'
    p.style.top = 100*Math.min(h-p.offsetHeight*.8,Math.max(0,d.top+dy))/h+'%'
    p.style.rotate = Math.max(-6,Math.min(6,dx/32))+'deg'
  } else place((cur===0 && dx>0 || cur===last && dx<0) ? dx*.2 : dx)
})
function release(e) {
  if (!drag || drag.id !== e.pointerId) return
  const d = drag
  drag = null
  if (!d.moved) return
  suppress = true
  post.classList.remove('drag')
  if (d.piece) {
    d.piece.classList.remove('lift')
    d.piece.style.rotate = '0deg'
    return
  }
  const dx = e.clientX-d.x
  if (e.type === 'pointerup' && (Math.abs(dx)>innerWidth*.16 || Math.abs(dx)/(performance.now()-d.time)>.45)) go(cur-Math.sign(dx))
  else place()
}
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
post.addEventListener('click', e => {
  if (suppress && e.detail) {e.preventDefault();e.stopImmediatePropagation()}
  suppress = false
},true)
let lastWheel = 0
post.addEventListener('wheel', e => {
  if (post.classList.contains('expanded') || e.ctrlKey || viewer.open || Math.abs(e.deltaX)+Math.abs(e.deltaY)<3) return
  const pane = e.target.closest('.sheet-scroll')
  if (pane && Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
      (e.deltaY < 0 ? pane.scrollTop > 0 : pane.scrollTop + pane.clientHeight < pane.scrollHeight - 1)) {
    lastWheel = performance.now()
    return
  }
  const now = performance.now(), delta = Math.abs(e.deltaX)>Math.abs(e.deltaY) ? e.deltaX : e.deltaY
  const idle = now-lastWheel
  lastWheel = now
  if (idle>280) go(cur+Math.sign(delta))
},{passive:true})
