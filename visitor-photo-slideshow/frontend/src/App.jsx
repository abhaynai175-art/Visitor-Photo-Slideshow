import { useEffect, useState } from "react";
import { Camera, MonitorPlay, ImagePlus, UploadCloud, ShieldCheck, CheckCircle2, Users } from "lucide-react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";
const SLIDE_MS = 8000;

function VisitorPage() {
  const [name,setName]=useState(""); const [email,setEmail]=useState("");
  const [visitor,setVisitor]=useState(null); const [returning,setReturning]=useState(false);
  const [files,setFiles]=useState([]); const [consent,setConsent]=useState(false);
  const [busy,setBusy]=useState(false); const [message,setMessage]=useState(""); const [error,setError]=useState("");
  async function register(e) {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const r=await fetch(`${API}/api/visitors/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email})});
      const d=await r.json(); if(!r.ok) throw new Error(d.message||"Registration failed.");
      setVisitor(d.visitor); setReturning(d.returning);
      setMessage(d.returning ? `Welcome back, ${d.visitor.name}. Your previous photos are still in the slideshow.` : `Welcome, ${d.visitor.name}. You can upload your photos now.`);
    } catch(e){setError(e.message)} finally{setBusy(false)}
  }
  async function upload(e) {
    e.preventDefault(); setError(""); setMessage("");
    if(!visitor) return setError("Register first."); if(!consent) return setError("Please confirm consent.");
    if(!files.length) return setError("Choose at least one photo.");
    if(files.length>5) return setError("Choose a maximum of five photos.");
    for(const f of files){if(!["image/jpeg","image/png","image/webp"].includes(f.type))return setError(`${f.name}: unsupported format.`);if(f.size>5*1024*1024)return setError(`${f.name}: larger than 5 MB.`)}
    setBusy(true);
    try {
      const body=new FormData(); body.append("visitorId",visitor.id); body.append("consent","true"); files.forEach(f=>body.append("photos",f));
      const r=await fetch(`${API}/api/photos/upload`,{method:"POST",body}); const d=await r.json();
      if(!r.ok) throw new Error(d.message||"Upload failed.");
      setMessage(`${d.message} Your photos have been added to the slideshow.`); setFiles([]); setConsent(false);
      document.getElementById("photos").value="";
    } catch(e){setError(e.message)} finally{setBusy(false)}
  }
  return <main className="shell">
    <nav className="nav"><a className="brand" href="/"><span className="brandmark"><Camera size={19}/></span> Welcome Moments</a><a className="displayLink" href="/display"><MonitorPlay size={17}/> Open TV display</a></nav>
    <section className="hero"><div className="eyebrow"><i/> A WALL OF HAPPY MEMORIES</div><h1>Every visit deserves<br/><em>a moment to remember.</em></h1><p>Share a few photos and let everyone enjoy the memories on our welcome screen.</p><div className="pills"><span><ShieldCheck size={15}/> Consent-first sharing</span><span><MonitorPlay size={15}/> Live slideshow</span></div></section>
    <section className="cards">
      <article className="card"><div className="cardHead"><b>01</b><div><h2>Tell us who's visiting</h2><p>We'll use your email to recognize you next time.</p></div></div>
        <form onSubmit={register} className="fields"><label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Aanya Patel" maxLength="80" required disabled={!!visitor}/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required disabled={!!visitor}/></label>
        {!visitor?<button className="primary" disabled={busy}>{busy?"Please wait…":"Continue"} <span>→</span></button>:<button type="button" className="secondary" onClick={()=>{setVisitor(null);setMessage("");setError("")}}>Use a different visitor</button>}</form>
        {visitor&&<div className="registered"><CheckCircle2 size={17}/>{returning?"Returning visitor recognized":"Visitor registered"} · {visitor.name}</div>}
      </article>
      <article className={`card ${!visitor?"dim":""}`}><div className="cardHead"><b>02</b><div><h2>Add your photos</h2><p>Share up to five photos at a time.</p></div></div>
        <form onSubmit={upload} className="fields"><label className="drop" htmlFor="photos"><ImagePlus size={29}/><strong>{files.length?`${files.length} photo(s) selected`:"Choose your photos"}</strong><small>JPG, PNG or WebP · 5 MB maximum each</small><input id="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={!visitor} onChange={e=>setFiles(Array.from(e.target.files||[]))}/></label>
        {files.length>0&&<ul className="filelist">{files.map(f=><li key={f.name+f.size}>{f.name}<span>{(f.size/1048576).toFixed(2)} MB</span></li>)}</ul>}
        <label className="consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} disabled={!visitor}/><span>I confirm that I have permission from every identifiable person in these photos to display them publicly.</span></label>
        <button className="primary" disabled={!visitor||busy}>{busy?"Uploading…":"Upload photos"} <UploadCloud size={17}/></button></form>
      </article>
    </section>
    {message&&<div className="alert success"><CheckCircle2 size={18}/>{message}</div>}{error&&<div className="alert error">{error}</div>}
    <aside className="privacy"><ShieldCheck size={21}/><div><strong>Your memories, shared respectfully</strong><p>Only upload photos that are okay to show publicly. Don't upload private or sensitive images. Ask the event organizer about removing a photo.</p></div></aside>
    <footer>WELCOME MOMENTS <span>·</span> A shared slideshow of good memories</footer>
  </main>;
}
function DisplayPage(){
  const [photos,setPhotos]=useState([]); const [index,setIndex]=useState(0); const [error,setError]=useState("");
  useEffect(()=>{let active=true;const load=async()=>{try{const r=await fetch(`${API}/api/photos/slideshow`);if(!r.ok)throw Error("Unable to load photos.");const data=await r.json();if(active){setPhotos(old=>{const current=old[index]?.id;const next=current?data.findIndex(p=>p.id===current):0;setIndex(Math.max(0,next));return data});setError("")}}catch(e){if(active)setError(e.message)}};
    load();const timer=setInterval(load,15000);return()=>{active=false;clearInterval(timer)}},[]);
  useEffect(()=>{if(photos.length<2)return;const t=setInterval(()=>setIndex(i=>(i+1)%photos.length),SLIDE_MS);return()=>clearInterval(t)},[photos.length]);
  const photo=photos[index];
  return <main className="display"><header className="displayNav"><a href="/">← Visitor upload</a><span><i/> LIVE MEMORY WALL</span><span>{photos.length} {photos.length===1?"PHOTO":"PHOTOS"}</span></header>
    {photo?<section className="stage" key={photo.id}><img src={photo.url} alt="Shared visitor memory"/><div className="shade"><div><small>SHARED MOMENTS</small><h1>Memories make us feel at home.</h1></div></div></section>:<section className="empty"><div className="emptyIcon"><Users size={35}/></div><h1>Your memory wall starts here.</h1><p>Be the first to share a photo.</p>{error&&<small>{error}</small>}<a href="/">Upload a photo →</a></section>}
    <footer className="displayFoot"><span>WELCOME MOMENTS</span><span>{photo?`${String(index+1).padStart(2,"0")} / ${String(photos.length).padStart(2,"0")}`:"WAITING FOR PHOTOS"}</span></footer>
  </main>;
}
export default function App(){return location.pathname==="/display"?<DisplayPage/>:<VisitorPage/>}
