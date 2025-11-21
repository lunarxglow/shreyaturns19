/* starfield, typewriter, music toggle, spark on click, tiny cursor bloom */

document.addEventListener("DOMContentLoaded", () => {
  initStars();
  bindMusicToggle();
  bindSpark();
  runTypewriter();
  bindCursorBloom();
});

/* ---------- STARFIELD ---------- */
function initStars(){
  const container = document.getElementById('starfield');
  if(!container) return;
  const total = Math.round(window.innerWidth/8);
  for(let i=0;i<total;i++){
    const s = document.createElement('div');
    s.className='s';
    const size = Math.random()*2 + 0.6;
    s.style.width = size+'px';
    s.style.height = size+'px';
    s.style.position = 'absolute';
    s.style.left = (Math.random()*100)+'%';
    s.style.top = (Math.random()*100)+'%';
    s.style.opacity = Math.random()*0.9;
    s.style.background = 'radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,255,255,0))';
    s.style.borderRadius = '50%';
    s.style.filter = 'blur('+ (Math.random()*1.6) +'px)';
    s.style.transform = `translateY(${Math.random()*40 - 20}px)`;
    container.appendChild(s);
    const dur = 8000 + Math.random()*12000;
    s.animate([{transform: 'translateY(0px)'}, {transform: `translateY(-${40 + Math.random()*120}px)`}, {transform: 'translateY(0px)'}], {duration: dur, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out', delay: Math.random()*2000});
  }
}

/* ---------- TYPEWRITER (simple reveal) ---------- */
function runTypewriter(){
  const el = document.getElementById('typewriter');
  if(!el) return;
  // reveal gradually
  const text = el.textContent.trim();
  el.textContent = '';
  el.classList.add('show');
  let i = 0;
  function step(){
    if(i < text.length){
      el.textContent += text[i++];
      const pause = (text[i-1] === '.' || text[i-1] === ',' ) ? 25 : 18;
      setTimeout(step, pause + Math.random()*12);
    }
  }
  setTimeout(step, 400);
}

/* ---------- MUSIC TOGGLE ---------- */
function bindMusicToggle(){
  const btn = document.getElementById('musicToggle');
  const bgm = document.getElementById('bgm');
  if(!btn || !bgm) return;
  let playing=false;
  btn.addEventListener('click', ()=>{
    if(!playing){ bgm.play().catch(()=>{}); btn.textContent='Pause music'; playing=true }
    else{ bgm.pause(); btn.textContent='Play music'; playing=false }
  });
}

/* ---------- SPARK ON CLICK ---------- */
function bindSpark(){
  document.addEventListener('click', (e)=>{
    const s = document.createElement('div');
    s.className = 'spark';
    s.style.left = e.pageX + 'px';
    s.style.top = e.pageY + 'px';
    s.style.position = 'absolute';
    s.style.width = '10px';
    s.style.height = '10px';
    s.style.borderRadius = '50%';
    s.style.background = 'radial-gradient(circle, #ffd8ee, rgba(255,200,240,0))';
    s.style.pointerEvents = 'none';
    s.style.opacity = '0.95';
    document.body.appendChild(s);
    s.animate([{transform:'scale(1)',opacity:1},{transform:'scale(4)',opacity:0}],{duration:500,easing:'cubic-bezier(.2,.9,.2,1)'});
    setTimeout(()=> s.remove(),520);
  });
}

/* ---------- CURSOR BLOOM ---------- */
function bindCursorBloom(){
  document.addEventListener('mousemove', (e)=>{
    const b = document.createElement('div');
    b.className = 'bloom';
    b.style.position = 'absolute';
    b.style.left = e.pageX + 'px';
    b.style.top = e.pageY + 'px';
    b.style.width = '18px';
    b.style.height = '18px';
    b.style.borderRadius = '50%';
    b.style.pointerEvents = 'none';
    b.style.background = 'radial-gradient(circle,#ffd8ee, rgba(255,220,240,0))';
    b.style.opacity = '0.65';
    document.body.appendChild(b);
    b.animate([{opacity:0.7, transform:'translate(-50%,-50%) scale(1)'}, {opacity:0, transform:'translate(-50%,-50%) scale(2)'}], {duration:600, easing:'ease-out'});
    setTimeout(()=> b.remove(),620);
  });
}
