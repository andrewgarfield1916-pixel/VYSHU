gsap.registerPlugin(ScrollTrigger);

/* Hero animation */
gsap.from(".title",{opacity:0,y:80,duration:1.5});
gsap.from(".subtitle",{opacity:0,delay:0.4,duration:1.5});

/* Scroll text reveal */
gsap.utils.toArray(".line").forEach(line=>{
gsap.to(line,{
opacity:1,
y:-20,
duration:1,
scrollTrigger:{
trigger:line,
start:"top 85%"
}
});
});

/* Cards animation */
gsap.from(".card",{
opacity:0,
y:60,
stagger:0.2,
scrollTrigger:{
trigger:".cards",
start:"top 80%"
}
});

/* Reveal message */
document.getElementById("revealBtn")
.addEventListener("click",()=>{
document.querySelector(".hidden-msg").style.opacity=1;
});

/* Cursor glow */
document.addEventListener("mousemove",(e)=>{
const glow=document.querySelector(".cursor-glow");
glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";
});
