(function(){
var KEY="sdl-lang";
function apply(l){
  document.documentElement.lang=l;
  document.querySelectorAll("[data-ne]").forEach(function(e){var v=e.getAttribute("data-"+l);if(v!==null)e.textContent=v;});
  document.querySelectorAll("[data-ne-html]").forEach(function(e){var v=e.getAttribute("data-"+l+"-html");if(v!==null)e.innerHTML=v;});
  document.querySelectorAll("[data-ne-ph]").forEach(function(e){var v=e.getAttribute("data-"+l+"-ph");if(v!==null)e.placeholder=v;});
  document.querySelectorAll(".lang-btn").forEach(function(b){b.classList.toggle("active",b.dataset.lang===l);});
  try{localStorage.setItem(KEY,l);}catch(e){}
}
document.querySelectorAll(".lang-btn").forEach(function(b){b.addEventListener("click",function(){apply(b.dataset.lang);});});
var m=document.getElementById("menuBtn"),n=document.getElementById("nav");
if(m&&n){m.addEventListener("click",function(){var o=n.classList.toggle("open");m.setAttribute("aria-expanded",String(o));});}
var f=document.getElementById("contactForm");
if(f){f.addEventListener("submit",function(ev){ev.preventDefault();var d=new FormData(f);
var body="Name: "+(d.get("name")||"")+"\nPhone: "+(d.get("phone")||"")+"\nEmail: "+(d.get("email")||"")+"\nSubject: "+(d.get("subject")||"")+"\n\n"+(d.get("message")||"");
window.location.href="mailto:dhanlaxmi.shree21@gmail.com?subject="+encodeURIComponent("Website enquiry")+"&body="+encodeURIComponent(body);});}
var s=null;try{s=localStorage.getItem(KEY);}catch(e){}
apply(s||"ne");
})();