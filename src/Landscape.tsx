import {useEffect, useRef} from 'react'

export type LandscapeProps = {
  variant?: 'hero' | 'closing'
  src?: string
  alt?: string
  position?: string
}

/** Supports real photography via `src`, or falls back to seeded canvas artwork. */
export function Landscape({variant='hero', src, alt='', position}: LandscapeProps) {
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    if(src) return
    const el=ref.current
    if(!el) return
    let frame=0
    const observer=new ResizeObserver(()=>{
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(()=>paint(el,variant==='closing'))
    })
    observer.observe(el)
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
  },[variant,src])
  if(src){
    return <img
      src={src}
      alt={alt}
      aria-hidden={!alt}
      loading={variant==='hero'?'eager':'lazy'}
      fetchPriority={variant==='hero'?'high':undefined}
      style={position?{objectPosition:position}:undefined}
    />
  }
  return <canvas ref={ref} aria-hidden/>
}

function paint(el:HTMLCanvasElement,closing:boolean){
  const ctx=el.getContext('2d',{alpha:false})
  if(!ctx || !el.clientWidth || !el.clientHeight) return
  const d=Math.min(devicePixelRatio,1.6,2100/el.clientWidth)
  const w=el.width=Math.floor(el.clientWidth*d), h=el.height=Math.floor(el.clientHeight*d)
  const mobile=el.clientWidth<720
  const base=closing?h*.88:mobile?h*.63:h*.57
  const css=getComputedStyle(el)
  const [deep,sky,glow,horizon]=['deep','sky','glow','horizon'].map(k=>css.getPropertyValue('--'+k).trim())
  let seed=281
  const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  function mix(a:string,b:string,t:number){
    const rgb=[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t))
    return 'rgb('+rgb.join(',')+')'
  }
  const bg=ctx.createLinearGradient(0,0,0,base*1.2)
  const colors=[deep,mix(deep,sky,.45),sky,mix(sky,glow,.51),glow,horizon]
  colors.forEach((c,i)=>bg.addColorStop([0,.25,.55,.71,.84,1][i],c))
  ctx.fillStyle=bg
  ctx.fillRect(0,0,w,h)
  const haze=ctx.createRadialGradient(w*.78,base*.94,0,w*.78,base*.94,w*.56)
  haze.addColorStop(0,horizon+'c0')
  haze.addColorStop(.55,glow+'00')
  haze.addColorStop(1,sky+'22')
  ctx.fillStyle=haze
  ctx.fillRect(0,0,w,h)
  const shade=ctx.createRadialGradient(w*.5,base*.63,1,w*.5,base*.63,Math.max(w*.39,base*.6))
  shade.addColorStop(0,deep+'a0')
  shade.addColorStop(1,deep+'00')
  ctx.fillStyle=shade
  ctx.fillRect(0,0,w,h)
  for(let i=0;i<95;i++){
    ctx.globalAlpha=random()*.52+.05
    ctx.fillStyle='white'
    ctx.beginPath()
    ctx.arc(w*random(),base*random()*.67,d*(.25+random()*.6),0,Math.PI*2)
    ctx.fill()
  }
  ctx.globalAlpha=1
  const waves=Array.from({length:8},()=>Array.from({length:960},()=>random()-.5))
  function noise(x:number,level:number){
    const k=Math.floor(x),t=x-k
    return waves[level][k]*(1-t)+waves[level][k+1]*t
  }
  const mountains=[mix(glow,sky,.35),mix(glow,deep,.48),mix(sky,glow,.32),mix(sky,deep,.38),mix(sky,deep,.64),mix(sky,deep,.83),deep]
  mountains.forEach((color,i)=>{
    const mid=[.91,.99,1.04,1.1,1.22,1.28,1.46][i],edge=[.7,.76,.86,.92,1.02,1.17,1.34][i]
    const layer=ctx.createLinearGradient(0,base*edge,0,base*(edge+.32))
    layer.addColorStop(0,color)
    layer.addColorStop(1,i<4?mix(glow,sky,.66):deep)
    ctx.fillStyle=layer
    ctx.beginPath()
    ctx.moveTo(0,h)
    for(let x=0;x<=w;x++){
      const f=x/w,u=1-Math.pow(Math.abs(f-.5)*2,1.35)
      let y=edge+(mid-edge)*u+(mobile?.085:0)
      for(let j=0;j<8;j++)y+=noise(f*5*2**j+i*42,j)*.112*.54**j
      ctx.lineTo(x,y*base-random()*(i>2?4:1)*d)
    }
    ctx.lineTo(w,h)
    ctx.closePath()
    ctx.fill()
  })
  const im=ctx.getImageData(0,0,w,h),p=im.data
  for(let j=0;j<p.length;j+=4){
    const grain=(random()-.5)*12
    p[j]+=grain;p[j+1]+=grain;p[j+2]+=grain
  }
  ctx.putImageData(im,0,0)
}
