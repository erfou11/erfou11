import {readFile,writeFile} from 'node:fs/promises'
import {strict as assert} from 'node:assert'
const account='erfou11'
const root=new URL('../', import.meta.url)
const file=name=>new URL(name, root)
const add=nums=>nums.reduce((a,b)=>a+b,0)
const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const svg=(w,h,title,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'PingFang SC','Microsoft YaHei',sans-serif"><title>${xml(title)}</title>${body}</svg>\n`
const text=(x,y,value,size,fill,weight=500,anchor='start')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" fill="${fill}">${xml(value)}</text>`
const rect=(x,y,w,h,r,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`
const dayOf=d=>new Date(d+'T00:00:00Z').getUTCDay()
function snapshot(html,repos) {
  // Match the public calendar's accessible labels to its cells by id, not DOM order.
  const tips=new Map([...html.matchAll(/<tool-tip\b[^>]*for="([^"]+)"[^>]*>\s*([\d,]+|No) contributions? on /gi)].map(([,id,c])=>[id,c==='No'?0:Number(c.replaceAll(',',''))]))
  const days=[...html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d\d-\d\d)"[^>]*>/g)].map(([tag,date])=>{
    const id=tag.match(/\bid="([^"]+)"/)[1]
    const level=Number(tag.match(/data-level="([0-4])"/)[1])
    const count=tips.get(id)
    assert(Number.isInteger(count) && (count>0)===(level>0),'Missing calendar data')
    return {date,count,level}
  }).sort((a,b)=>a.date.localeCompare(b.date))
  assert(days.length>=365 && days.length<=366,'Expected a full calendar year')
  days.slice(1).forEach(({date},i)=>assert.equal(Date.parse(date)-Date.parse(days[i].date),86400000))
  const total=add(days.map(d=>d.count))
  assert.equal(total,Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/i)[1].replaceAll(',','')))
  const languages={}
  for (const {fork,langs} of repos) if (!fork) for (const [lang,bytes] of Object.entries(langs)) {
    assert(Number.isSafeInteger(bytes) && bytes>=0)
    languages[lang]=(languages[lang]||0)+bytes
  }
  const start=days[0].date,end=days.at(-1).date
  return {start,end,total,publicRepos:repos.length,languages,active:days.filter(x=>x.count)}
}
async function refresh() {
  // Only anonymous GET requests. No login, tokens, repository writes or scheduled tasks.
  const get=async url=>{
    const res=await fetch(url,{headers:{'Accept-Language':'en-US','User-Agent':'profile-preview'},signal:AbortSignal.timeout(20000)})
    if(!res.ok) throw Error(`${res.status} ${url}`)
    return res
  }
  const html=await (await get(`https://github.com/users/${account}/contributions`)).text()
  const repos=[]
  for(let page=1;;page++){
    const batch=await (await get(`https://api.github.com/users/${account}/repos?type=owner&per_page=100&page=${page}`)).json()
    for(const r of batch) if(r.owner.login===account&&!r.private){
      const langs=r.fork?{}:await (await get(`https://api.github.com/repos/${account}/${encodeURIComponent(r.name)}/languages`)).json()
      repos.push({fork:r.fork,langs})
    }
    if(batch.length<100)break
  }
  return snapshot(html,repos)
}

function cards(s,en) {
  const cream='#fff5db',mint='#91efc7',ink='#10243d',muted='#a9c1d8',orange='#ff915a'
  const base=`<rect x=".5" y=".5" width="389" height="189" rx="14" fill="${ink}" stroke="#32516a"/>`
  const title=(label,note,icon)=>base+`<g transform="translate(19 17)" stroke="${mint}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">${icon}</g>`+text(47,33,label,17,cream,700)+ text(371,32,note,11.5,muted,500,'end')
  const monthKey=date=>date.slice(0,7)
  const months=new Map()
  for(let t=Date.parse(s.start);t<=Date.parse(s.end);t+=86400000)months.set(monthKey(new Date(t).toISOString()),0)
  for(const d of s.active)months.set(monthKey(d.date),months.get(monthKey(d.date))+d.count)
  const max=Math.max(...months.values(),1)
  const hist=[...months].map(([key,count],i)=>{
    const w=352/months.size,x=19+i*w,h=count?Math.max(3,Math.round(count/max*37)):2
    const l=new Date(key+'-01T00:00Z').toLocaleString('en-US',{month:'short',timeZone:'UTC'})
    return `<g><title>${key} · ${count}</title>${rect(x+3,155-h,w-6,h,Math.min(h/2,3),count===0?'#3d566e':count===max?orange:mint)}${text(x+w/2,173,en?l:Number(key.slice(5))+'月',10,muted,500,'middle')}</g>`
  }).join('')
  const stats=[s.publicRepos,s.total,s.active.length].map((v,i)=>{
    const x=21+i*121
    return (i?rect(x-14,57,1,45,0,'#35516a'):'')+text(x,79,v,29,i===1?mint:cream,700)+text(x,101,(en?['Public repos','Contributions','Active days']:['公开仓库','贡献次数','活跃天数'])[i],12.5,muted)
  }).join('')
  const left=title(en?'GitHub activity':'GitHub 活动',s.start+' – '+s.end,'<path d="M0 10h5l3-8 5 16 3-8h4"/>')+stats+hist
  const langs=Object.entries(s.languages).filter(([,value])=>value>0).sort((a,b)=>b[1]-a[1])
  const total=add(langs.map(([,n])=>n))
  const list=langs.length>4?[...langs.slice(0,3),[en?'Other':'其他',add(langs.slice(3).map(([,n])=>n))]]:langs
  let pos=0, arc='',legend=''
  const radius=49, circumference=2*Math.PI*radius, cx=85,cy=113
  list.forEach(([lang,bytes],i)=>{
    const share=bytes/total
    const color=['#72c2fc',orange,mint,'#d3b3fe'][i]
    arc+=`<circle cx="${cx}" cy="${cy}" r="${radius}" stroke="${color}" stroke-width="13" fill="none" stroke-dasharray="${share*circumference} ${circumference}" stroke-dashoffset="${-pos*circumference}" transform="rotate(-90 ${cx} ${cy})"/>`
    pos+=share
    const y=cy+5+(i-(list.length-1)/2)*30
    legend+=`<circle cx="168" cy="${y-4.5}" r="5" fill="${color}"/>`+text(182,y,lang,14,cream,600)+text(369,y,share<.0001?'<0.01%':(share*100).toFixed(2)+'%',14,color,600,'end')
  })
  const right=title(en?'Languages':'代码语言',en?'By bytes · No forks':'按字节统计 · 不含 Fork','<path d="m6 4-5 6 5 6M14 4l5 6-5 6M12 2 8 18"/>')+arc+text(cx,115,langs.length,30,cream,700,'middle')+text(cx,135,en?'languages':'种语言',12,muted,500,'middle')+legend
  return [svg(390,190,(en?'Public repos, contributions, active days':'公开仓库、贡献次数、活跃天数')+` · ${s.publicRepos}, ${s.total}, ${s.active.length}`,left),svg(390,190,langs.map(([k,v])=>k+' '+(100*v/total).toFixed(2)+'%').join(' · '),right)]
}
function typing(en){
  const lines=en?["Hi, I'm erfou11.","I build AI agents in Python.","I work on retrieval."]:['嗨，我是 erfou11。','我在写会查资料的 Agent。','也在教它说「查不到」。']
  const colors=['#19a188','#198bc6','#e47539']
  const secs=4.8,cycle=Number((secs*lines.length).toFixed(1))
  const at=n=>(n/cycle*100).toFixed(4)+'%'
  let nodes='',key='',cursor=''
  const start=32, widths=[]
  lines.forEach((line,i)=>{
    const letters=Array.from(line), t=i*secs, delay=Math.min(.113,1.94/letters.length)
    let x=start
    cursor+=`${at(t)}{transform:translateX(${x}px)}`
    letters.forEach((letter,j)=>{
      const begin=t+.07+j*delay,end=t+4.49-(letters.length-1-j)*.029
      const name=`l${i}c${j}`,next=x+(letter.charCodeAt(0)<=127?14.5:24)
      key+=`@keyframes ${name}{0%,100%{opacity:0}${at(begin)},${at(end-.001)}{opacity:1}${at(end)}{opacity:0}}#${name}{animation:${name} ${cycle}s steps(1,end) infinite}`
      cursor+=`${at(begin)}{transform:translateX(${next}px)}${at(end)}{transform:translateX(${x}px)}`
      if(letter!==' ')nodes+=`<text id="${name}" x="${x}" y="29" fill="${colors[i]}" opacity="${i===0?1:0}">${xml(letter)}</text>`
      x=next
    })
    widths.push(x)
  })
  const width=Math.ceil(Math.max(...widths))+20
  return svg(width,40,lines.join(' '),`<style>@media (prefers-reduced-motion:no-preference){${key}@keyframes move{${cursor}100%{transform:translateX(${start}px)}}#move{animation:move ${cycle}s steps(1,end) infinite}@keyframes blink{50%{opacity:0}}#blink{animation:blink 1s steps(1,end) infinite}}</style><path d="m4 10 11 10-11 10" stroke="#f57c43" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g font-family="ui-monospace,Menlo,Consolas,'Liberation Mono','PingFang SC',monospace" font-size="24" font-weight="700">${nodes}</g><g id="move" transform="translate(${widths[0]} 0)"><g id="blink">${rect(1,7,11,26,1,'#f57c43')}</g></g>`)
}

function snake(s){
  const first=Date.parse(s.start),last=Date.parse(s.end),count=(last-first)/86400000+1
  const d0=dayOf(s.start),cols=Math.ceil((count+d0)/7)
  const key=([x,y])=>x*7+y,point=d=>[Math.floor((d+d0)/7),(d+d0)%7]
  const food=new Map(s.active.map(d=>[key(point((Date.parse(d.date)-first)/86400000)),d]))
  const eaten=new Map(), path=[[0,3]]
  const directions=[[1,0],[0,-1],[0,1],[-1,0]]
  // Choose a nearby lit day without crossing the moving tail.
  function route(target){
    const queue=[[path.at(-1)]], visited=new Set([key(path.at(-1))])
    for(let i=0;i<queue.length;i++){
      const trail=queue[i],[x,y]=trail.at(-1)
      if(target(key([x,y])))return trail.slice(1)
      for(const [dx,dy] of directions){
        const next=[x+dx,y+dy],k=key(next)
        if(next[0]<0||next[0]>=cols||next[1]<0||next[1]>=7||visited.has(k))continue
        if(trail.length<7&&path.slice(trail.length-7).some(p=>key(p)===k))continue
        visited.add(k)
        queue.push([...trail,next])
      }
    }
    throw Error('No free path to the next active day')
  }
  if(food.has(key(path[0])))eaten.set(key(path[0]),0)
  while(eaten.size<food.size){
    const west=Math.min(...[...food.keys()].filter(k=>!eaten.has(k)).map(k=>Math.floor(k/7)))
    const trip=route(k=>food.has(k)&&!eaten.has(k)&&Math.floor(k/7)<=west+2)
    for(const p of trip){
      path.push(p)
      const k=key(p)
      if(food.has(k)&&!eaten.has(k))eaten.set(k,path.length-1)
    }

  }
  path.push(...route(k=>Math.floor(k/7)===cols-1))
  for(let x=cols;x<=cols+8;x++) path.push([x,path.at(-1)[1]])
  for(let i=1;i<path.length;i++){
    const [x,y]=path[i], [a,b]=path[i-1]
    assert.equal(Math.abs(x-a)+Math.abs(y-b),1)
    assert(!path.slice(Math.max(0,i-6),i).some(p=>key(p)===key(path[i])))
  }
  assert.equal(eaten.size,s.active.length)
  const cell=742/cols, ox=21+cell/2,oy=41
  const X=x=>+(ox+x*cell).toFixed(2),Y=y=>oy+y*14
  const blank='#233e59',colors=[blank,'#327e73','#3ab495','#78e7b7','#d3ffae']
  const steps=path.length+15, duration=(steps*.145).toFixed(2)+'s'
  const pct=n=>(n/steps*100).toFixed(3)+'%'
  let grid='',labels='',style='',body='',meter=''
  let previousMonth=-5,seen=null
  for(let i=0;i<count;i++){
    const [x,y]=point(i),k=key([x,y])
    const d=new Date(first+i*86400000),month=d.getUTCMonth()
    if(month!==seen && x-previousMonth>=2 && x<cols-1){
      labels+=text(X(x)-5,22,d.toLocaleString('en-US',{month:'short',timeZone:'UTC'}),11.5,'#b0cadf')
      previousMonth=x
      seen=month
    }
    const stamp=d.toISOString().slice(0,10)
    const lit=food.get(k),at=eaten.get(k)
    grid+=rect(X(x)-5.6,Y(y)-5.6,11.2,11.2,2.4,blank)
    if(lit){
      const color=colors[lit.level],p=pct(at+1.4)
      style+=`@keyframes eat${k}{0%{opacity:1}${pct(at+1.13)}{opacity:1}${p},94%{opacity:0}99%,100%{opacity:1}}#e${k}{animation:eat${k} ${duration} linear infinite}`
      grid+=`<g id="e${k}"><title>${stamp} · ${lit.count}</title>${rect(X(x)-5.6,Y(y)-5.6,11.2,11.2,2.4,color)}</g>`
    }
  }
  const hues=['#ff7738','#ff9346','#ffae56','#ffc168','#ffcf7a','#ffda96','#ffedc3']
  const coords=(n)=>n<0?[n,3]:path[Math.min(n,path.length-1)]
  const move=([x,y])=>`translate(${X(x)}px,${Y(y)}px)`
  for(let j=hues.length-1;j>=0;j--){
    let keys=''
    for(let i=0;i<=path.length;i++)keys+=`${pct(i+1)}{transform:${move(coords(i-j))}}`
    style+=`@keyframes crawl${j}{0%{transform:${move(coords(-j))}}${keys}100%{transform:${move(coords(path.length-1-j))}}}#seg${j}{animation:crawl${j} ${duration} linear infinite}`
    const w=j===0?15:13.5-j*.63
    const eyes='<g id="eyes"><circle cx="3.1" cy="-3" r="2.05" fill="#fff8e1"/><circle cx="3.1" cy="3" r="2.05" fill="#fff8e1"/><circle cx="3.7" cy="-3" r="1.12" fill="#152338"/><circle cx="3.7" cy="3" r="1.12" fill="#152338"/></g>'
    body+=`<g id="seg${j}" transform="translate(${X(8-j)} ${Y(3)})">${rect(-w/2,-w/2,w,w,j===0?5:3.7,hues[j])}${j===0?eyes:''}</g>`
  }
  let look=''
  for(let i=0;i<path.length-1;i++){
    const [x,y]=path[i],[a,b]=path[i+1]
    look+=`${pct(i+1)}{transform:rotate(${Math.round(Math.atan2(b-y,a-x)*180/Math.PI)}deg)}`
  }
  style+=`@keyframes look{${look}}#eyes{animation:look ${duration} steps(1,end) infinite}`
  let cursor=21
  for(const [k,t] of eaten){
    const item=food.get(k),w=742*item.count/s.total
    meter+=`<g id="m${k}" opacity="0">${rect(cursor,142,w-.8,4,1.7,colors[item.level])}</g>`
    style+=`@keyframes bag${k}{0%,${pct(t+.8)}{opacity:0}${pct(t+1.7)},93%{opacity:1}98%,100%{opacity:0}}#m${k}{animation:bag${k} ${duration} linear infinite}`
    cursor+=w
  }
  console.log(`Snake: ${food.size} days, ${path.length} moves, ${duration} per loop`)
  return svg(784,161,'erfou11 · '+s.start+' – '+s.end+' · GitHub contribution snake',`<style>@media (prefers-reduced-motion:no-preference){${style}}</style><defs><clipPath id="board"><rect x="19" y="30" width="746" height="100"/></clipPath></defs><rect x=".5" y=".5" width="783" height="160" rx="14" fill="#10243d" stroke="#32516a"/>${labels}${grid}${rect(21,142,742,4,2,blank)}${meter}<g clip-path="url(#board)">${body}</g>`)
}


// Run from the profile repository with Node 20+.
// node scripts/render-profile.mjs             rebuild locally
// node scripts/render-profile.mjs --refresh   fetch the latest public snapshot first
const online=process.argv.includes('--refresh')
const saved=file('scripts/snapshot.json')
const data=online?await refresh():JSON.parse(await readFile(saved,'utf8'))
assert.equal(data.total,add(data.active.map(d=>d.count)))
const assets={'snake.svg':snake(data)}
for(const lang of ['zh','en']){
  const [activity,languages]=cards(data,lang==='en')
  assets['activity-'+lang+'.svg']=activity
  assets['languages-'+lang+'.svg']=languages
  assets['typing-'+lang+'.svg']=typing(lang==='en')
}
for(const [name,asset] of Object.entries(assets))await writeFile(file('assets/'+name),asset)
if(online) await writeFile(saved,JSON.stringify(data,null,2)+'\n')

