const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const motion = document.querySelector('#motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let playing = !reduced.matches, visible = true, time = 0, last = 0, frame, focusX = 0
function render(){
  const w = canvas.width, h = canvas.height
  ctx.clearRect(0,0,w,h)
  ctx.fillStyle = '#1646ef'
  for(let row=0;row<75;row++){
    const z=row/74
    ctx.globalAlpha=.19+.81*z
    ctx.beginPath()
    for(let col=0;col<119;col++){
      const x=col/118, u=x-.5
      const peak=(a,b)=>Math.exp(-a*a*21-b*b*10)
      const y=.44+.48*z-.45*peak(u-.16,z-.35)-.29*peak(u+.25,z-.62)
        +.074*Math.sin(9*x+z*6+time+focusX)*Math.cos(z*4-time*.4)
      const px=w*(.5+u*(.81+.16*z)+.11*(.5-z)),py=h*y
      const r=w*(.0011+.00155*z)
      ctx.moveTo(px+r,py)
      ctx.arc(px,py,r,0,Math.PI*2)
    }
    ctx.fill()
  }
}
function tick(now){
  if(!playing||!visible)return
  if(now-last>48){time+=Math.min(80,now-last)*.00068;last=now;render()}
  frame=requestAnimationFrame(tick)
}
function sync(){
  cancelAnimationFrame(frame)
  motion.textContent=playing?'Pause motion':'Play motion'
  if(playing&&visible)frame=requestAnimationFrame(tick)
}
new ResizeObserver(()=>{
  const scale=Math.min(devicePixelRatio,2)
  canvas.width=canvas.clientWidth*scale
  canvas.height=canvas.clientHeight*scale
  render()
}).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas)
canvas.onpointermove=e=>{if(playing)focusX=e.offsetX/canvas.clientWidth-.5}
motion.hidden=false
motion.onclick=()=>{playing=!playing;sync()}
reduced.onchange=()=>{playing=!reduced.matches;sync()}
const cases=[...document.querySelectorAll('details')]
let opened=[]
window.onbeforeprint=()=>{opened=cases.map(d=>d.open);cases.forEach(d=>{d.removeAttribute('name');d.open=true})}
window.onafterprint=()=>cases.forEach((d,i)=>{d.open=opened[i];d.setAttribute('name','project')})
document.querySelector('#print').onclick=()=>window.print()
