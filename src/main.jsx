import React, {useEffect, useState} from "react";
import {createRoot} from "react-dom/client";
import {Menu, X, Phone, MessageCircle, MapPin, Clock, Gem, Wrench, Sparkles, Heart, ChevronRight, ShieldCheck, Languages} from "lucide-react";
import "./styles.css";

const phone="9993927404";
const whatsapp="919993927404";
const wa=(msg="Namaste Shanu Jewellers, mujhe jewellery ke baare mein jankari chahiye.")=>`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;

const collections=[
["Gold Jewellery","Timeless designs for weddings, festivals and everyday elegance.","https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80"],
["Silver Jewellery","Beautiful silver ornaments and traditional favourites.","https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80"],
["Bridal Jewellery","Statement pieces for weddings and memorable celebrations.","https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80"],
["Necklaces & Haar","Classic and contemporary neckwear for every occasion.","https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80"],
["Rings","Elegant rings, ready-made and made to order.","https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80"],
["Earrings & Jhumkas","Graceful earrings inspired by Indian tradition.","https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80"],
["Bangles & Kangan","Traditional bangles that complete every festive look.","https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80"],
["Payal & Bichhiya","Delicate silver designs rooted in tradition.","https://images.unsplash.com/photo-1627293509201-cd0c780043e6?auto=format&fit=crop&w=900&q=80"]
];

const copy={
en:{home:"Home",collections:"Collections",services:"Services",about:"About Us",visit:"Visit Shop",hero:"Tradition, Trust & Timeless Beauty",sub:"Beautiful jewellery and trusted service for Raigaon and nearby villages.",explore:"Explore Collection",visitBtn:"Visit Our Shop",trust:"Serving Raigaon and nearby villages with care, quality and personal service.",collTitle:"Explore Our Collections",collSub:"Discover traditional favourites and modern designs. Contact us for availability and today’s price.",servicesTitle:"Our Jewellery Services",bridal:"Jewellery for Your Special Moments",aboutTitle:"A Local Jeweller, Close to Home",nearby:"Serving Raigaon & Nearby Villages",contact:"Visit Shanu Jewellers"},
hi:{home:"होम",collections:"कलेक्शन",services:"सेवाएँ",about:"हमारे बारे में",visit:"दुकान आएँ",hero:"परंपरा, विश्वास और सदाबहार सुंदरता",sub:"रायगांव और आसपास के गांवों के लिए सुंदर आभूषण और भरोसेमंद सेवा।",explore:"कलेक्शन देखें",visitBtn:"हमारी दुकान आएँ",trust:"रायगांव और आसपास के गांवों में गुणवत्ता और व्यक्तिगत सेवा के साथ।",collTitle:"हमारे आभूषण कलेक्शन",collSub:"पारंपरिक और आधुनिक डिज़ाइन देखें। उपलब्धता और आज की कीमत के लिए संपर्क करें।",servicesTitle:"हमारी ज्वेलरी सेवाएँ",bridal:"आपके खास पलों के लिए आभूषण",aboutTitle:"आपके पास, आपका स्थानीय ज्वेलर",nearby:"रायगांव और आसपास के गांवों की सेवा में",contact:"शानू ज्वेलर्स आएँ"}
};

function App(){
 const [open,setOpen]=useState(false), [lang,setLang]=useState("en");
 const t=copy[lang];
 useEffect(()=>{const obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.12});document.querySelectorAll(".reveal").forEach(x=>obs.observe(x));return()=>obs.disconnect()},[]);
 return <div>
  <div className="topbar">Village & Post Raigaon, District Satna, Madhya Pradesh <span>•</span> Open daily 9 AM–8 PM</div>
  <header>
   <a className="brand" href="#home"><span className="monogram">SJ</span><span><b>Shanu Jewellers</b><small>RAIGAON</small></span></a>
   <nav className={open?"open":""}>{["home","collections","services","about","visit"].map(k=><a key={k} href={"#"+k} onClick={()=>setOpen(false)}>{t[k]}</a>)}</nav>
   <div className="header-actions"><button className="lang" onClick={()=>setLang(lang==="en"?"hi":"en")}><Languages size={17}/>{lang==="en"?"हिंदी":"English"}</button><a className="btn gold desktop" href={wa()} target="_blank"><MessageCircle size={17}/> WhatsApp</a><button className="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </header>

  <main>
   <section id="home" className="hero">
    <div className="hero-overlay"></div><div className="ornament">✦</div>
    <div className="hero-content reveal"><p className="eyebrow">RAIGAON • SATNA</p><h1>Shanu <span>Jewellers</span></h1><h2>{t.hero}</h2><p>{t.sub}</p>
    <div className="hero-buttons"><a className="btn gold" href="#collections">{t.explore}<ChevronRight size={18}/></a><a className="btn outline" href="#visit"><MapPin size={18}/>{t.visitBtn}</a></div>
    <div className="trust"><ShieldCheck/> {t.trust}</div></div>
   </section>

   <section id="collections" className="section cream"><div className="section-head reveal"><p className="eyebrow">OUR JEWELLERY</p><h2>{t.collTitle}</h2><p>{t.collSub}</p></div>
    <div className="grid">{collections.map((c,i)=><article className="card reveal" key={c[0]}><div className="image"><img loading="lazy" src={c[2]} alt={c[0]}/><span>View Design</span></div><div className="card-body"><h3>{c[0]}</h3><p>{c[1]}</p><a href={wa(`Namaste Shanu Jewellers, mujhe ${c[0]} collection ke baare mein jankari chahiye.`)} target="_blank">Enquire on WhatsApp <ChevronRight size={16}/></a></div></article>)}</div>
   </section>

   <section id="services" className="section"><div className="section-head reveal"><p className="eyebrow">CRAFT & CARE</p><h2>{t.servicesTitle}</h2></div>
    <div className="services">
     <div className="service reveal"><Gem/><h3>Ready-made Jewellery</h3><p>Explore available gold and silver jewellery designs for everyday wear and special occasions.</p></div>
     <div className="service reveal"><Sparkles/><h3>Made-to-order Jewellery</h3><p>Share your preferred design and discuss a custom jewellery order suited to your requirements.</p></div>
     <div className="service reveal"><Wrench/><h3>Jewellery Repair</h3><p>Repair services for jewellery, including common wear, fitting and restoration requirements.</p></div>
    </div><div className="center reveal"><a className="btn wine" href={wa("Namaste Shanu Jewellers, mujhe ek special jewellery design/order ke baare mein baat karni hai.")} target="_blank">Discuss Your Requirement</a></div>
   </section>

   <section className="bridal"><div className="bridal-content reveal"><p className="eyebrow">WEDDINGS • FESTIVALS • CELEBRATIONS</p><h2>{t.bridal}</h2><p>Explore elegant designs for weddings, engagements, festivals, family celebrations and memorable occasions.</p><div><a className="btn gold" href="#collections">Explore Bridal Collection</a><a className="btn outline" href="#visit">Plan Your Visit</a></div></div></section>

   <section id="about" className="section cream about"><div className="about-img reveal"><img loading="lazy" src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80" alt="Traditional jewellery display"/></div><div className="about-copy reveal"><p className="eyebrow">ABOUT US</p><h2>{t.aboutTitle}</h2><p>Shanu Jewellers is a local jewellery shop based in Raigaon, serving customers from Raigaon and surrounding villages. We offer ready-made jewellery, made-to-order jewellery and jewellery repair with friendly, personalised service.</p><p>Whether you are selecting jewellery for a wedding, festival, special occasion, gift or everyday use, you are warmly invited to visit our shop and explore the collection.</p><a className="text-link" href="#visit">Plan your visit <ChevronRight size={17}/></a></div></section>

   <section className="section nearby"><div className="section-head reveal"><p className="eyebrow">OUR COMMUNITY</p><h2>{t.nearby}</h2><p>Customers from Raigaon and surrounding villages are warmly invited to explore our latest jewellery collections.</p></div><div className="villages reveal">{["Raigaon","Sahipura","Kalhari","Naryanpur","Shivpur","Bhatgawa","Nearby Villages"].map(v=><span key={v}><MapPin size={15}/>{v}</span>)}</div></section>

   <section id="visit" className="visit section"><div className="visit-card reveal"><p className="eyebrow">CONTACT & DIRECTIONS</p><h2>{t.contact}</h2><div className="info"><MapPin/><div><b>Village & Post Raigaon</b><p>District Satna, Madhya Pradesh, India</p></div></div><div className="info"><Clock/><div><b>Open Monday–Sunday</b><p>9:00 AM to 8:00 PM</p></div></div><div className="info"><Phone/><div><b>99939 27404</b><p>Alternate: 83494 97404</p></div></div><div className="contact-buttons"><a className="btn gold" href={wa()} target="_blank"><MessageCircle/>WhatsApp Us</a><a className="btn outline-dark" href={`tel:+91${phone}`}><Phone/>Call Now</a></div></div>
    <div className="map-placeholder reveal"><MapPin size={46}/><h3>Google Maps location coming soon</h3><p>The exact shop pin will be added when available.</p></div>
   </section>
  </main>

  <footer><div className="footer-brand"><span className="monogram">SJ</span><h3>Shanu Jewellers</h3><p>Tradition, Trust & Timeless Beauty</p></div><div><h4>Quick Links</h4><a href="#collections">Collections</a><a href="#services">Services</a><a href="#about">About Us</a></div><div><h4>Contact</h4><a href={`tel:+91${phone}`}>+91 99939 27404</a><a href="tel:+918349497404">+91 83494 97404</a><p>Raigaon, Satna, M.P.</p></div><div><h4>Shop Hours</h4><p>Monday–Sunday</p><p>9:00 AM–8:00 PM</p></div><div className="copyright">© 2026 Shanu Jewellers. All rights reserved.</div></footer>
  <div className="floating"><a href={`tel:+91${phone}`} aria-label="Call Shanu Jewellers"><Phone/></a><a className="wa" href={wa()} target="_blank" aria-label="WhatsApp Shanu Jewellers"><MessageCircle/></a></div>
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
