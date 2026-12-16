const all = s => [...document.querySelectorAll(s)]
const menu = document.querySelector('#menu')
function setMenu(open) {
  menu.setAttribute('aria-expanded',open)
  document.querySelector('nav').classList.toggle('open',open)
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true')
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}})
const studies=all('.study')
const choices=all('.switch button')
function choose(i) {
  choices.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  studies.forEach((el,j)=>el.hidden=i!==j)
}
choices.forEach((el,i)=>el.onclick=()=>choose(i))
choose(0)
const layers=all('.layer')
const captions=['Curated datasets for reporting and AI','Cleaned records with quality checks','Raw records from SQL DNA and ServiceNow']
layers.forEach((el,i)=>el.onclick=()=>{
  layers.forEach(b=>b.setAttribute('aria-pressed',el===b))
  const label=document.createElement('b')
  label.textContent=el.textContent
  document.querySelector('figcaption').replaceChildren(label,captions[i])
})

document.querySelector('#print').onclick=()=>window.print()
