// Run from the repository root. Sharp is only needed when regenerating assets.
import {createRequire} from 'node:module'
import {mkdir,writeFile} from 'node:fs/promises'
import {photos} from '../public/media.js'
import {chapters, band} from '../public/content.js'

const sharp=createRequire(import.meta.url)('sharp')
const out='public/optimized'
await mkdir(out,{recursive:true})
const totals={}
async function image(src,key,w,h,quality=82,fit='inside'){
  const name=key.split('-')[0]
  const info=await sharp('public/'+src).rotate().resize({width:w,height:h,fit,withoutEnlargement:true})
    .webp({quality,effort:5,smartSubsample:true}).toFile(out+'/'+key+'.webp')
  totals[name]=(totals[name]||0)+info.size
}
await image('sky-lab.png','sky',2172,724,84)
await image('sky-lab.png','sky-small',1440,480,82)
await image('portrait.png','teacher',1087,1447,88)
await image('portrait.png','teacher-small',720,960,86)
const collage=new Set(chapters.flatMap(c=>c.pieces?.map(([id])=>id)??[]))
const albums=new Set(chapters.flatMap(c=>c.actions?.flatMap(([,items])=>items)??[]))
for(const [i,photo] of photos.entries()){
  if(!albums.has(photo)&&!band.includes(photo))continue
  await image(photo.src,'thumb-'+i,176,176,77,'cover')
  if(band.includes(photo))await image(photo.src,'strip-'+i,410,312,79,'cover')
  if(collage.has(i))await image(photo.src,'piece-'+i,870,940,85)
  if(/\.png$/i.test(photo.src))await image(photo.src,'app-'+i,1920,1600,91)
}
for(const {poster,id} of chapters.find(c=>c.projects).projects){
  await image(poster,'poster-'+id,840,420,85)
  await image(poster,'large-'+id,1774,887,90)
}
await image('portrait-original.jpg','share',1000,1200,86)
console.log(totals)
