var w=["Java Developer","Full Stack Developer","Spring Boot Learner","React Enthusiast"],i=0,j=0,d=false,el=document.getElementById("typ");
function t(){var s=w[i];el.textContent=s.slice(0,j);
if(!d&&j++==s.length){d=true;return setTimeout(t,1200)}
if(d&&j--==0){d=false;i=(i+1)%w.length}
setTimeout(t,d?50:100)}
t();
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add("on");x.target.querySelectorAll("[data-w]").forEach(function(b){b.style.width=b.dataset.w+"%"})}})},{threshold:.15});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});