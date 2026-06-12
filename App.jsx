import { useState } from "react";

const WA_NUMBER = "447909525464";
const WA = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

const WAIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const items = [
  { id:1,  cat:"Karen Millen",             name:"Karen Millen Oriental — Red Floral",        sizes:"UK 12",       price:55, color:"#8B1A1A", tag:"Wiggle Dress",     desc:"Iconic Karen Millen cheongsam-inspired wiggle dress in bold red with cream floral print. A true early-2000s collector's piece." },
  { id:2,  cat:"Karen Millen",             name:"Karen Millen Oriental — Black Floral",       sizes:"UK 10 & 12",  price:55, color:"#1a1a1a", tag:"Wiggle Dress",     desc:"The same iconic silhouette in midnight black with white floral. Two sizes available — sleek, sophisticated, timeless." },
  { id:3,  cat:"Karen Millen",             name:"Karen Millen Blue Ruffle Midi",              sizes:"UK 12",       price:60, color:"#1a3a6b", tag:"Occasion Wear",    desc:"Cobalt blue Karen Millen midi with flutter sleeves. Perfect for weddings, races, and formal occasions." },
  { id:4,  cat:"Dresses",                  name:"Queens of Archive — 70s Red Daisy Mini",    sizes:"UK M (10–12)", price:45, color:"#C0392B", tag:"Brand New",        desc:"Brand new 70s-inspired red daisy print mini with white Peter Pan collar and black lace flower trim. Long billowing sleeves." },
  { id:5,  cat:"Dresses",                  name:"ASOS Red Fishtail Maxi",                     sizes:"UK 8",        price:40, color:"#E74C3C", tag:"Evening",          desc:"Scarlet red fishtail maxi with deep V-neck and dramatic ruffle sleeves. Show-stopping for weddings or black-tie events." },
  { id:6,  cat:"Dresses",                  name:"White Feather-Sleeve Mini",                  sizes:"UK 10",       price:42, color:"#ECE8E0", tag:"Party / Evening",  desc:"White embellished mini with dramatic flare sleeves trimmed in feathers and lace. Perfect for hen dos or a night of glamour." },
  { id:7,  cat:"Dresses",                  name:"Duck Egg Off-Shoulder Fishtail",             sizes:"UK Small",    price:50, color:"#7EC8C8", tag:"Occasion Wear",    desc:"Elegant duck egg blue off-shoulder gown with layered frill bodice and fitted fishtail skirt. Timeless and sophisticated." },
  { id:8,  cat:"Dresses",                  name:"Preen by Thornton Bregazzi — Royal Blue",   sizes:"UK M",        price:65, color:"#1F4FA3", tag:"Designer",         desc:"Rare Preen by Thornton Bregazzi designer mini in royal blue. A genuine designer archive piece with a story." },
  { id:9,  cat:"Dresses",                  name:"Royal Blue Lace-Up Open Back Maxi",         sizes:"UK Small",    price:48, color:"#2563B0", tag:"Evening",          desc:"Cobalt blue flutter-sleeve maxi with deep V-front, front split, and stunning lace-up open back. Breathtaking from behind." },
  { id:10, cat:"Dresses",                  name:"Vintage Blue Sequin Shift",                  sizes:"UK 12–14",    price:38, color:"#3B5EA6", tag:"Vintage",          desc:"Royal blue chiffon shift with black sequin yoke and keyhole back. Late 80s/90s vintage — light and effortlessly cool." },
  { id:11, cat:"Dresses",                  name:"Lipsy — Blue Strapless Sequin Midi",        sizes:"UK 10–12",    price:45, color:"#1E40AF", tag:"Evening",          desc:"Strapless royal blue Lipsy midi with beaded zigzag sequin bodice and ruched skirt. Sculpted and show-stopping." },
  { id:12, cat:"Dresses",                  name:"Blush Floral Ruched Wrap Dress",             sizes:"UK 10–12",    price:38, color:"#D4927A", tag:"Day / Occasion",   desc:"Deep V-neck wrap dress in dusty rose with cream and green florals. Ruched waist and asymmetric hem." },
  { id:13, cat:"Dresses",                  name:"Black Backless Strappy Maxi",                sizes:"UK 8–10",     price:45, color:"#1a1a1a", tag:"Evening",          desc:"Sleek black jersey maxi with plunging open back, criss-cross straps and floor-sweeping train." },
  { id:14, cat:"Dresses",                  name:"Green Peplum Midi",                          sizes:"UK 10–12",    price:45, color:"#276443", tag:"Occasion Wear",    desc:"Deep forest green structured dress with side peplum frill and thigh split. As seen worn to a wedding." },
  { id:15, cat:"Dresses",                  name:"Emerald Gatsby Fringe Dress",                sizes:"UK 10–14",    price:50, color:"#0E6655", tag:"Party / Theme",    desc:"All-over emerald green fringe one-shoulder mini. Made for Great Gatsby parties or any night you want to own the room." },
  { id:16, cat:"Dresses",                  name:"Black & Lily Floral Strapless Midi",         sizes:"UK 10",       price:42, color:"#2C2C2C", tag:"Occasion Wear",    desc:"Strapless black midi with bold painted lily florals in pink, orange and yellow. Summer wedding or races perfection." },
  { id:17, cat:"Dresses",                  name:"Sage Green Tulle Mini",                      sizes:"UK 8–10",     price:40, color:"#7DAA7D", tag:"Party / Evening",  desc:"Dreamy sage green ruched tulle babydoll mini with wide waist sash. Ethereal and floaty." },
  { id:18, cat:"Dresses",                  name:"Leopard Ruched Maxi & Mini",                 sizes:"UK 10–12",    price:38, color:"#A0784A", tag:"Party / Evening",  desc:"Same wild leopard print, two lengths. Maxi for statement energy, mini for bold unstoppable vibes." },
  { id:19, cat:"Dresses",                  name:"Burgundy Ruched Turtleneck Mini",            sizes:"UK 14–16",    price:35, color:"#6D1F2A", tag:"Party / Evening",  desc:"Deep wine-red ruched bodycon mini with draped turtleneck. Cosy, chic and absolutely knockout." },
  { id:20, cat:"Dresses",                  name:"Coral Polka Dot Pleated Midi",               sizes:"UK 12",       price:38, color:"#E8836A", tag:"Day / Occasion",   desc:"Coral wrap-top midi with sage green polka dots and accordion-pleated skirt. Perfect for garden parties or summer events." },
  { id:21, cat:"Dresses",                  name:"Spotty Halter — Races Ready",                sizes:"UK 10",       price:45, color:"#F5F0E8", tag:"Races / Occasion", desc:"Cream & black polka dot halter dress with full midi skirt. Stretchy and flattering. We can bring the dress to you." },
  { id:22, cat:"Dresses",                  name:"Black Floral Cross-Back Bodycon",            sizes:"UK 10",       price:40, color:"#1a1a1a", tag:"Party / Evening",  desc:"Black bodycon with vivid blue, pink and white floral print. Cross-strap back with gold zip." },
  { id:23, cat:"Sequins & Party",          name:"Noir Collection — Black Evening Dresses",    sizes:"Various",     price:40, color:"#111111", tag:"Evening",          desc:"Four stunning black pieces: one-shoulder mini, vintage lace top, sequin midi, and ASOS Tall corset maxi. Message to check your size." },
  { id:24, cat:"Sequins & Party",          name:"Pink 3D Rose Maxi",                          sizes:"UK 8–10",     price:55, color:"#C06080", tag:"Evening",          desc:"Show-stopping halterneck maxi covered entirely in sculpted 3D roses in deep pink and burgundy. Unforgettable." },
  { id:25, cat:"Sequins & Party",          name:"Sequin Collection — Mixed Party Dresses",    sizes:"UK 8–14",     price:38, color:"#8B6914", tag:"Party / Evening",  desc:"Gold zebra top, vintage butterfly sequin cape, black sequin mini, and multi-colour floral sequin mini. Message to check availability." },
  { id:26, cat:"Fascinators & Accessories", name:"Navy Statement Fascinator",                 sizes:"One Size",    price:15, color:"#1B2A4A", tag:"Fascinator",       desc:"Dramatic oversized navy tulle fascinator with sculpted swirl. Perfect for races, weddings, or any occasion that deserves a moment." },
  { id:27, cat:"Fascinators & Accessories", name:"Red Bow Fascinator",                        sizes:"One Size",    price:12, color:"#C0392B", tag:"Fascinator",       desc:"Bold coral-red oversized bow fascinator on comb. Pairs beautifully with the red daisy mini." },
  { id:28, cat:"Fascinators & Accessories", name:"Pink Tulle Bow Fascinator",                 sizes:"One Size",    price:12, color:"#E8A0B4", tag:"Fascinator",       desc:"Soft blush pink oversized bow fascinator. Romantic and feminine — perfect for spring weddings and Ladies Days." },
  { id:29, cat:"Fascinators & Accessories", name:"Baby Blue Bow Fascinator",                  sizes:"One Size",    price:12, color:"#A8C8E8", tag:"Fascinator",       desc:"Dreamy pale blue tulle bow fascinator. Something blue sorted." },
];

const CATS = ["All","Karen Millen","Dresses","Sequins & Party","Fascinators & Accessories"];

const s = {
  tag: { fontSize:"0.58rem", fontFamily:"'Courier New',monospace", letterSpacing:"0.1em", textTransform:"uppercase", border:"1px solid #c8b89a", color:"#9a8070", padding:"2px 7px", borderRadius:"2px" },
  btn: (bg, col, border) => ({ padding:"11px 22px", background:bg, color:col, border:`1.5px solid ${border||bg}`, borderRadius:3, fontFamily:"'Courier New',monospace", fontSize:"0.68rem", letterSpacing:"0.12em", textTransform:"uppercase", cursor:"pointer", fontWeight:700 }),
  waBtn: { display:"inline-flex", alignItems:"center", gap:7, background:"#25D366", color:"#fff", padding:"11px 20px", borderRadius:3, textDecoration:"none", fontFamily:"'Courier New',monospace", fontSize:"0.68rem", letterSpacing:"0.12em", textTransform:"uppercase", fontWeight:700 },
  label: { display:"block", fontFamily:"'Courier New',monospace", fontSize:"0.58rem", letterSpacing:"0.12em", textTransform:"uppercase", color:"#7a6a60", marginBottom:5 },
  input: (err) => ({ width:"100%", boxSizing:"border-box", padding:"9px 11px", border:err?"1.5px solid #c0392b":"1.5px solid #ddd4c8", borderRadius:3, background:"#faf8f4", fontFamily:"Georgia,serif", fontSize:"0.88rem", color:"#3a2e28", outline:"none" }),
};

function ColorSwatch({ color, name }) {
  const isDark = ["#1a1a1a","#111111","#2C2C2C"].includes(color);
  return (
    <div style={{ height:200, background:`linear-gradient(145deg, ${color}33, ${color}99)`, display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
      <div style={{ width:70, height:70, borderRadius:"50%", background:color, boxShadow:`0 6px 24px ${color}66` }} />
    </div>
  );
}

function Card({ item, onSelect }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={() => onSelect(item)}
      style={{ cursor:"pointer", background:"#faf8f4", border:hov?"1.5px solid #3a2e28":"1.5px solid #e8e0d4", borderRadius:4, overflow:"hidden", transition:"all 0.2s", transform:hov?"translateY(-3px)":"none", boxShadow:hov?"0 8px 24px rgba(58,46,40,0.12)":"0 2px 8px rgba(58,46,40,0.04)" }}>
      <div style={{ position:"relative" }}>
        <ColorSwatch color={item.color} name={item.name} />
        <div style={{ position:"absolute", top:10, left:10, background:"rgba(250,248,244,0.93)", color:"#7a6a60", fontSize:"0.52rem", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'Courier New',monospace", padding:"3px 8px", borderRadius:2 }}>{item.cat}</div>
      </div>
      <div style={{ padding:"13px 15px 16px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
          <span style={s.tag}>{item.tag}</span>
          <span style={{ fontFamily:"'Courier New',monospace", fontSize:"0.62rem", color:"#9a8070" }}>{item.sizes}</span>
        </div>
        <h3 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"0.93rem", fontWeight:700, color:"#3a2e28", margin:"6px 0 5px", lineHeight:1.2 }}>{item.name}</h3>
        <p style={{ fontFamily:"Georgia,serif", fontSize:"0.74rem", color:"#7a6a60", lineHeight:1.5, margin:"0 0 11px" }}>{item.desc}</p>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"1rem", fontWeight:700, color:"#3a2e28" }}>£{item.price}<span style={{ fontSize:"0.58rem", fontWeight:400, color:"#9a8070" }}>/rental</span></span>
          <span style={{ background:"#3a2e28", color:"#faf8f4", fontSize:"0.55rem", letterSpacing:"0.1em", textTransform:"uppercase", fontFamily:"'Courier New',monospace", padding:"5px 9px", borderRadius:2 }}>Enquire</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView]   = useState("browse");
  const [cat, setCat]     = useState("All");
  const [sel, setSel]     = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm]   = useState({ name:"", email:"", phone:"", date:"", returnDate:"", notes:"" });
  const [errors, setErrors] = useState({});

  const filtered = items.filter(i =>
    (cat === "All" || i.cat === cat) &&
    (search === "" || i.name.toLowerCase().includes(search.toLowerCase()) || i.tag.toLowerCase().includes(search.toLowerCase()))
  );

  const validate = () => {
    const e = {};
    if (!form.name.trim())         e.name  = "Required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!form.phone.trim())        e.phone = "Required";
    if (!form.date)                e.date  = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const Field = ({ label, k, type="text", ph="" }) => (
    <div style={{ marginBottom:14 }}>
      <label style={s.label}>{label}</label>
      <input type={type} value={form[k]} placeholder={ph}
        onChange={e => { setForm({...form,[k]:e.target.value}); setErrors({...errors,[k]:undefined}); }}
        style={s.input(errors[k])} />
      {errors[k] && <div style={{ fontSize:"0.6rem", color:"#c0392b", fontFamily:"'Courier New',monospace", marginTop:3 }}>{errors[k]}</div>}
    </div>
  );

  const reset = () => { setView("browse"); setSel(null); setForm({ name:"", email:"", phone:"", date:"", returnDate:"", notes:"" }); setErrors({}); };

  return (
    <div style={{ minHeight:"100vh", background:"#faf8f4", fontFamily:"Georgia,serif" }}>

      {/* HEADER */}
      <header style={{ background:"#3a2e28", padding:"16px 28px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:10 }}>
        <div onClick={reset} style={{ cursor:"pointer" }}>
          <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"1.35rem", fontWeight:700, color:"#faf8f4" }}>The Dressing Room</div>
          <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.52rem", letterSpacing:"0.22em", textTransform:"uppercase", color:"#c8a96e", marginTop:2 }}>Crosshands · West Wales</div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <a href={WA("Hi! I'd like to enquire about renting from The Dressing Room Cymru.")} target="_blank" rel="noreferrer" style={s.waBtn}>
            <WAIcon /> WhatsApp Us
          </a>
          <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.52rem", color:"#c8b89a", textAlign:"right", lineHeight:1.8 }}>
            <div>hello@dressingroomcymru.co.uk</div>
            <div>07909 525464</div>
          </div>
        </div>
      </header>

      <main style={{ maxWidth:1020, margin:"0 auto", padding:"36px 20px" }}>

        {/* BROWSE */}
        {view === "browse" && (
          <div>
            <div style={{ textAlign:"center", marginBottom:32 }}>
              <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.6rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#c8a96e", marginBottom:8 }}>The Collection</div>
              <h1 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"clamp(1.7rem,4vw,2.6rem)", fontWeight:700, color:"#3a2e28", margin:"0 0 12px", lineHeight:1.15 }}>Dress for the woman<br/>you want to be tonight.</h1>
              <p style={{ color:"#7a6a60", maxWidth:460, margin:"0 auto 18px", lineHeight:1.7, fontSize:"0.86rem" }}>Designer & vintage pieces from West Wales. Browse, find your piece, then enquire via form or WhatsApp — we reply same day.</p>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or style..."
                style={{ padding:"9px 15px", border:"1.5px solid #ddd4c8", borderRadius:3, background:"#faf8f4", fontFamily:"Georgia,serif", fontSize:"0.86rem", color:"#3a2e28", outline:"none", width:"100%", maxWidth:320, boxSizing:"border-box" }} />
            </div>

            <div style={{ display:"flex", gap:7, flexWrap:"wrap", justifyContent:"center", marginBottom:26 }}>
              {CATS.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  style={{ padding:"5px 13px", border:"1.5px solid", borderColor:cat===c?"#3a2e28":"#ddd4c8", background:cat===c?"#3a2e28":"transparent", color:cat===c?"#faf8f4":"#7a6a60", borderRadius:2, fontFamily:"'Courier New',monospace", fontSize:"0.58rem", letterSpacing:"0.1em", textTransform:"uppercase", cursor:"pointer" }}>
                  {c}
                </button>
              ))}
            </div>

            {filtered.length === 0
              ? <div style={{ textAlign:"center", padding:"60px 20px", color:"#9a8070", fontFamily:"'Courier New',monospace", fontSize:"0.7rem", letterSpacing:"0.1em" }}>No pieces found.</div>
              : <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16 }}>
                  {filtered.map(item => <Card key={item.id} item={item} onSelect={i => { setSel(i); setView("detail"); }} />)}
                </div>
            }

            <div style={{ marginTop:44, borderTop:"1px solid #e8e0d4", paddingTop:26, display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:18, textAlign:"center" }}>
              {[["Free","Dry cleaning included"],["Same day","Enquiry response"],["29","Pieces in the collection"]].map(([stat,label]) => (
                <div key={stat}>
                  <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"1.5rem", fontWeight:700, color:"#3a2e28" }}>{stat}</div>
                  <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.58rem", letterSpacing:"0.1em", textTransform:"uppercase", color:"#9a8070", marginTop:3 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DETAIL */}
        {view === "detail" && sel && (
          <div>
            <button onClick={() => setView("browse")} style={{ background:"none", border:"none", fontFamily:"'Courier New',monospace", fontSize:"0.62rem", letterSpacing:"0.1em", textTransform:"uppercase", color:"#9a8070", cursor:"pointer", marginBottom:22, padding:0 }}>← Back to collection</button>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32, alignItems:"start" }}>
              <div style={{ borderRadius:4, overflow:"hidden" }}>
                <ColorSwatch color={sel.color} name={sel.name} />
              </div>
              <div>
                <span style={s.tag}>{sel.cat}</span>
                <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"1.6rem", fontWeight:700, color:"#3a2e28", margin:"10px 0 10px", lineHeight:1.2 }}>{sel.name}</h2>
                <p style={{ color:"#7a6a60", lineHeight:1.8, marginBottom:18, fontSize:"0.9rem" }}>{sel.desc}</p>
                <div style={{ background:"#f0ece4", borderRadius:3, padding:"14px 16px", marginBottom:18 }}>
                  {[["Size",sel.sizes],["Rental price","£"+sel.price],["Dry cleaning","Included"],["Delivery","Available across West Wales"]].map(([k,v]) => (
                    <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:7, fontSize:"0.84rem" }}>
                      <span style={{ fontFamily:"'Courier New',monospace", fontSize:"0.58rem", letterSpacing:"0.08em", textTransform:"uppercase", color:"#9a8070" }}>{k}</span>
                      <span style={{ color:"#3a2e28" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background:"#3a2e28", borderRadius:3, padding:"13px 16px", marginBottom:18 }}>
                  <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.56rem", letterSpacing:"0.15em", textTransform:"uppercase", color:"#c8a96e", marginBottom:5 }}>How it works</div>
                  <p style={{ color:"#c8b89a", fontSize:"0.8rem", lineHeight:1.7, margin:0 }}>Enquire below or WhatsApp us directly. We confirm availability and arrange pick-up or delivery. Payment on collection.</p>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
                  <button onClick={() => setView("enquire")} style={{ ...s.btn("#c8a96e","#3a2e28"), width:"100%", padding:"13px" }}>Send an Enquiry</button>
                  <a href={WA(`Hi! I'm interested in renting "${sel.name}" (${sel.sizes}) from The Dressing Room Cymru. Is it available?`)}
                    target="_blank" rel="noreferrer"
                    style={{ ...s.waBtn, justifyContent:"center", width:"100%", boxSizing:"border-box", padding:"12px" }}>
                    <WAIcon /> WhatsApp Us Directly
                  </a>
                  <button onClick={() => setView("browse")} style={{ ...s.btn("transparent","#9a8070","#ddd4c8"), width:"100%", padding:"10px" }}>← Back to Collection</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRY FORM */}
        {view === "enquire" && sel && (
          <div style={{ maxWidth:500, margin:"0 auto" }}>
            <button onClick={() => setView("detail")} style={{ background:"none", border:"none", fontFamily:"'Courier New',monospace", fontSize:"0.62rem", letterSpacing:"0.1em", textTransform:"uppercase", color:"#9a8070", cursor:"pointer", marginBottom:22, padding:0 }}>← Back to dress</button>
            <div style={{ display:"flex", gap:12, alignItems:"center", background:"#f0ece4", borderRadius:3, padding:"11px 13px", marginBottom:22 }}>
              <div style={{ width:48, height:48, borderRadius:3, background:sel.color, flexShrink:0 }} />
              <div>
                <div style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"0.93rem", fontWeight:700, color:"#3a2e28" }}>{sel.name}</div>
                <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.56rem", color:"#9a8070", letterSpacing:"0.08em", textTransform:"uppercase", marginTop:2 }}>{sel.sizes} · £{sel.price}/rental</div>
              </div>
            </div>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"1.45rem", color:"#3a2e28", marginBottom:5 }}>Send an Enquiry</h2>
            <p style={{ color:"#7a6a60", fontSize:"0.84rem", lineHeight:1.7, marginBottom:20 }}>Fill in your details and preferred dates. No payment needed — just a quick chat to get things organised.</p>
            <Field label="Your Name"    k="name"  ph="Jane Davies" />
            <Field label="Email"        k="email" type="email" ph="jane@example.com" />
            <Field label="Phone Number" k="phone" type="tel"   ph="07700 000000" />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:13, marginBottom:14 }}>
              <div>
                <label style={s.label}>Desired Date</label>
                <input type="date" value={form.date} onChange={e => { setForm({...form,date:e.target.value}); setErrors({...errors,date:undefined}); }} style={s.input(errors.date)} />
                {errors.date && <div style={{ fontSize:"0.6rem", color:"#c0392b", fontFamily:"'Courier New',monospace", marginTop:3 }}>{errors.date}</div>}
              </div>
              <div>
                <label style={s.label}>Return Date</label>
                <input type="date" value={form.returnDate} onChange={e => setForm({...form,returnDate:e.target.value})} style={s.input(false)} />
              </div>
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={s.label}>Anything else? (optional)</label>
              <textarea value={form.notes} onChange={e => setForm({...form,notes:e.target.value})} rows={3}
                placeholder="Your occasion, delivery area, size questions..."
                style={{ ...s.input(false), resize:"vertical" }} />
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
              <button onClick={() => { if (validate()) setView("sent"); }} style={{ ...s.btn("#3a2e28","#faf8f4"), width:"100%", padding:"13px" }}>Send Enquiry →</button>
              <a href={WA(`Hi! I'd like to enquire about renting "${sel.name}" from The Dressing Room Cymru.`)}
                target="_blank" rel="noreferrer"
                style={{ ...s.waBtn, justifyContent:"center", width:"100%", boxSizing:"border-box", padding:"12px" }}>
                <WAIcon /> Or WhatsApp Us Instead
              </a>
            </div>
          </div>
        )}

        {/* CONFIRMATION */}
        {view === "sent" && sel && (
          <div style={{ textAlign:"center", maxWidth:460, margin:"0 auto", padding:"20px 0 40px" }}>
            <div style={{ width:68, height:68, borderRadius:"50%", background:"#3a2e28", margin:"0 auto 22px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.8rem", color:"#faf8f4" }}>✓</div>
            <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.6rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#c8a96e", marginBottom:8 }}>Enquiry Sent</div>
            <h2 style={{ fontFamily:"'Playfair Display',Georgia,serif", fontSize:"1.9rem", fontWeight:700, color:"#3a2e28", margin:"0 0 12px" }}>We'll be in touch soon.</h2>
            <p style={{ color:"#7a6a60", lineHeight:1.7, marginBottom:22, fontSize:"0.88rem" }}>
              Thanks <strong>{form.name}</strong> — your enquiry about <em>{sel.name}</em> has been received. We'll reply to <strong>{form.email}</strong> within a few hours.
            </p>
            <div style={{ background:"#f0ece4", borderRadius:4, padding:18, textAlign:"left", marginBottom:22 }}>
              {[["Dress",sel.name],["Size",sel.sizes],["Rental from","£"+sel.price],["Date",form.date]].concat(form.returnDate?[["Return",form.returnDate]]:[]).map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:7, fontSize:"0.84rem" }}>
                  <span style={{ fontFamily:"'Courier New',monospace", fontSize:"0.58rem", letterSpacing:"0.08em", textTransform:"uppercase", color:"#9a8070" }}>{k}</span>
                  <span style={{ color:"#3a2e28" }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10, marginBottom:22 }}>
              <a href={WA(`Hi! I just sent an enquiry about "${sel.name}" — following up on WhatsApp too!`)}
                target="_blank" rel="noreferrer" style={s.waBtn}>
                <WAIcon /> Also Message Us on WhatsApp
              </a>
              <div style={{ fontFamily:"'Courier New',monospace", fontSize:"0.58rem", color:"#9a8070" }}>
                or email <span style={{ color:"#3a2e28" }}>hello@dressingroomcymru.co.uk</span>
              </div>
            </div>
            <button onClick={reset} style={s.btn("#3a2e28","#faf8f4")}>Browse More →</button>
          </div>
        )}

      </main>

      <footer style={{ background:"#3a2e28", color:"#c8b89a", padding:"20px 28px", textAlign:"center", fontFamily:"'Courier New',monospace", fontSize:"0.58rem", letterSpacing:"0.1em", textTransform:"uppercase", lineHeight:2 }}>
        <div style={{ color:"#faf8f4", fontFamily:"'Playfair Display',Georgia,serif", fontSize:"0.9rem", fontWeight:700, marginBottom:3 }}>The Dressing Room Cymru</div>
        <div>hello@dressingroomcymru.co.uk · 07909 525464 · Crosshands, West Wales</div>
        <div style={{ marginTop:5, color:"#7a6a60" }}>© 2025 The Dressing Room Cymru · All pieces professionally cleaned between rentals</div>
      </footer>
    </div>
  );
}
