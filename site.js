{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// close mobile menu after tapping a link
$$('.links a').forEach(a=>a.addEventListener('click',()=>{const m=$('#mt');if(m)m.checked=false}));

// case study filter
const tabs=$('.tabs');
if(tabs&&$('#pgrid')){tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=b.dataset.f;
  $$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $$('#pgrid .proj').forEach(p=>p.style.display=(f==='All'||p.dataset.c===f)?'':'none');});}

// case study detail
const cdat=$('#csdata');
if(cdat){const D=JSON.parse(cdat.textContent),keys=Object.keys(D);
  const show=()=>{const id=D[location.hash.slice(1)]?location.hash.slice(1):keys[0],p=D[id],i=keys.indexOf(id);
    document.title=p.t+' — SoftPeers case study';
    $('#cc').textContent=p.t;$('#ct').textContent=p.t;$('#cd').textContent=p.d;$('#cch').textContent=p.ch;$('#cso').textContent=p.so;$('#ck').textContent=p.k;$('#cp').textContent=p.c;
    $('#ci').innerHTML=`<img src="assets/projects/${esc(p.img)}.jpg" alt="${esc(p.t)}" onerror="this.remove()">`+(p.img.startsWith('dp-')?'<p class="small mute" style="margin-top:8px">Illustration — client screens kept private.</p>':'');
    const bb=document.querySelector('.facts div:last-child dd');if(bb)bb.textContent=p.img.startsWith('dp-')?'Customized & deployed by SoftPeers':'SoftPeers Technologies, Indore';
    $('#cf').innerHTML=p.f.map(x=>`<li>${esc(x)}</li>`).join('');
    const pv=keys[(i-1+keys.length)%keys.length],nx=keys[(i+1)%keys.length];
    $('#prev').href='#'+pv;$('#prev').textContent='← '+D[pv].t;$('#next').href='#'+nx;$('#next').textContent=D[nx].t+' →';
    window.scrollTo(0,0);};
  addEventListener('hashchange',show);show();}

// blog post
const pdat=$('#pdata');
if(pdat){const D=JSON.parse(pdat.textContent),keys=Object.keys(D);
  const show=()=>{const id=D[location.hash.slice(1)]?location.hash.slice(1):keys[0],p=D[id];
    document.title=p.t+' — SoftPeers blog';
    $('#pm').textContent=`${p.c} · ${p.r} · ${p.d}`;$('#pt').textContent=p.t;$('#ps').textContent=p.s;
    $('#pb').innerHTML=p.b.map(x=>`<p>${esc(x)}</p>`).join('');
    $('#more').innerHTML=keys.filter(k=>k!==id).slice(0,3).map(k=>`<a class="card post" href="#${k}"><div class="meta">${esc(D[k].c)} · ${esc(D[k].r)}</div><h3>${esc(D[k].t)}</h3><span class="more">Read article →</span></a>`).join('');
    window.scrollTo(0,0);};
  addEventListener('hashchange',show);show();}

// careers: Apply buttons pick the role
$$('[data-job]').forEach(a=>a.addEventListener('click',()=>{const s=$('#ar');if(s)s.value=a.dataset.job}));

// forms: validate, then submit to Netlify Forms (emailed to the company inbox)
$$('form[data-mail]').forEach(f=>{
  const er=f.querySelector('.err');
  f.addEventListener('input',()=>{er.textContent=''});
  f.addEventListener('submit',e=>{
    for(const el of f.querySelectorAll('[required]')){
      if(!el.value.trim()){e.preventDefault();er.textContent='Please fill in: '+el.closest('label').firstChild.textContent.trim();el.focus();return}
      if(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(el.value)){e.preventDefault();er.textContent='Please enter a valid email address.';el.focus();return}
      if(el.type==='tel'&&el.value.replace(/\D/g,'').length<10){e.preventDefault();er.textContent='Please enter a valid phone number.';el.focus();return}
    }
    // also send the text fields to our own alert (never the resume file), so a lead is not missed if the form filter holds it
    try{
      const d=new URLSearchParams();
      new FormData(f).forEach((v,k)=>{if(typeof v==='string')d.append(k,v.slice(0,1000))});
      navigator.sendBeacon('https://tivae.app.n8n.cloud/webhook/softpeers-website-enquiry-7k2m9x',d);
    }catch(_){}
    const b=f.querySelector('button[type=submit]');b.textContent='Sending…';
  });
});
}
{const gs=document.querySelectorAll('.gi');if(gs.length){const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt=""><button type="button" aria-label="Close">×</button>';document.body.appendChild(lb);
const im=lb.querySelector('img');gs.forEach(g=>g.addEventListener('click',()=>{im.src=g.dataset.src;im.alt=g.querySelector('img').alt;lb.classList.add('on')}));
lb.addEventListener('click',e=>{if(e.target!==im)lb.classList.remove('on')});addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});}}

// ---------- SoftPeers assistant: answers common questions, hands off to WhatsApp ----------
{
const WA='919111122644';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink=q=>`https://wa.me/${WA}?text=${encodeURIComponent(q?`Hello SoftPeers, I have a question: ${q}`:'Hello SoftPeers, I would like to discuss a project.')}`;
const KB=[
 {k:['hi','hello','hey','hii','namaste','helo'],a:"Hello! I can help with our services, timelines, pricing, portfolio, hiring developers or careers. What would you like to know?"},
 {k:['service','services','what do you do','kya karte','what you offer','kya kya'],a:"We build websites and web apps, Android & iOS apps, algo trading CRMs, UI/UX design, cloud & DevOps, social media marketing, SEO & analytics, and we also provide dedicated developers.",l:[['See all services','services.html']]},
 {k:['website','web site','webapp','web app','ecommerce','e-commerce','online store','portal'],a:"Yes, we build business websites, e-commerce stores, booking and listing portals, and admin dashboards — responsive, fast and with hosting, domain and SSL set up. Websites start from ₹10,000.",l:[['Web development','service-web.html']]},
 {k:['app','android','ios','mobile','flutter','play store'],a:"We build Android, iOS and Flutter apps — customer, seller and delivery apps — and publish them to the Play Store and App Store for you.",l:[['App development','service-app.html']]},
 {k:['price','pricing','cost','rate','charge','budget','kitna','kitne paise','fees','quote','quotation','kharcha','paisa'],a:"Websites start from ₹10,000. Apps, portals and custom software depend on features and integrations — share your requirement and we'll send a clear quote, usually within one working day. Payments are milestone-based.",l:[['Get a quote','contact.html']],wa:true},
 {k:['time','timeline','how long','kitne din','kitna time','duration','deadline','days','weeks'],a:"Most MVPs launch in 4–8 weeks, with a staging demo every week. Larger platforms are planned in phases."},
 {k:['portfolio','project','work','case study','example','clients','previous'],a:"We've shipped 85+ products — hotel booking sites, marketplaces, matrimonial and travel portals, school & hospital systems, fintech and more.",l:[['View case studies','case-studies.html']]},
 {k:['hire','developer','dedicated','outsource','resource','team','manpower'],a:"You can hire our in-house developers (React, Flutter, Node.js, PHP, Python) full-time, part-time or hourly. Onboarding takes 3–5 days, with NDA and replacement guarantee.",l:[['Dedicated developers','service-team.html']]},
 {k:['social','instagram','facebook','marketing','ads','reels','posts','smm'],a:"We run social media for brands — daily posters and reels, page management, Meta & Google ads and monthly reports.",l:[['Social media marketing','service-social.html']]},
 {k:['seo','google rank','ranking','analytics','dashboard'],a:"We do technical and on-page SEO, speed fixes, and analytics dashboards built from your live data.",l:[['SEO & analytics','service-seo.html']]},
 {k:['audit','website check','site check','review my website'],a:"We offer a free website audit: speed, mobile view, Google visibility and enquiry flow. Share your website address and we'll send the main fixes.",l:[['Free website audit','free-website-audit.html']]},
 {k:['algo','trading','crm','broker','crypto','forex','fintech','bank'],a:"We build algo trading CRMs with multi-broker integration, crypto exchanges, signal platforms and digital banking systems.",l:[['Algo trading & CRM','service-algo.html']]},
 {k:['cloud','aws','hosting','server','devops','deploy','maintenance','support'],a:"We handle AWS hosting, CI/CD with zero-downtime releases, monitoring and support plans after launch.",l:[['Cloud & IT','service-cloud.html']]},
 {k:['design','ui','ux','figma','prototype'],a:"Our designers create user flows, wireframes, clickable Figma prototypes and full design systems.",l:[['UI/UX design','service-ui.html']]},
 {k:['source code','ownership','nda','code dena','own the code'],a:"You get 100% source code ownership, and we sign an NDA from day one."},
 {k:['tech','stack','technology','react','node','php','python','laravel','next'],a:"We work with React, Next.js, Flutter, Node.js, PHP/Laravel, Python, AWS, Docker and Figma."},
 {k:['career','job','vacancy','internship','hiring','naukri','apply'],a:"We're hiring in Indore! See open roles and apply online.",l:[['Careers','careers.html']]},
 {k:['address','location','office','where','kahan','indore','visit'],a:"Our studio is at 336, Orbit Mall, Vijay Nagar, Indore, MP 452010."},
 {k:['contact','phone','number','call','email','mail','reach'],a:"Call or WhatsApp +91 91111 22644, or email info@softpeerstechnologies.com.",l:[['Contact page','contact.html']],wa:true},
 {k:['thank','thanks','ok','okay','great','dhanyavad','shukriya'],a:"You're welcome! Anything else I can help with?"},
];
const QUICK=['Services','Pricing','How long does it take?','Portfolio','Hire developers','Contact'];
const norm=s=>' '+s.toLowerCase().replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ')+' ';
function answer(q){const t=norm(q);let best=null,score=0;
  for(const it of KB){let sc=0;for(const k of it.k){if(t.includes(' '+k+' ')||t.includes(' '+k+'s '))sc+=k.length}if(sc>score){score=sc;best=it}}
  return best;}
const root=document.createElement('div');root.className='bot';
root.innerHTML=`<button class="bot-btn" type="button" aria-expanded="false" aria-controls="botp"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="10.5" r="1.2" fill="currentColor"/><circle cx="12" cy="10.5" r="1.2" fill="currentColor"/><circle cx="15" cy="10.5" r="1.2" fill="currentColor"/></svg><span>Ask us</span></button>
<section class="bot-p" id="botp" role="dialog" aria-label="SoftPeers assistant" hidden>
<header><div class="bot-av">SP</div><div><b>SoftPeers assistant</b><small>Usually replies instantly</small></div><a class="bot-wa" href="${waLink()}" target="_blank" rel="noopener">WhatsApp</a><button type="button" class="bot-x" aria-label="Close chat">×</button></header>
<div class="bot-log" aria-live="polite"></div>
<div class="bot-q"></div>
<form class="bot-f"><label class="hp" for="botin">Your question</label><input id="botin" autocomplete="off" placeholder="Type your question…" maxlength="300"><button type="submit" aria-label="Send">Send</button></form>
</section>`;
document.body.appendChild(root);
const btn=root.querySelector('.bot-btn'),p=root.querySelector('.bot-p'),log=root.querySelector('.bot-log'),qk=root.querySelector('.bot-q'),f=root.querySelector('.bot-f'),inp=root.querySelector('#botin');
let misses=0,started=false;
function add(who,html){const d=document.createElement('div');d.className='m '+who;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight}
function waCard(q){return `<div class="wa-card"><p>Our team can answer this better. Chat with a real person on WhatsApp — your question will be sent along.</p><a class="btn wa sm" href="${waLink(q)}" target="_blank" rel="noopener">Continue on WhatsApp</a></div>`}
function reply(q){
  const it=answer(q);
  setTimeout(()=>{
    if(it){misses=0;let h=`<p>${esc(it.a)}</p>`;if(it.l)h+='<div class="lks">'+it.l.map(([t,u])=>`<a href="${u}">${esc(t)}</a>`).join('')+'</div>';if(it.wa)h+=`<a class="walk" href="${waLink(q)}" target="_blank" rel="noopener">Or ask on WhatsApp</a>`;add('b',h)}
    else{misses++;add('b',misses===1&&q.split(' ').length<3?`<p>Sorry, I didn't get that. Could you tell me a little more? For example: "app development cost" or "how long for a website".</p>`:waCard(q))}
  },350);
}
function ask(q){q=q.trim();if(!q)return;add('u',`<p>${esc(q)}</p>`);reply(q)}
function open(o){p.hidden=!o;btn.setAttribute('aria-expanded',String(o));root.classList.toggle('on',o);
  if(o&&!started){started=true;add('b',"<p>Hi! I'm the SoftPeers assistant. Ask me about our services, pricing, timelines or hiring developers.</p>");
    qk.innerHTML=QUICK.map(x=>`<button type="button">${x}</button>`).join('')}
  if(o)setTimeout(()=>inp.focus(),50);else btn.focus()}
btn.addEventListener('click',()=>open(p.hidden));
root.querySelector('.bot-x').addEventListener('click',()=>open(false));
qk.addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.textContent)});
f.addEventListener('submit',e=>{e.preventDefault();ask(inp.value);inp.value=''});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.hidden)open(false)});
}

/* Conversion tracking hooks. Set GA_ID to a GA4 Measurement ID (G-XXXX) to start sending events. */
(function(){
  var GA_ID = 'G-EG81CMBYSR';
  window.dataLayer = window.dataLayer || [];
  function track(name, params){
    var p = params || {}; p.page_path = location.pathname;
    window.dataLayer.push(Object.assign({event: name}, p));
    if (window.gtag) window.gtag('event', name, p);
  }
  if (GA_ID) {
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', GA_ID);
  }
  document.addEventListener('click', function(ev){
    var a = ev.target.closest && ev.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('https://wa.me/') === 0) track('whatsapp_click', {link_text: (a.textContent || '').trim().slice(0, 60)});
    else if (h.indexOf('tel:') === 0) track('phone_click');
    else if (h.indexOf('mailto:') === 0) track('email_click');
  }, true);
  document.addEventListener('submit', function(ev){
    var f = ev.target; if (!f.matches || !f.matches('form[data-mail]')) return;
    var sv = f.querySelector('[name=Service]');
    track('form_submit', {form_name: f.querySelector('[name=Position]') ? 'job_application' : f.querySelector('[name=Website]') ? 'website_audit' : 'enquiry', service: sv ? sv.value : ''});
  }, true);
})();
