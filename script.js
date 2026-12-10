const SERVICES=[{"id": "cargo", "name": "Cargo Transport", "category": "Cargo", "desc": "Professional cargo transportation concept for business deliveries, packaged goods, equipment, and scheduled freight movement.", "image": "assets/services/cargo.svg"}, {"id": "local", "name": "Local Transport", "category": "Local", "desc": "Local point-to-point transportation concept for scheduled pickups, deliveries, and business routes.", "image": "assets/services/local.svg"}, {"id": "commercial", "name": "Commercial Delivery", "category": "Commercial", "desc": "Commercial transport concept for retail, offices, warehouses, distribution support, and recurring business routes.", "image": "assets/services/commercial.svg"}, {"id": "logistics", "name": "Logistics Support", "category": "Logistics", "desc": "Route planning, pickup coordination, delivery scheduling, and operational transport support.", "image": "assets/services/logistics.svg"}, {"id": "vehicle", "name": "Vehicle Transport", "category": "Vehicle", "desc": "Vehicle transportation concept for pickup and delivery coordination, subject to actual carrier capability and requirements.", "image": "assets/services/vehicle.svg"}, {"id": "scheduled", "name": "Scheduled Transport", "category": "Scheduled", "desc": "Pre-arranged transportation concept for planned routes, cargo movement, and recurring delivery needs.", "image": "assets/services/scheduled.svg"}, {"id": "business", "name": "Business Transport", "category": "Business", "desc": "Transportation concept designed for companies needing organized, professional movement of goods and materials.", "image": "assets/services/business.svg"}, {"id": "route", "name": "Route Coordination", "category": "Planning", "desc": "Route coordination concept based on stops, distance, timing, cargo requirements, and operational needs.", "image": "assets/services/route.svg"}];
let filter="All";
const $=id=>document.getElementById(id);

function render(){
  $("serviceGrid").innerHTML=SERVICES.filter(s=>filter==="All"||s.category===filter).map(s=>`
  <article class="service-card">
    <img src="${s.image}" alt="${s.name}">
    <div class="service-body">
      <div class="service-top"><span>${s.category.toUpperCase()}</span><span>DEMO</span></div>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <button data-id="${s.id}">VIEW SERVICE ↗</button>
    </div>
  </article>`).join("");
}

document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");filter=b.dataset.filter;render();
}));

function closeModal(){$("modal").classList.remove("open");$("overlay").classList.remove("show");}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-id]");
  if(!b)return;
  const s=SERVICES.find(x=>x.id===b.dataset.id);
  $("modalImage").src=s.image;$("modalImage").alt=s.name;
  $("modalCategory").textContent=s.category;
  $("modalName").textContent=s.name;
  $("modalDesc").textContent=s.desc;
  $("modal").classList.add("open");$("overlay").classList.add("show");
});
$("closeModal").onclick=closeModal;$("overlay").onclick=closeModal;$("modalContact").onclick=closeModal;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
$("contactForm").onsubmit=e=>{e.preventDefault();$("formMsg").textContent="Demo inquiry checked. No information was sent or stored."};
$("menuBtn").onclick=()=>$("navMenu").classList.toggle("open");
document.querySelectorAll("#navMenu a").forEach(a=>a.onclick=()=>$("navMenu").classList.remove("open"));
render();