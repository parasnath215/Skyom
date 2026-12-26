(()=>{const initVideos=()=>{document.querySelectorAll("video").forEach(v=>{v.muted=!0;v.defaultMuted=!0;v.playsInline=!0;v.setAttribute("muted","");v.setAttribute("playsinline","");let p=v.play();if(p!==undefined){p.catch(()=>{const r=()=>{v.play().catch(()=>{});window.removeEventListener("click",r);window.removeEventListener("touchstart",r);window.removeEventListener("scroll",r);};window.addEventListener("click",r,{once:!0,passive:!0});window.addEventListener("touchstart",r,{once:!0,passive:!0});window.addEventListener("scroll",r,{once:!0,passive:!0});});}});};document.addEventListener("DOMContentLoaded",function(){initVideos(),s(),(()=>{let r=document.getElementById("preloader"),e=document.querySelector(".hero-bg-img"),t=!1,o=()=>{t||(t=!0,setTimeout(()=>{if(r.classList.add("hidden"),document.body.style.overflow="",initVideos(),(a=new Lenis({duration:1.2,easing:e=>Math.min(1,1.001-Math.pow(2,-10*e)),orientation:"vertical",gestureOrientation:"vertical",smoothWheel:!0,wheelMultiplier:1,touchMultiplier:2})).on("scroll",ScrollTrigger.update),gsap.ticker.add(e=>{a.raf(1e3*e)}),gsap.ticker.lagSmoothing(0),document.querySelectorAll('a[href^="#"]').forEach(r=>{r.addEventListener("click",e=>{var t=r.getAttribute("href");if(t&&"#"!==t){e.preventDefault();try{var o=document.querySelector(t);o&&a.scrollTo(o,{offset:-40,duration:1.5})}catch(e){console.error("Invalid selector:",t)}}e=document.getElementById("nav-toggle"),o=document.getElementById("mobile-menu"),e.classList.remove("active"),o.classList.remove("active"),a&&a.start()})}),!("ontouchstart"in window)){let t=document.getElementById("cursor"),o=document.getElementById("cursor-follower"),r=0,a=0,n=0,s=0,i=0,l=0;document.addEventListener("mousemove",e=>{r=e.clientX,a=e.clientY}),!function e(){n+=.2*(r-n);s+=.2*(a-s);t.style.left=n+"px";t.style.top=s+"px";i+=.08*(r-i);l+=.08*(a-l);o.style.left=i+"px";o.style.top=l+"px";requestAnimationFrame(e)}()}{let t=document.getElementById("navbar"),e=document.getElementById("nav-toggle"),o=document.getElementById("mobile-menu");ScrollTrigger.create({start:"top -50",end:99999,onUpdate:e=>{e.scroll()>50&&t.classList.add("scrolled")}}),window.addEventListener("scroll",()=>{window.scrollY>50&&t.classList.add("scrolled")},{passive:!0}),window.scrollY>50&&t.classList.add("scrolled"),e.addEventListener("click",()=>{e.classList.toggle("active"),o.classList.toggle("active"),o.classList.contains("active")?a.stop():a.start()})}gsap.registerPlugin(ScrollTrigger),document.querySelector(".hero-section")&&((e=document.querySelector(".hero-bg-img")||document.querySelector(".hero-bg-video"))&&gsap.to(e,{y:"20%",scale:1,scrollTrigger:{trigger:".hero-section",start:"top top",end:"bottom top",scrub:1.5}}),gsap.to(".hero-scroll-indicator",{opacity:1,duration:1,delay:.4,ease:"power3.out"}),e=document.querySelector(".hero-brand-statement")||document.querySelector(".hero-text-section")||".hero-section",gsap.timeline({scrollTrigger:{trigger:e,start:"top 80%",toggleActions:"play none none reverse"}}).from(".eyebrow-text",{opacity:0,y:20,duration:.6,ease:"power3.out"}).to(".hero-title-word",{opacity:1,y:0,duration:1,ease:"power4.out",stagger:.12},"-=0.3").from(".brand-subheading",{opacity:0,y:30,duration:.8,ease:"power3.out"},"-=0.5").from(".highlight-item",{opacity:0,y:20,duration:.6,stagger:.15,ease:"power3.out"},"-=0.4").to(".hero-cta",{opacity:1,duration:.6,ease:"power3.out"},"-=0.3")),document.querySelector(".timeline-section")&&(gsap.from(".timeline-header .section-tag",{opacity:0,x:-30,scrollTrigger:{trigger:".timeline-header",start:"top 80%",toggleActions:"play none none reverse"},duration:.8,ease:"power3.out"}),gsap.from(".timeline-header .section-title",{opacity:0,y:40,scrollTrigger:{trigger:".timeline-header",start:"top 80%",toggleActions:"play none none reverse"},duration:1,ease:"power3.out",delay:.2}),gsap.to(".timeline-card",{opacity:1,y:0,duration:.8,ease:"power3.out",stagger:.2,scrollTrigger:{trigger:".timeline-track",start:"top 75%",toggleActions:"play none none reverse"}}),gsap.to(".timeline-progress-fill",{width:"100%",scrollTrigger:{trigger:".timeline-section",start:"top 60%",end:"bottom 40%",scrub:1}})),document.querySelector(".projects-section")&&document.querySelectorAll(".project-panel").forEach((e,t)=>{var o=e.querySelector(".project-bg-img")||e.querySelector(".project-bg-video"),r=e.querySelector(".project-number"),a=e.querySelector(".project-status-badge"),n=e.querySelector(".project-title"),s=e.querySelector(".project-description"),i=e.querySelector(".project-details"),l=e.querySelector(".project-cta");o&&gsap.to(o,{y:"15%",scrollTrigger:{trigger:e,start:"top bottom",end:"bottom top",scrub:1.5}}),gsap.timeline({scrollTrigger:{trigger:e,start:"top 60%",toggleActions:"play none none reverse"}}).to(r,{opacity:1,duration:.5,ease:"power2.out"}).to(a,{opacity:1,duration:.5,ease:"power2.out"},"-=0.3").to(n,{opacity:1,x:0,duration:1,ease:"power4.out"},"-=0.3").to(s,{opacity:1,y:0,duration:.8,ease:"power3.out"},"-=0.5").to(i,{opacity:1,y:0,duration:.6,ease:"power3.out"},"-=0.4").to(l,{opacity:1,y:0,duration:.6,ease:"power3.out"},"-=0.3")}),document.querySelector(".about-section")&&(gsap.to(".about-image-mask",{scaleY:0,duration:1.5,ease:"power4.inOut",scrollTrigger:{trigger:".about-section",start:"top 60%",toggleActions:"play none none reverse"}}),[".about-text-col .section-tag",".about-title",".about-description",".about-stats"].forEach((e,t)=>{gsap.from(e,{opacity:0,y:30,duration:.8,ease:"power3.out",delay:.1*t,scrollTrigger:{trigger:".about-text-col",start:"top 70%",toggleActions:"play none none reverse"}})}),document.querySelectorAll(".stat-number[data-target]").forEach(e=>{let t=parseInt(e.getAttribute("data-target"));ScrollTrigger.create({trigger:e,start:"top 85%",onEnter:()=>{gsap.to({val:0},{val:t,duration:2,ease:"power2.out",onUpdate:function(){e.textContent=Math.round(this.targets()[0].val)}})},once:!0})}),gsap.to(".about-image",{scale:1,scrollTrigger:{trigger:".about-image-wrapper",start:"top bottom",end:"bottom top",scrub:2}})),document.querySelector(".vision-section")&&(gsap.to(".vision-bg-img",{y:"15%",scrollTrigger:{trigger:".vision-section",start:"top bottom",end:"bottom top",scrub:1.5}}),gsap.to(".quote-word",{opacity:1,y:0,duration:.6,ease:"power3.out",stagger:.08,scrollTrigger:{trigger:".vision-quote",start:"top 75%",toggleActions:"play none none reverse"}}),gsap.to(".vision-footer",{opacity:1,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".vision-footer",start:"top 90%",toggleActions:"play none none reverse"}})),document.querySelector(".contact-section")&&(gsap.from(".contact-info",{opacity:0,x:-40,duration:1,ease:"power3.out",scrollTrigger:{trigger:".contact-section",start:"top 70%",toggleActions:"play none none reverse"}}),gsap.from(".contact-form-wrapper",{opacity:0,x:40,duration:1,ease:"power3.out",delay:.2,scrollTrigger:{trigger:".contact-section",start:"top 70%",toggleActions:"play none none reverse"}}),gsap.from(".form-group",{opacity:0,y:20,duration:.6,ease:"power3.out",stagger:.1,delay:.4,scrollTrigger:{trigger:".contact-form",start:"top 80%",toggleActions:"play none none reverse"}})),document.querySelector(".our-vision-section")&&(gsap.from(".our-vision-text .section-tag",{opacity:0,x:-30,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".our-vision-section",start:"top 75%",toggleActions:"play none none reverse"}}),gsap.from(".our-vision-title",{opacity:0,y:50,duration:1.1,ease:"power4.out",delay:.15,scrollTrigger:{trigger:".our-vision-section",start:"top 75%",toggleActions:"play none none reverse"}}),gsap.from(".our-vision-body",{opacity:0,y:30,duration:.9,ease:"power3.out",delay:.3,scrollTrigger:{trigger:".our-vision-section",start:"top 75%",toggleActions:"play none none reverse"}}));var e=document.querySelector(".projects-heading-wrap");if(e){let t=e.querySelector(".section-tag"),o=e.querySelector(".projects-main-title"),r=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(t&&t.classList.add("visible"),setTimeout(()=>{o&&o.classList.add("visible")},120),r.disconnect())})},{threshold:.3});r.observe(e)}"ontouchstart"in window||document.querySelectorAll(".magnetic-btn").forEach(r=>{r.addEventListener("mousemove",e=>{var t=r.getBoundingClientRect(),o=e.clientX-t.left-t.width/2;gsap.to(r,{x:.3*o,y:.3*(e.clientY-t.top-t.height/2),duration:.4,ease:"power2.out"})}),r.addEventListener("mouseleave",()=>{gsap.to(r,{x:0,y:0,duration:.6,ease:"elastic.out(1, 0.5)"})})});{let r=document.getElementById("contact-form");r&&(r.querySelectorAll(".form-input").forEach(e=>{"SELECT"!==e.tagName&&e.setAttribute("placeholder"," ")}),r.addEventListener("submit",e=>{e.preventDefault();let t=r.querySelector(".form-submit"),o=t.querySelector("span").textContent;gsap.to(t,{scale:.95,duration:.1,yoyo:!0,repeat:1,onComplete:()=>{t.querySelector("span").textContent="Message Sent ✓",t.style.background="rgba(74, 222, 128, 0.2)",t.style.borderColor="#4ade80",t.style.color="#4ade80",setTimeout(()=>{t.querySelector("span").textContent=o,t.style.background="",t.style.borderColor="",t.style.color="",r.reset()},3e3)}})}))}{let o=document.querySelectorAll(".floorplan-tab"),r=document.querySelectorAll(".floorplan-content-item");o.length&&r.length&&o.forEach(t=>{t.addEventListener("click",()=>{var e=t.getAttribute("data-tab"),e=(o.forEach(e=>e.classList.remove("active")),r.forEach(e=>e.classList.remove("active")),t.classList.add("active"),document.getElementById("floorplan-"+e));e&&(e.classList.add("active"),gsap.fromTo(e,{opacity:0,y:15},{opacity:1,y:0,duration:.6,ease:"power3.out"}))})})}var t,o=document.querySelectorAll(".floorplan-v2-tab");o.length&&(o.forEach((e,t)=>{e.addEventListener("click",()=>{n(e.getAttribute("data-tab"),e)})}),o=document.querySelectorAll(".floorplan-nav-arrow.prev"),t=document.querySelectorAll(".floorplan-nav-arrow.next"),o.forEach(e=>{e.addEventListener("click",()=>{var e=document.querySelector(".floorplan-v2-tab.active"),t=Array.from(document.querySelectorAll(".floorplan-v2-tab")),e=(t.indexOf(e)-1+t.length)%t.length;n(t[e].getAttribute("data-tab"),t[e])})}),t.forEach(e=>{e.addEventListener("click",()=>{var e=document.querySelector(".floorplan-v2-tab.active"),t=Array.from(document.querySelectorAll(".floorplan-v2-tab")),e=(t.indexOf(e)+1)%t.length;n(t[e].getAttribute("data-tab"),t[e])})}));{let r=document.querySelectorAll(".location-cat-btn"),a=document.querySelector(".location-map-frame");r.length&&a&&r.forEach(o=>{o.addEventListener("click",()=>{r.forEach(e=>e.classList.remove("active")),o.classList.add("active");var e=o.getAttribute("data-category"),t=a.getAttribute("src");t&&(t=t.split("&q=")[0],e)&&"all"!==e&&a.setAttribute("src",t+"&q="+encodeURIComponent(e+" near Mohanlalganj Lucknow"))})})}{let o=document.querySelectorAll(".faq-v2-item");o.length&&o.forEach(t=>{t.querySelector(".faq-v2-question").addEventListener("click",()=>{var e=t.classList.contains("open");o.forEach(e=>{e!==t&&e.classList.remove("open")}),e?t.classList.remove("open"):t.classList.add("open")})})}{let r=document.getElementById("contact-v2-form");r&&r.addEventListener("submit",e=>{e.preventDefault();let t=r.querySelector(".form-v2-submit"),o=t.innerHTML;t.innerHTML="<span>Message Sent Successfully!</span>",t.style.background="#28a745",t.style.color="#ffffff",setTimeout(()=>{r.reset(),t.innerHTML=o,t.style.background="",t.style.color=""},3500)})}s()},2800))};(!e||!e.complete)&&e?(e.addEventListener("load",o),e.addEventListener("error",o),setTimeout(o,4e3)):o()})()});let a;function n(e,t){document.querySelectorAll(".floorplan-v2-tab").forEach(e=>e.classList.remove("active")),t&&t.classList.add("active");document.querySelectorAll(".floorplan-v2-item").forEach(e=>{e.style.display="none",e.classList.remove("active")});t=document.getElementById(e);t&&(t.style.display="grid",t.classList.add("active"),"undefined"!=typeof gsap)&&gsap.fromTo(t,{opacity:0,y:10},{opacity:1,y:0,duration:.5,ease:"power2.out"})}function s(){let s=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","SELECT","CODE","PRE","SVG","PATH","HEAD","TITLE","META","IMG","A"]);document.body&&!function t(e){if(e.nodeType===Node.TEXT_NODE){var o=e.nodeValue;if(o&&/(SKYOM|Skyom)/.test(o)){var r=e.parentNode;if(r&&!s.has(r.nodeName)&&!r.closest("a.nav-logo")&&!r.closest("a.footer-logo")&&!r.closest(".testimonials-section")&&!r.closest(".testimonial-card")&&!r.closest(".testimonial-content")&&!r.closest(".testimonial-project-badge")&&!r.classList.contains("skyom-brand-logo")){var a=document.createElement("span");for(a.innerHTML=o.replace(/SKYOM|Skyom/g,'<img src="assets/Skyom.webp" alt="SKYOM" class="skyom-brand-logo">');a.firstChild;)r.insertBefore(a.firstChild,e);r.removeChild(e)}}}else if(e.nodeType===Node.ELEMENT_NODE&&!(s.has(e.nodeName)||e.classList.contains("skyom-brand-logo")||e.closest("a.nav-logo")||e.closest("a.footer-logo")||e.closest(".testimonials-section")||e.closest(".testimonial-card"))){var n=Array.from(e.childNodes);for(let e=0;e<n.length;e++)t(n[e])}}(document.body)}})();
function toggleMobileProjects(btn){var p=btn.nextElementSibling;if(!p)return;var o=p.classList.contains('open');if(o){p.classList.remove('open');btn.classList.remove('open');var a=btn.querySelector('.mobile-arrow');if(a)a.textContent='▾';}else{p.classList.add('open');btn.classList.add('open');var a=btn.querySelector('.mobile-arrow');if(a)a.textContent='▴';}}window.toggleMobileProjects=toggleMobileProjects;

function closeMobileMenu(){var t=document.getElementById('nav-toggle');var m=document.getElementById('mobile-menu');if(t)t.classList.remove('active');if(m)m.classList.remove('active');if(typeof a!=='undefined'&&a&&a.start)a.start();}window.closeMobileMenu=closeMobileMenu;

(function initAwardsCarousels(){
  function setup(){
    document.querySelectorAll('.awards-carousel-wrapper').forEach(function(wrapper){
      if(wrapper.dataset.initialized==='1') return;
      wrapper.dataset.initialized='1';
      var track=wrapper.querySelector('.awards-carousel-track');
      var slides=wrapper.querySelectorAll('.awards-carousel-slide');
      var prevBtn=wrapper.querySelector('.awards-nav-btn.prev');
      var nextBtn=wrapper.querySelector('.awards-nav-btn.next');
      var dotsWrap=wrapper.querySelector('.awards-dots');
      if(!track||!slides.length) return;

      var index=0;
      var paused=false;
      var touchStartX=null;

      function getPerView(){
        if(window.innerWidth<640) return 1;
        if(window.innerWidth<1024) return 2;
        return 3;
      }

      function getMaxIndex(){
        return Math.max(0,slides.length-getPerView());
      }

      function renderDots(){
        if(!dotsWrap) return;
        var pages=getMaxIndex()+1;
        dotsWrap.innerHTML='';
        for(var i=0;i<pages;i++){
          (function(idx){
            var btn=document.createElement('button');
            btn.type='button';
            btn.className='awards-dot'+(idx===index?' active':'');
            btn.setAttribute('aria-label','View awards slide '+(idx+1));
            btn.addEventListener('click',function(){index=idx;update();});
            dotsWrap.appendChild(btn);
          })(i);
        }
      }

      function update(){
        var max=getMaxIndex();
        if(index>max) index=max;
        if(index<0) index=0;
        var perView=getPerView();
        track.style.transform='translateX(-'+(index*100/perView)+'%)';
        if(dotsWrap){
          var dots=dotsWrap.querySelectorAll('.awards-dot');
          if(dots.length!==max+1){
            renderDots();
          }else{
            dots.forEach(function(d,i){d.classList.toggle('active',i===index);});
          }
        }
      }

      function next(){var max=getMaxIndex();index=index>=max?0:index+1;update();}
      function prev(){var max=getMaxIndex();index=index<=0?max:index-1;update();}

      if(prevBtn) prevBtn.addEventListener('click',prev);
      if(nextBtn) nextBtn.addEventListener('click',next);

      wrapper.addEventListener('mouseenter',function(){paused=true;});
      wrapper.addEventListener('mouseleave',function(){paused=false;});
      wrapper.addEventListener('touchstart',function(e){paused=true;touchStartX=e.touches[0].clientX;},{passive:true});
      wrapper.addEventListener('touchend',function(e){
        if(touchStartX!==null){
          var diff=touchStartX-e.changedTouches[0].clientX;
          if(Math.abs(diff)>40){diff>0?next():prev();}
        }
        touchStartX=null;
        paused=false;
      },{passive:true});

      window.addEventListener('resize',update);
      renderDots();
      update();

      var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(!reduce){
        setInterval(function(){if(!paused&&getMaxIndex()>0)next();},4200);
      }
    });
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',setup);}else{setup();}
})();
