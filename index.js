/* ===== snow canvas (fine particles) ===== */
(function(){
  const canvas = document.getElementById('snow-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  const flakes = [];
  // Ajuste en el cálculo de partículas para un rendimiento más estable
  const particleDensity = 120000;
  const numParticles = Math.round((w * h) / particleDensity) + 500;

  function makeFlake(){
    return {
      x: Math.random()*w,
      y: Math.random()*h,
      r: 0.6 + Math.random()*3.2,
      vx: (Math.random()-0.5)*0.6,
      vy: 0.3 + Math.random()*0.9,
      alpha: 0.08 + Math.random()*0.38,
      sway: Math.random()*2 + 1
    };
  }
  for(let i=0;i<numParticles;i++) flakes.push(makeFlake());

  function draw(){
    ctx.clearRect(0,0,w,h);
    for(let f of flakes){
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.fillStyle = '#fff';
      ctx.arc(f.x,f.y,f.r,0,Math.PI*2);
      ctx.fill();
      f.x += f.vx + Math.sin((f.y + performance.now()/1000)/f.sway);
      f.y += f.vy;
      if(f.y > h + 20){ f.y = -20; f.x = Math.random()*w; }
      if(f.x > w + 40) f.x = -40;
      if(f.x < -40) f.x = w + 40;
    }
    requestAnimationFrame(draw);
  }
  draw();
  
  // Mantiene el canvas ajustado a la ventana incluso si no hay scroll global
  addEventListener('resize', ()=>{ w = canvas.width = innerWidth; h = canvas.height = innerHeight; });
})();

/* ===== countdown (31 Jan 2026 15:00 local) ===== */
(function(){
  const eventDate = new Date('January 31, 2026 15:00:00').getTime();
  const els = {
    dias: document.getElementById('dias'),
    horas: document.getElementById('horas'),
    minutos: document.getElementById('minutos'),
    segundos: document.getElementById('segundos')
  };
  function pad(n){ return String(n).padStart(2,'0') }
  function update(){
    const now = Date.now();
    let d = eventDate - now;
    if(d <= 0){
      els.dias.textContent = '00'; els.horas.textContent = '00'; els.minutos.textContent = '00'; els.segundos.textContent = '00';
      return;
    }
    const days = Math.floor(d / (1000*60*60*24)); d -= days*(1000*60*60*24);
    const hours = Math.floor(d / (1000*60*60)); d -= hours*(1000*60*60);
    const mins = Math.floor(d / (1000*60)); d -= mins*(1000*60);
    const secs = Math.floor(d / 1000);
    els.dias.textContent = days;
    els.horas.textContent = pad(hours);
    els.minutos.textContent = pad(mins);
    els.segundos.textContent = pad(secs);
  }
  update(); setInterval(update,1000);
})();

/* ===== gallery fade+slide + thumbs ===== */
(function(){
  const slides = document.getElementById('slides');
  const slideCount = slides ? slides.children.length : 0;
  const thumbs = Array.from(document.querySelectorAll('.thumb'));
  let index = 0;
  function go(i){
    index = (i + slideCount) % slideCount;
    slides.style.transform = `translateX(-${index*100}%)`;
    thumbs.forEach(t=>t.classList.remove('active'));
    if(thumbs[index]) thumbs[index].classList.add('active');
  }
  thumbs.forEach(t=> t.addEventListener('click', ()=> go(Number(t.dataset.index)) ));
  go(0);
  let autoplay = setInterval(()=> go(index+1), 4200);
  const sliderEl = document.querySelector('.slider');
  sliderEl && sliderEl.addEventListener('mouseenter', ()=> clearInterval(autoplay));
  sliderEl && sliderEl.addEventListener('mouseleave', ()=> autoplay = setInterval(()=> go(index+1), 4200));
  // clicking thumb sets main photo
  document.querySelectorAll('.thumb img').forEach((ti, i)=> ti.addEventListener('click', ()=> {
    const slideImg = document.querySelectorAll('.slide img')[i];
    if(slideImg && document.getElementById('mainPhoto')) document.getElementById('mainPhoto').src = slideImg.src;
  }));
})();

/* ===== modal & WhatsApp interactions ===== */
(function(){
  const modalBack = document.getElementById('modalBack');
  const openRSVP = document.getElementById('openRSVP');
  const closeModal = document.getElementById('closeModal');
  const sendRSVP = document.getElementById('sendRSVP');
  const waBtn = document.getElementById('waBtn');
  const number = '5620115347'; // Número de WhatsApp

  function openModal(){
    modalBack.style.display = 'flex';
    modalBack.setAttribute('aria-hidden','false');
    // Para mejorar accesibilidad: enfocar el primer campo del modal
    setTimeout(()=> document.getElementById('rsvpName').focus(), 120);
  }
  function close(){
    modalBack.style.display = 'none';
    modalBack.setAttribute('aria-hidden','true');
  }

  openRSVP && openRSVP.addEventListener('click', openModal);
  closeModal && closeModal.addEventListener('click', close);
  modalBack && modalBack.addEventListener('click', (e)=> { if(e.target === modalBack) close(); });
  document.addEventListener('keydown', (e)=> { if(e.key === 'Escape') close(); });

  sendRSVP && sendRSVP.addEventListener('click', ()=> {
    const nombre = document.getElementById('rsvpName').value || 'Invitado(a) sin nombre';
    const resp = document.getElementById('rsvpSelect').value;
    const comentario = document.getElementById('rsvpMsg').value || 'Sin comentario.';
    
    let mensaje = `¡Hola! Soy ${nombre}. Mi confirmación de asistencia para la presentación de Renata es: ${resp}.`;
    if (comentario !== 'Sin comentario.') {
        mensaje += `\n\nComentario:\n"${comentario}"`;
    }

    const mensajeEncoded = encodeURIComponent(mensaje);
    window.open(`https://wa.me/${number}?text=${mensajeEncoded}`, '_blank');
    
    // Mejor práctica: cerrar el modal después de intentar abrir WhatsApp
    close();
  });

  waBtn && waBtn.addEventListener('click', ()=> {
    const mensaje = encodeURIComponent('¡Hola! Me gustaría confirmar mi asistencia a la Presentación de Renata.');
    window.open(`https://wa.me/${number}?text=${mensaje}`, '_blank');
  });

  // El elemento waLink ya no existe en el HTML mejorado, se eliminó esta función.
})();

/* ===== music toggle & autoplay (mejorado) ===== */
/* ===== CASTILLO → ACTIVAR SONIDO ===== */
(function(){
  const intro = document.getElementById('intro');
  const audio = document.getElementById('bgMusic');
  const toggle = document.getElementById('musicToggle');
  const wrap = document.querySelector('.wrap');

  if(!intro || !audio) return;

  audio.volume = 0.6;
  audio.muted = false;

  intro.addEventListener('click', () => {
    audio.play().then(() => {
      // ocultar intro
      intro.style.opacity = '0';
      intro.style.pointerEvents = 'none';

      setTimeout(() => {
        intro.remove();
        wrap.style.opacity = '1';
      }, 600);

      toggle.textContent = '♪';
      toggle.setAttribute('aria-pressed','true');
    }).catch(()=>{});
  });

  // botón solo mute / unmute
  let muted = false;
  toggle.addEventListener('click', () => {
    muted = !muted;
    audio.muted = muted;
    toggle.textContent = muted ? '♫' : '♪';
    toggle.setAttribute('aria-pressed', String(!muted));
  });

})();

/* ===== keyboard focus for thumbs ===== */
(function(){
  document.querySelectorAll('.thumb').forEach((t, i) => {
    t.setAttribute('tabindex','0');
    t.addEventListener('keydown', (e) => { if(e.key === 'Enter' || e.key === ' ') t.click(); });
  });
})();

/* =========================
   STOP MUSIC WHEN USER LEAVES
   ========================= */
(function(){
  const audio = document.getElementById('bgMusic');
  if(!audio) return;

  // 1️⃣ Cuando el usuario cambia de pestaña o app
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      audio.pause();
    }
  });

  // 2️⃣ Cuando el usuario cierra la pestaña / navegador
  window.addEventListener('pagehide', () => {
    audio.pause();
  });

  // 3️⃣ Fallback extra (navegadores antiguos)
  window.addEventListener('beforeunload', () => {
    audio.pause();
  });

})();




