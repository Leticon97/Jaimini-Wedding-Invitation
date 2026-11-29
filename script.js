const $ = (id)=>document.getElementById(id);
const dateObj = new Date(WEDDING.date+"T00:00:00");
const pretty = (s)=>s;
function setText(id,value){$(id).textContent=value;}
setText("coverNames",`${WEDDING.bride} & ${WEDDING.groom}`);
setText("coverDate",WEDDING.date.split("-").reverse().join(" • "));
setText("brandNames",`${WEDDING.bride[0]} ♥ ${WEDDING.groom[0]}`);
setText("brideName",WEDDING.bride);setText("groomName",WEDDING.groom);
setText("heroDate",WEDDING.dateLabel.toUpperCase());
setText("welcomeText",WEDDING.welcome);
setText("brideFamily",WEDDING.brideFamily);setText("groomFamily",WEDDING.groomFamily);
setText("storyText",WEDDING.story);$("storyPhoto").src=WEDDING.storyPhoto;
setText("storySignature",`With love, ${WEDDING.bride} & ${WEDDING.groom}`);
setText("venueName",WEDDING.venue);setText("venueAddress",WEDDING.address);
$("mapLink").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(WEDDING.mapQuery);
setText("footerNames",`${WEDDING.bride} & ${WEDDING.groom}`);
setText("footerDate",WEDDING.date.split("-").reverse().join(" • "));
const events=$("eventCards");
WEDDING.events.forEach(e=>{const card=document.createElement("article");card.className="event-card";card.innerHTML=`<h3>${e.name}</h3><div class="event-date">${e.date} · ${e.time}</div><p>${e.note}</p><p><strong>${e.place}</strong><br>${e.address}</p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.place+", "+e.address)}">VIEW LOCATION ↗</a>`;events.appendChild(card);});
WEDDING.gallery.forEach((src,i)=>{const img=document.createElement("img");img.src=src;img.alt="Wedding memory "+(i+1);img.loading="lazy";$("galleryGrid").appendChild(img);});
$("openInvite").addEventListener("click",()=>{$("cover").classList.add("opening");setTimeout(()=>{$("cover").style.display="none";$("mainSite").classList.remove("hidden");window.scrollTo(0,0);},450);});
function tick(){const now=new Date(),target=new Date(WEDDING.date+"T19:00:00"),diff=Math.max(0,target-now);const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);setText("days",String(d).padStart(2,"0"));setText("hours",String(h).padStart(2,"0"));setText("minutes",String(m).padStart(2,"0"));setText("seconds",String(s).padStart(2,"0"));}
tick();setInterval(tick,1000);
$("rsvpForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const msg=`Wedding RSVP%0AName: ${encodeURIComponent(f.get("name"))}%0AGuests: ${encodeURIComponent(f.get("guests"))}%0AResponse: ${encodeURIComponent(f.get("attending"))}%0AMessage: ${encodeURIComponent(f.get("message")||"—")}`;if(!WEDDING.whatsapp||WEDDING.whatsapp.includes("X")){alert("Please add your WhatsApp number in config.js first.");return;}window.open(`https://wa.me/${WEDDING.whatsapp}?text=${msg}`,"_blank","noopener");});
let audio=null,playing=false;$("musicBtn").addEventListener("click",()=>{if(!WEDDING.music){alert("Add your music file path in config.js (for example assets/music.mp3).");return;}if(!audio){audio=new Audio(WEDDING.music);audio.loop=true;}if(playing){audio.pause();$("musicBtn").innerHTML="♫ <span>Play music</span>";}else{audio.play().then(()=>$("musicBtn").innerHTML="♫ <span>Pause music</span>").catch(()=>alert("Tap again to allow music playback."));}playing=!playing;});