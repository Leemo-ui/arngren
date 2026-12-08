const D={"Accessibility": ["Tilgjengelighet", "Ufikivu"], "Dark mode": ["Mørk modus", "Hali ya giza"], "Light mode": ["Lys modus", "Hali ya mwanga"], "Electric vehicles, gadgets and toys": ["Elektriske kjøretøy, dingser og leker", "Magari ya umeme, vifaa na vinyago"], "Search products": ["Søk etter produkter", "Tafuta bidhaa"], "Sort by": ["Sorter etter", "Panga kwa"], "Featured": ["Utvalgte", "Zilizochaguliwa"], "Price: low to high": ["Pris: lav til høy", "Bei: chini hadi juu"], "Price: high to low": ["Pris: høy til lav", "Bei: juu hadi chini"], "products": ["produkter", "bidhaa"], "No products found. Try another word or choose All.": ["Ingen treff. Prøv et annet ord eller velg Alle.", "Hakuna bidhaa. Jaribu neno lingine au chagua Zote."], "View details": ["Se detaljer", "Tazama maelezo"], "Close": ["Lukk", "Funga"], "To order, call or email:": ["For å bestille, ring eller send e-post:", "Kuagiza, piga simu au tuma barua pepe:"], "Text size": ["Tekststørrelse", "Ukubwa wa maandishi"], "Line spacing": ["Linjeavstand", "Nafasi ya mistari"], "Align text": ["Juster tekst", "Pangilia maandishi"], "Normal": ["Normal", "Kawaida"], "Large": ["Stor", "Kubwa"], "Extra large": ["Ekstra stor", "Kubwa zaidi"], "Wide": ["Bred", "Pana"], "Default": ["Standard", "Chaguo-msingi"], "Left": ["Venstre", "Kushoto"], "Centre": ["Midtstilt", "Katikati"], "Right": ["Høyre", "Kulia"], "Bold text": ["Fet tekst", "Maandishi mazito"], "High contrast": ["Høy kontrast", "Utofauti mkubwa"], "Colour mode": ["Fargemodus", "Hali ya rangi"], "Grayscale": ["Gråtoner", "Kijivu"], "Low saturation": ["Lav metning", "Rangi hafifu"], "High saturation": ["Høy metning", "Rangi kali"], "Inverted": ["Invertert", "Rangi kinyume"], "List layout": ["Listevisning", "Mpangilio wa orodha"], "Reading guide": ["Leselinje", "Mwongozo wa kusoma"], "Underline links and buttons": ["Understrek lenker og knapper", "Pigia mstari viungo na vitufe"], "Stop animations": ["Stopp animasjoner", "Simamisha michoro"], "Hide images": ["Skjul bilder", "Ficha picha"], "Reset all": ["Tilbakestill", "Weka upya"], "All": ["Alle", "Zote"], "Bikes": ["Sykler", "Baiskeli"], "Scooters": ["Scootere", "Skuta"], "Cars": ["Biler", "Magari"], "ATVs": ["ATV-er", "Pikipiki za magurudumu manne"], "For children": ["For barn", "Kwa watoto"], "Electronics": ["Elektronikk", "Vifaa vya elektroniki"], "Toys and robots": ["Leker og roboter", "Vinyago na roboti"], "Electric fat bike, foldable": ["Sammenleggbar el-fatbike", "Baiskeli ya umeme inayokunjwa"], "Electric fat bike 48V": ["El-fatbike 48V", "Baiskeli ya umeme 48V"], "Electric scooter, Harley style": ["El-scooter, Harley-stil", "Skuta ya umeme, mtindo wa Harley"], "Electric moped": ["El-moped", "Mopedi ya umeme"], "Electric car, Comarth": ["Elbil, Comarth", "Gari la umeme, Comarth"], "Electric Moke, 4 seats": ["El-Moke, 4 seter", "Moke ya umeme, viti 4"], "Electric ATV": ["Elektrisk ATV", "ATV ya umeme"], "Kids’ fire truck, 2 seats": ["Brannbil for barn, 2 seter", "Gari la zimamoto la watoto, viti 2"], "Kids’ Ford Ranger 4WD": ["Ford Ranger 4WD for barn", "Ford Ranger 4WD ya watoto"], "Telescope": ["Teleskop", "Darubini"], "RC tank, 53 cm": ["RC-tanks, 53 cm", "Kifaru cha rimoti, sm 53"], "Robot dinosaur Pleo": ["Robotdinosaur Pleo", "Dinosau roboti Pleo"], "750 W motor": ["750 W motor", "Mota ya 750 W"], "1500 W, up to 70 km/h, range about 130 km": ["1500 W, opptil 70 km/t, rekkevidde ca. 130 km", "1500 W, hadi km 70/saa, umbali wa takriban km 130"], "60V/1500 W, range 80 or 140 km": ["60V/1500 W, rekkevidde 80 eller 140 km", "60V/1500 W, umbali wa km 80 au 140"], "Lithium or lead battery": ["Litium- eller blybatteri", "Betri ya lithiamu au risasi"], "2WD or 4WD, 2 or 4 seats": ["2WD eller 4WD, 2 eller 4 seter", "2WD au 4WD, viti 2 au 4"], "70–80 km/h, range 160 km": ["70–80 km/t, rekkevidde 160 km", "km 70–80/saa, umbali wa km 160"], "Rubber wheels, remote control, siren": ["Gummihjul, fjernkontroll, sirene", "Magurudumu ya mpira, rimoti, king’ora"], "Rubber wheels, remote control": ["Gummihjul, fjernkontroll", "Magurudumu ya mpira, rimoti"], "30x, 75x and 300x zoom": ["30x, 75x og 300x forstørrelse", "Ukuzaji mara 30, 75 na 300"], "Shoots pellets 30 m": ["Skyter kuler 30 m", "Hurusha risasi ndogo m 30"], "52 cm long": ["52 cm lang", "Urefu sm 52"]};
let lang="en";
const t=k=>lang==="en"||!D[k]?k:D[k][lang==="no"?0:1];
const items=[
["Electric fat bike, foldable","Bikes","🚲","750 W motor",12998],
["Electric fat bike 48V","Bikes","🚲","1500 W, up to 70 km/h, range about 130 km",15998],
["Electric scooter, Harley style","Scooters","🛵","60V/1500 W, range 80 or 140 km",12998],
["Electric moped","Scooters","🛵","Lithium or lead battery",12998],
["Electric car, Comarth","Cars","🚗","2WD or 4WD, 2 or 4 seats",89998],
["Electric Moke, 4 seats","Cars","🚙","70–80 km/h, range 160 km",89998],
["Electric ATV","ATVs","🏍️","6000 W",59998],
["Kids’ fire truck, 2 seats","For children","🚒","Rubber wheels, remote control, siren",4398],
["Kids’ Ford Ranger 4WD","For children","🛻","Rubber wheels, remote control",3598],
["Telescope","Electronics","🔭","30x, 75x and 300x zoom",2998],
["RC tank, 53 cm","Toys and robots","🎮","Shoots pellets 30 m",998],
["Robot dinosaur Pleo","Toys and robots","🦕","52 cm long",2999]];
const IMG=[
 "images/foldable-bike.jpg",
 "images/fat-bike-48v.jpg",
 "images/harley-scooter.jpg",
 "images/moped.jpg",
 "images/comarth-car.jpg",
 "images/moke.jpg",
 "images/atv.jpg",
 "images/fire-truck.jpg",
 "images/ford-ranger.jpg",
 "images/telescope.jpg",
 "images/rc-tank.jpg",
 "images/pleo.jpg"
];
items.forEach((i,n)=>i[2]=IMG[n]);
const $=id=>document.getElementById(id);
// Approximate rates, early December 2026
const CUR={en:["$",0.101],no:["kr ",1],sw:["KSh ",13.12]};
const money=n=>CUR[lang][0]+Math.round(n*CUR[lang][1]).toLocaleString("en-US");
let cat="All";
["All",...new Set(items.map(i=>i[1]))].forEach(c=>{
  const b=document.createElement("button");
  b.textContent=c;b.dataset.t=c;b.setAttribute("aria-pressed",c===cat);
  b.onclick=()=>{cat=c;[...$("cats").children].forEach(x=>x.setAttribute("aria-pressed",x===b));show()};
  $("cats").append(b);
});
function show(){
  const q=$("search").value.trim().toLowerCase(),s=+$("sort").value;
  const list=items.filter(i=>(cat==="All"||i[1]===cat)&&[i[0],i[1],i[3]].map(t).join(" ").toLowerCase().includes(q));
  if(s)list.sort((a,b)=>(a[4]-b[4])*s);
  $("count").textContent=list.length?list.length+" "+t("products"):t("No products found. Try another word or choose All.");
  $("grid").replaceChildren(...list.map(([n,,pic,info,p])=>{
    const a=document.createElement("article");
    a.innerHTML=`<img class="pic" src="${pic}" alt="${t(n)}"><h2>${t(n)}</h2><p>${t(info)}</p><div class="price">${money(p)}</div><button>${t("View details")}</button>`;
    a.querySelector("button").onclick=()=>{$("dName").textContent=t(n);$("dInfo").textContent=t(info);$("dPrice").textContent=money(p);$("box").showModal()};
    return a;
  }));
}
$("search").oninput=$("sort").onchange=show;
$("theme").onclick=()=>{
  const dark=document.documentElement.dataset.theme!=="dark";
  document.documentElement.dataset.theme=dark?"dark":"light";
  $("theme").dataset.t=dark?"Light mode":"Dark mode";$("theme").textContent=t($("theme").dataset.t);
};
const R=document.documentElement;
function apply(){
  R.style.fontSize=$("size").value+"%";
  R.style.setProperty("--lh",$("lh").value);
  R.style.setProperty("--al",$("al").value);
  R.classList.toggle("align",!!$("al").value);
  ["bold","list","links","still","noimg"].forEach(k=>R.classList.toggle(k,$(k).checked));
  R.classList.toggle("guide",$("guide_on").checked);
  R.toggleAttribute("data-high",$("high").checked);
  $("high").checked?R.dataset.contrast="high":delete R.dataset.contrast;
  document.querySelectorAll("header,main,footer").forEach(e=>e.style.filter=$("color").value);
}
$("panel").onchange=apply;
$("open").onclick=()=>{$("panel").hidden=false;$("close").focus()};
$("close").onclick=()=>{$("panel").hidden=true;$("open").focus()};
addEventListener("keydown",e=>{if(e.key==="Escape")$("panel").hidden=true});
$("reset").onclick=()=>{
  $("panel").querySelectorAll("select").forEach(x=>x.selectedIndex=0);
  $("panel").querySelectorAll("input").forEach(x=>x.checked=false);
  apply();
};
addEventListener("pointermove",e=>$("guide").style.top=e.clientY+12+"px");
$("lang").onchange=()=>{
  lang=$("lang").value;R.lang=lang;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  $("search").placeholder=t("Search products");
  show();
};
show();
