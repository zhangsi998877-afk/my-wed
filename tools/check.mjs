import assert from 'node:assert/strict'
import { readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { band, chapters, contact, courses } from '../public/content.js'
import { photos, videos } from '../public/media.js'

const root = fileURLToPath(new URL('../public/', import.meta.url))
const files = new Set()
const asset = path => {
  assert.ok(statSync(join(root, path)).size > 0, path)
  files.add(path)
}
const text = path => readFileSync(join(root, path), 'utf8')
const html = text('index.html')
const intro = text('portfolio.js')
for (const file of ['index.html','mark.svg','robots.txt','sitemap.xml','media.js','content.js',
  'courses.css','courses.js','portfolio.css','portfolio.js','pinyon.woff2','lexend.woff2']) asset(file)
const optimized = key => asset('optimized/' + key + '.webp')
for (const key of ['sky','teacher','teacher-small','sky-small','share']) optimized(key)
assert.ok(!html.includes('sky-lab.png') && !html.includes('portrait-cartoon.png'))
assert.ok(!html.includes('<video') && !html.includes('<audio'))
assert.ok(intro.includes('stripObserver') && intro.includes('if (i === cur)'))
assert.ok(!text('courses.js').includes('courses.map(({id}) => new Audio'))
assert.deepEqual(chapters.map(c => c.id), ['about','showcase','courses','projects','classroom','awards'])
const used = new Set(band)
for (const {id,title,actions,pieces,projects} of chapters) {
  assert.ok(html.includes('href="#' + id + '">' + title + '</a>'))
  const entries = actions?.flatMap(([,album]) => album) || []
  entries.forEach(item => used.add(item))
  for (const [index] of pieces || []) {
    assert.ok(entries.includes(photos[index]), 'missing collage entry ' + index)
    optimized('piece-' + index)
  }
  for (const project of projects || []) {
    assert.equal(new URL(project.url).protocol, 'https:')
    optimized('poster-' + project.id)
    optimized('large-' + project.id)
  }
}
for (const item of band) optimized('strip-' + photos.indexOf(item))
for (const item of used) {
  if (videos.includes(item)) {
    asset(item.src)
    continue
  }
  const index = photos.indexOf(item)
  assert.ok(index >= 0 && item.title)
  optimized('thumb-' + index)
  if (item.src.endsWith('.png')) optimized('app-' + index)
  else asset(item.src)
}
for (const {id} of courses) asset('sounds/' + id + '.mp3')
for (const {src} of contact) asset(src)
assert.equal(videos.length,8)
const strip = [...files].filter(f => f.includes('/strip-'))
const size = file => statSync(join(root,file)).size
const cover = ['index.html','mark.svg','pinyon.woff2','lexend.woff2','content.js','portfolio.js','courses.js',
  'portfolio.css','courses.css','media.js','optimized/sky.webp','optimized/teacher.webp',...strip]
const bytes = cover.reduce((sum, f) => sum + size(f), 0)
assert.ok(bytes < 800000, 'full cover exceeds 800 KB including all strip images')
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify([...files].sort(),null,2))
console.log(files.size,'assets verified, full cover',bytes,'bytes including',strip.length,'thumbnails')
