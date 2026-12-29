/* ================= CUSTOMIZE YOUR SURPRISE HERE =================
   Change the password, name, and letter below before publishing.
   Frontend-only password checks are a playful gate, NOT real security.
*/
const CONFIG = {
  password: "luckyman", // Change this secret password
  herName: "[MooN]",   // Example: "Ayesha"
  letter: `Dear [luckyman],

As this beautiful new year begins, I want to remind you of something special: **Never let the words of others steal your happiness or take away your beautiful smile.** ❤️

Life is too short to worry about every little thing people say. Sometimes, people speak without thinking, and sometimes their words don't deserve a place in your heart. So please, never take everything to heart. Learn to let go, stay strong, and always choose your peace.

No matter what happens, keep smiling, keep believing in yourself, and never forget how precious and special you are.

I hope 2027 brings you endless happiness, inner peace, beautiful memories, and countless reasons to smile.

**Always remember: Your happiness matters, your feelings matter, and you deserve a life full of love, respect, and beautiful moments.** ❤️

Happy New Year 2027! 🌸✨

Happy New Year! ❤️`,
  maxAttempts: 3,
  musicFile: "assets/romantic-music.mp3"
};

const $ = (id) => document.getElementById(id);
const gate = $("gateScreen"), welcome = $("welcomeScreen"), letterScreen = $("letterScreen"), finalScreen = $("finalScreen");
const passwordInput = $("passwordInput"), attemptNote = $("attemptNote");
let attempts = 0, locked = false, musicPlaying = false, typingTimer = null, fireworksOn = false;

function showScreen(screen) {
  [gate, welcome, letterScreen, finalScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
  if (screen === welcome || screen === finalScreen) startFireworks();
}
function unlock() {
  if (locked) return;
  if (passwordInput.value === CONFIG.password) {
    attemptNote.textContent = "A little magic is opening… ♡";
    passwordInput.blur();
    gate.classList.add("unlocking");
    setTimeout(() => showScreen(welcome), 650);
    sprinkleHearts(16);
  } else {
    attempts++;
    passwordInput.value = "";
    passwordInput.classList.remove("shake"); void passwordInput.offsetWidth; passwordInput.classList.add("shake");
    if (attempts >= CONFIG.maxAttempts) {
      locked = true;
      passwordInput.disabled = true;
      $("unlockButton").disabled = true;
      gate.classList.add("locked");
      attemptNote.textContent = "Oops! Three chances are over. Your surprise is now locked! 💔";
    } else {
      attemptNote.textContent = `That isn't quite right. ${CONFIG.maxAttempts-attempts} chance${CONFIG.maxAttempts-attempts===1?"":"s"} left. Try again, Moon. ♡`;
    }
  }
}
$("unlockButton").addEventListener("click", unlock);
passwordInput.addEventListener("keydown", e => { if(e.key === "Enter") unlock(); });
$("togglePassword").addEventListener("click", () => {
  const reveal = passwordInput.type === "password";
  passwordInput.type = reveal ? "text" : "password";
  $("togglePassword").setAttribute("aria-label", reveal ? "Hide password" : "Show password");
  $("togglePassword").textContent = reveal ? "◎" : "◉";
});
$("toLetter").addEventListener("click", () => showScreen(letterScreen));

function personalizedLetter() {
  return CONFIG.letter.replaceAll("[Her Name]", CONFIG.herName);
}
$("openEnvelope").addEventListener("click", () => {
  const scene = $("envelopeScene");
  if (scene.classList.contains("opened")) return;
  scene.classList.add("opened");
  $("envelopeCaption").innerHTML = "A message, from the heart <span>♡</span>";
  setTimeout(() => {
    $("letterCard").classList.add("visible");
    typeLetter(personalizedLetter());
    $("letterCard").scrollIntoView({behavior:"smooth",block:"center"});
    sprinkleHearts(12);
  }, 950);
});
function typeLetter(message) {
  clearInterval(typingTimer);
  const target = $("typedLetter"); target.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    target.textContent += message.charAt(i++);
    if (i >= message.length) clearInterval(typingTimer);
  }, 27);
}
$("toFinal").addEventListener("click", () => showScreen(finalScreen));
$("giftButton").addEventListener("click", () => {
  if ($("giftWrap").classList.contains("opened")) return;
  $("giftWrap").classList.add("opened");
  setTimeout(() => {
    $("finalReveal").classList.add("visible");
    sprinkleHearts(28); burstAt(window.innerWidth/2, window.innerHeight/2);
  }, 650);
});
$("replayButton").addEventListener("click", () => {
  clearInterval(typingTimer);
  attempts = 0; locked = false; passwordInput.disabled = false; $("unlockButton").disabled = false;
  passwordInput.value = ""; attemptNote.textContent = "Three little chances. Make them count. ♡";
  $("envelopeScene").classList.remove("opened"); $("letterCard").classList.remove("visible");
  $("typedLetter").textContent = ""; $("envelopeCaption").innerHTML = 'A Little Surprise For You <span>💌</span><small>Tap the envelope to open</small>';
  $("giftWrap").classList.remove("opened"); $("finalReveal").classList.remove("visible");
  showScreen(gate);
});

const audio = $("backgroundMusic");
audio.src = CONFIG.musicFile;
$("musicToggle").addEventListener("click", async () => {
  try {
    if (musicPlaying) { audio.pause(); musicPlaying = false; }
    else { await audio.play(); musicPlaying = true; }
    $("musicToggle").querySelector(".music-label").textContent = musicPlaying ? "Music on" : "Music off";
    $("musicToggle").setAttribute("aria-label", musicPlaying ? "Pause background music" : "Play background music");
    $("musicToggle").querySelector(".music-icon").textContent = musicPlaying ? "♫" : "♪";
  } catch (err) {
    $("musicToggle").querySelector(".music-label").textContent = "Add music file";
  }
});
audio.addEventListener("ended", () => { musicPlaying = false; });

/* Gentle jasmine-like blossoms and petals, made with CSS/text so no image assets break. */
const petalLayer = $("petal-layer"), heartLayer = $("heart-layer");
function makePetal() {
  const el = document.createElement("span");
  const flowers = ["✿","❀","✾","✽","✧","❁"];
  el.className = "petal"; el.textContent = flowers[Math.floor(Math.random()*flowers.length)];
  el.style.left = Math.random()*100+"vw";
  el.style.fontSize = (10+Math.random()*18)+"px";
  el.style.setProperty("--drift", (Math.random()*180-90)+"px");
  const duration = 11+Math.random()*13; el.style.animationDuration = duration+"s";
  petalLayer.appendChild(el); setTimeout(()=>el.remove(), duration*1000);
}
function sprinkleHearts(count=10) {
  for(let i=0;i<count;i++) setTimeout(()=>{
    const el=document.createElement("span"); el.className="heart"; el.textContent=Math.random()>.5?"♥":"♡";
    el.style.left=(8+Math.random()*84)+"vw"; el.style.fontSize=(12+Math.random()*19)+"px";
    el.style.setProperty("--drift",(Math.random()*140-70)+"px");
    const duration=4+Math.random()*4; el.style.animationDuration=duration+"s";
    heartLayer.appendChild(el); setTimeout(()=>el.remove(),duration*1000);
  },i*100);
}
setInterval(makePetal, 850);
for(let i=0;i<35;i++){
  const s=document.createElement("i"); s.className="sparkle";
  s.style.left=Math.random()*100+"vw"; s.style.top=Math.random()*100+"vh";
  s.style.animationDelay=(Math.random()*3)+"s"; s.style.opacity=.2+Math.random()*.7;
  document.body.appendChild(s);
}

/* Lightweight canvas fireworks: no libraries, no external dependencies. */
const canvas=$("fireworks"), ctx=canvas.getContext("2d");
let W=0,H=0,particles=[],raf=0,lastBurst=0;
function resizeCanvas(){const dpr=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
window.addEventListener("resize",resizeCanvas);resizeCanvas();
function burstAt(x,y){
  const colors=["#f5d79e","#f4aeca","#fff5ef","#c7a7e6","#e7a5a9"];
  for(let i=0;i<65;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*4;
    particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*35,max:90,size:1+Math.random()*2,color:colors[Math.floor(Math.random()*colors.length)]});
  }
}
function startFireworks(){fireworksOn=true;if(!raf)animateFireworks()}
function animateFireworks(){
  ctx.clearRect(0,0,W,H);
  const now=Date.now();
  if(fireworksOn && now-lastBurst>1250){burstAt(W*(.15+Math.random()*.7),H*(.12+Math.random()*.48));lastBurst=now}
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.99;p.life--;
    ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
  });ctx.globalAlpha=1;
  raf=requestAnimationFrame(animateFireworks);
}
