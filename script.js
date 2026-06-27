(function(){
'use strict';

/* ── LOADER ─────────────────────────────────── */
window.addEventListener('load',function(){
  var loader=document.getElementById('loader');
  setTimeout(function(){
    loader.classList.add('hidden');
    document.querySelector('.hero').classList.add('loaded');
  },1400);
});

/* ── HEADER ──────────────────────────────────── */
var header=document.getElementById('header');
function updateHeader(){
  if(window.scrollY>60){
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}
window.addEventListener('scroll',updateHeader,{passive:true});
updateHeader();

/* ── MOBILE MENU ─────────────────────────────── */
var hamburger=document.getElementById('hamburger');
var mobileMenu=document.getElementById('mobileMenu');
var mobileOverlay=document.getElementById('mobileOverlay');
var mobileClose=document.getElementById('mobileClose');
var mobileLinks=document.querySelectorAll('.mobile-link');

function openMenu(){
  hamburger.classList.add('active');
  mobileMenu.classList.add('active');
  mobileOverlay.classList.add('active');
  mobileOverlay.style.display='block';
  hamburger.setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
}
function closeMenu(){
  hamburger.classList.remove('active');
  mobileMenu.classList.remove('active');
  mobileOverlay.classList.remove('active');
  hamburger.setAttribute('aria-expanded','false');
  document.body.style.overflow='';
  setTimeout(function(){mobileOverlay.style.display='';},400);
}
hamburger.addEventListener('click',openMenu);
mobileClose.addEventListener('click',closeMenu);
mobileOverlay.addEventListener('click',closeMenu);
mobileLinks.forEach(function(link){
  link.addEventListener('click',closeMenu);
});

/* ── SMOOTH SCROLL ───────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
  anchor.addEventListener('click',function(e){
    var target=document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      var offset=80;
      var top=target.getBoundingClientRect().top+window.pageYOffset-offset;
      window.scrollTo({top:top,behavior:'smooth'});
    }
  });
});

/* ── REVEAL ON SCROLL ────────────────────────── */
var revealElements=document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
var revealObs=new IntersectionObserver(function(entries){
  entries.forEach(function(entry){
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
    }
  });
},{threshold:0.12,rootMargin:'0px 0px -40px 0px'});
revealElements.forEach(function(el){revealObs.observe(el);});

/* ── COUNTERS ────────────────────────────────── */
var counters=document.querySelectorAll('.number-value');
var counterDone=false;
var counterObs=new IntersectionObserver(function(entries){
  if(entries[0].isIntersecting && !counterDone){
    counterDone=true;
    counters.forEach(function(counter){
      var target=parseInt(counter.getAttribute('data-target'));
      var duration=1800;
      var step=target/duration*16;
      var current=0;
      var timer=setInterval(function(){
        current+=step;
        if(current>=target){
          current=target;
          clearInterval(timer);
        }
        counter.textContent=Math.floor(current);
      },16);
    });
  }
},{threshold:0.4});
var numbersSection=document.querySelector('.numbers');
if(numbersSection) counterObs.observe(numbersSection);

/* ── MENU FILTER ─────────────────────────────── */
var menuFilters=document.querySelectorAll('.menu-filter');
var menuCards=document.querySelectorAll('.menu-card');
menuFilters.forEach(function(btn){
  btn.addEventListener('click',function(){
    menuFilters.forEach(function(b){b.classList.remove('active');});
    btn.classList.add('active');
    var filter=btn.getAttribute('data-filter');
    menuCards.forEach(function(card){
      if(filter==='all' || card.getAttribute('data-category')===filter){
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ── GALLERY CAROUSEL ────────────────────────── */
var galleryTrack=document.getElementById('galleryTrack');
var galleryPrev=document.getElementById('galleryPrev');
var galleryNext=document.getElementById('galleryNext');
var galleryItems=document.querySelectorAll('.gallery-item');
var galleryIndex=0;
var galleryCount=galleryItems.length;
var galleryAutoTimer;

function getGalleryItemWidth(){
  if(!galleryItems[0]) return 380+16;
  return galleryItems[0].offsetWidth+16;
}
function getGalleryVisible(){
  var w=window.innerWidth;
  if(w<640) return 1;
  if(w<900) return 2;
  return 3;
}
function updateGallery(){
  var maxIndex=Math.max(0, galleryCount - getGalleryVisible());
  if(galleryIndex>maxIndex) galleryIndex=maxIndex;
  var offset=galleryIndex*getGalleryItemWidth();
  galleryTrack.style.transform='translateX(-'+offset+'px)';
}
function galleryGoNext(){
  var maxIndex=Math.max(0, galleryCount - getGalleryVisible());
  galleryIndex=galleryIndex>=maxIndex?0:galleryIndex+1;
  updateGallery();
}
function galleryGoPrev(){
  var maxIndex=Math.max(0, galleryCount - getGalleryVisible());
  galleryIndex=galleryIndex<=0?maxIndex:galleryIndex-1;
  updateGallery();
}
galleryNext.addEventListener('click',function(){galleryGoNext();resetGalleryAuto();});
galleryPrev.addEventListener('click',function(){galleryGoPrev();resetGalleryAuto();});

function startGalleryAuto(){galleryAutoTimer=setInterval(galleryGoNext,3500);}
function resetGalleryAuto(){clearInterval(galleryAutoTimer);startGalleryAuto();}
startGalleryAuto();

var touchStartX=0;
if(galleryTrack){
  galleryTrack.addEventListener('touchstart',function(e){touchStartX=e.touches[0].clientX;},{passive:true});
  galleryTrack.addEventListener('touchend',function(e){
    var diff=touchStartX-e.changedTouches[0].clientX;
    if(Math.abs(diff)>40){diff>0?galleryGoNext():galleryGoPrev();resetGalleryAuto();}
  },{passive:true});
}
window.addEventListener('resize',updateGallery,{passive:true});

/* ── LIGHTBOX ────────────────────────────────── */
var lightbox=document.getElementById('lightbox');
var lightboxImg=document.getElementById('lightboxImg');
var lightboxImages=[
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=90',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=90',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=90',
  'https://images.unsplash.com/photo-1600565193348-f74bd3960c1b?w=1200&q=90',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=90',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=1200&q=90'
];
var currentLightboxIndex=0;

window.openLightbox=function(idx){
  currentLightboxIndex=idx;
  lightboxImg.src=lightboxImages[idx];
  lightbox.classList.add('active');
  document.body.style.overflow='hidden';
};
window.closeLightbox=function(){
  lightbox.classList.remove('active');
  document.body.style.overflow='';
};
window.lightboxNav=function(dir){
  currentLightboxIndex=(currentLightboxIndex+dir+lightboxImages.length)%lightboxImages.length;
  lightboxImg.src=lightboxImages[currentLightboxIndex];
};
document.addEventListener('keydown',function(e){
  if(lightbox.classList.contains('active')){
    if(e.key==='Escape') window.closeLightbox();
    if(e.key==='ArrowLeft') window.lightboxNav(-1);
    if(e.key==='ArrowRight') window.lightboxNav(1);
  }
});

/* ── TESTIMONIALS CAROUSEL ───────────────────── */
var testimonialsTrack=document.getElementById('testimonialsTrack');
var testimonialsDotsWrap=document.getElementById('testimonialsDots');
var testimonialCards=document.querySelectorAll('.testimonial-card');
var testimonialIndex=0;
var testimonialAutoTimer;
var testimonialTouchX=0;

function buildTestimonialDots(){
  testimonialCards.forEach(function(_,i){
    var btn=document.createElement('button');
    btn.setAttribute('aria-label','Depoimento '+(i+1));
    if(i===0) btn.classList.add('active');
    btn.addEventListener('click',function(){goTestimonial(i);resetTestimonialAuto();});
    testimonialsDotsWrap.appendChild(btn);
  });
}
function goTestimonial(idx){
  testimonialIndex=idx;
  testimonialsTrack.style.transform='translateX(-'+idx*100+'%)';
  document.querySelectorAll('.testimonials-dots button').forEach(function(b,i){
    b.classList.toggle('active',i===idx);
  });
}
function nextTestimonial(){
  goTestimonial((testimonialIndex+1)%testimonialCards.length);
}
function startTestimonialAuto(){testimonialAutoTimer=setInterval(nextTestimonial,5000);}
function resetTestimonialAuto(){clearInterval(testimonialAutoTimer);startTestimonialAuto();}

buildTestimonialDots();
startTestimonialAuto();

if(testimonialsTrack){
  testimonialsTrack.addEventListener('touchstart',function(e){testimonialTouchX=e.touches[0].clientX;},{passive:true});
  testimonialsTrack.addEventListener('touchend',function(e){
    var diff=testimonialTouchX-e.changedTouches[0].clientX;
    if(Math.abs(diff)>40){
      if(diff>0) goTestimonial((testimonialIndex+1)%testimonialCards.length);
      else goTestimonial((testimonialIndex-1+testimonialCards.length)%testimonialCards.length);
      resetTestimonialAuto();
    }
  },{passive:true});
}

/* ── VIDEO MODAL ─────────────────────────────── */
var videoModal=document.getElementById('videoModal');
var videoIframe=document.getElementById('videoIframe');
var videoPlayBtn=document.getElementById('videoPlayBtn');
if(videoPlayBtn){
  videoPlayBtn.addEventListener('click',function(){
    videoIframe.src='https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0';
    videoModal.classList.add('active');
    document.body.style.overflow='hidden';
  });
}
window.closeVideo=function(){
  videoModal.classList.remove('active');
  videoIframe.src='';
  document.body.style.overflow='';
};
if(videoModal){
  videoModal.addEventListener('keydown',function(e){
    if(e.key==='Escape') window.closeVideo();
  });
}

/* ── RESERVATION FORM ────────────────────────── */
var resForm=document.getElementById('reservationForm');
var formSuccess=document.getElementById('formSuccess');
if(resForm){
  var today=new Date();
  var dd=String(today.getDate()).padStart(2,'0');
  var mm=String(today.getMonth()+1).padStart(2,'0');
  var yyyy=today.getFullYear();
  document.getElementById('resData').min=yyyy+'-'+mm+'-'+dd;

  resForm.addEventListener('submit',function(e){
    e.preventDefault();
    var valid=true;

    function validateField(id,errId,msg,checkFn){
      var el=document.getElementById(id);
      var err=document.getElementById(errId);
      el.classList.remove('error');
      if(err) err.textContent='';
      if(!checkFn(el.value)){
        el.classList.add('error');
        if(err) err.textContent=msg;
        valid=false;
      }
    }

    validateField('resNome','errNome','Nome é obrigatório.',function(v){return v.trim().length>=2;});
    validateField('resTelefone','errTelefone','Telefone inválido.',function(v){return v.replace(/\D/g,'').length>=10;});
    validateField('resEmail','errEmail','E-mail inválido.',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);});
    validateField('resPessoas','errPessoas','Selecione o número de pessoas.',function(v){return v!=='';});
    validateField('resData','errData','Selecione uma data válida.',function(v){return v!=='';});
    validateField('resHora','errHora','Selecione um horário.',function(v){return v!=='';});

    if(valid){
      var nome=document.getElementById('resNome').value;
      var tel=document.getElementById('resTelefone').value;
      var pessoas=document.getElementById('resPessoas').value;
      var data=document.getElementById('resData').value;
      var hora=document.getElementById('resHora').value;
      var obs=document.getElementById('resObs').value;
      var msg='Olá! Gostaria de fazer uma reserva no Maison Doré.%0A%0A';
      msg+='Nome: '+encodeURIComponent(nome)+'%0A';
      msg+='Telefone: '+encodeURIComponent(tel)+'%0A';
      msg+='Pessoas: '+encodeURIComponent(pessoas)+'%0A';
      msg+='Data: '+encodeURIComponent(data)+'%0A';
      msg+='Hora: '+encodeURIComponent(hora)+'%0A';
      if(obs) msg+='Observações: '+encodeURIComponent(obs);
      formSuccess.style.display='block';
      resForm.reset();
      setTimeout(function(){
        window.open('https://wa.me/5511998765432?text='+msg,'_blank','noopener,noreferrer');
      },800);
    }
  });
}

/* ── WHATSAPP ORDER ──────────────────────────── */
window.openWhatsApp=function(item){
  var msg='Olá! Gostaria de pedir: '+item+' — Maison Doré.';
  window.open('https://wa.me/5511998765432?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
};

/* ── BACK TO TOP ─────────────────────────────── */
var backToTop=document.getElementById('backToTop');
window.addEventListener('scroll',function(){
  if(window.scrollY>500){
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
},{passive:true});
backToTop.addEventListener('click',function(){
  window.scrollTo({top:0,behavior:'smooth'});
});

/* ── PARALLAX HERO ───────────────────────────── */
var heroImg=document.querySelector('.hero-img');
window.addEventListener('scroll',function(){
  if(heroImg && window.scrollY<window.innerHeight){
    heroImg.style.transform='translateY('+window.scrollY*0.25+'px)';
  }
},{passive:true});

/* ── ACTIVE NAV LINK ─────────────────────────── */
var sections=document.querySelectorAll('section[id]');
var navLinks=document.querySelectorAll('.nav-link');
window.addEventListener('scroll',function(){
  var scrollPos=window.scrollY+120;
  sections.forEach(function(section){
    var top=section.offsetTop;
    var height=section.offsetHeight;
    var id=section.getAttribute('id');
    if(scrollPos>=top && scrollPos<top+height){
      navLinks.forEach(function(link){
        link.classList.remove('active-nav');
        if(link.getAttribute('href')==='#'+id) link.classList.add('active-nav');
      });
    }
  });
},{passive:true});

/* ── PHONE MASK ──────────────────────────────── */
var telInput=document.getElementById('resTelefone');
if(telInput){
  telInput.addEventListener('input',function(){
    var v=this.value.replace(/\D/g,'').substring(0,11);
    if(v.length>6){
      this.value='('+v.substring(0,2)+') '+v.substring(2,7)+'-'+v.substring(7);
    } else if(v.length>2){
      this.value='('+v.substring(0,2)+') '+v.substring(2);
    } else if(v.length>0){
      this.value='('+v;
    }
  });
}

})();