/* Responsive nav toggle */
const navToggle = document.getElementById('nav-toggle');
const nav = document.getElementById('nav');
navToggle?.addEventListener('click', () => nav.classList.toggle('show'));

/* Countdown */
const countdownEl = document.getElementById('countdown');
const eventTime = new Date('Dec 27, 2024 09:00:00').getTime(); // update time if needed
function updateCountdown(){
  const now = Date.now();
  const diff = eventTime - now;
  if(diff <= 0){ countdownEl.textContent = 'Event is Live!'; return; }
  const d = Math.floor(diff / (1000*60*60*24));
  const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((diff % (1000*60*60)) / (1000*60));
  const s = Math.floor((diff % (1000*60)) / 1000);
  countdownEl.textContent = `${d}d ${h}h ${m}m ${s}s`;
}
setInterval(updateCountdown, 1000);
updateCountdown();



/* Modal content for each category */
const events = {
  cis: ["Techno Fiesta","Scintilla","Instamaze","Colloquy","Mockup","Spidey","Invincible of SOIREE","Brain Teaser","Prototyping Contest (IoT)"],
  ece: ["Electro Insight","Brain Blast","Techno Trick","Circuitron","Tech Quest"],
  eee: ["ElectroVista","Posto Preso","Innovarena","ElectricIQ"],
  civil: ["Technical Paper Presentation","Digital Poster Presentation","Technical Quiz","Treasure Hunt","Bridge Model Making","Auto CAD Techie"],
  che: ["Technical Paper Presentation","Elocution","Group Discussion","Technical Quiz"],
  mech: ["Design Contest","Yantralayam","Robo Wars","Paper Presentation","The Lord & The Lady"],
  mba: ["Business Quiz","Market Makers","Smart Manager","Dalaal Ka Kamaal"],
  cultural: ["Fine Arts","Music & Band (Solo & Group)","Dance (Solo & Group)","Dramatics","Literary","Fashion Show","Tekraft"],
  sports: ["Boys: Volleyball, Basketball, Table Tennis","Girls: Throwball, Tennikoit, Table Tennis"]
};

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalList = document.getElementById('modal-list');

function openModal(key){
  modalTitle.textContent = keyToTitle(key);
  modalList.innerHTML = events[key]?.map(i=>`<li>${i}</li>`).join('') || '<li>No items</li>';
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}

function keyToTitle(k){
  switch(k){
    case 'cis': return "CIS' SOIREE (CSE/IT/MCA)";
    case 'ece': return "TECH SPARDHA (ECE)";
    case 'eee': return "VIDYUT TARANG (EEE)";
    case 'civil': return "CIVIL CARNIVAL (CE)";
    case 'che': return "ChECK (Chemical)";
    case 'mech': return "MECHMANTRA (MECH)";
    case 'mba': return "MANMEET (MBA/BBA/BBM)";
    case 'cultural': return "CULTURAL & LITERARY";
    case 'sports': return "SPORTS";
    default: return "Events";
  }
}

/* close modal when clicking outside */
modal.addEventListener('click', (e)=>{
  if(e.target === modal) closeModal();
});

/* keyboard close */
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

/* ensure AOS init happens after load (in index.html) */
