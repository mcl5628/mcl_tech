import React from 'react';
import { categories, projects, site } from './projects.js';
import { formatProjectBrief, projectWhatsAppUrl } from './projectBrief.js';

const asset = (name) => `${import.meta.env.BASE_URL}${name}`;
const paths = {
  arrow: <><path d="M5 12h14M12 5l7 7-7 7"/></>,
  up: <><path d="M6 18 18 6M6 6h12v12"/></>,
  down: <><path d="M12 5v14M5 12l7 7 7-7"/></>,
  menu: <><path d="M4 8h16M4 16h16"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
  spark: <><path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></>,
  check: <><path d="m4 12 5 5L20 6"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
};
function Icon({name, size = 18, ...props}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name] || paths.arrow}</svg>;
}
const socialIcons = [
  { key: 'x', label: 'X', color: '#f4f4fa', path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933ZM17.61 20.644h2.039L6.488 3.24H4.3l13.31 17.404Z' },
  { key: 'tiktok', label: 'TikTok', color: '#69e8e6', path: 'M16.6 0c.4 3.4 2.3 5.4 5.6 5.6v3.9a10.1 10.1 0 0 1-5.6-1.7v8.1a8.1 8.1 0 1 1-8.1-8.1c.6 0 1.1.1 1.6.2v4a4.2 4.2 0 1 0 2.5 3.9V0h4Z' },
  { key: 'instagram', label: 'Instagram', color: '#ec82c7', path: 'M7 0h10a7 7 0 0 1 7 7v10a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7V7a7 7 0 0 1 7-7Zm0 2.2A4.8 4.8 0 0 0 2.2 7v10A4.8 4.8 0 0 0 7 21.8h10a4.8 4.8 0 0 0 4.8-4.8V7A4.8 4.8 0 0 0 17 2.2H7Zm11.5 1.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 5.8a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4Zm0 2.2a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z' },
  { key: 'facebook', label: 'Facebook', color: '#70a6ff', path: 'M24 12.1A12 12 0 1 0 10.1 24v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-1.9.9-1.9 1.9v2.3h3.3l-.5 3.5h-2.8V24A12 12 0 0 0 24 12.1Z' },
  { key: 'whatsapp', label: 'WhatsApp', color: '#63e6a0', path: 'M12.04 0A11.9 11.9 0 0 0 1.75 17.9L.06 24l6.25-1.64A11.96 11.96 0 1 0 12.04 0Zm0 21.91a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.89 9.89 0 1 1 8.35 4.61Zm5.44-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z' },
  { key: 'linkedin', label: 'LinkedIn', color: '#74b9ff', path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V9H7.1v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z' },
];
function SocialLinks() {
  return <nav className="footer-socials" aria-label="Social media">{socialIcons.map(({key,label,color,path}) => {
    const url = site[key];
    const icon = <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={path} fillRule="evenodd"/></svg>;
    const className = `social-icon social-${key}`;
    return url ? <a key={key} className={className} style={{'--social-color':color}} href={url} target="_blank" rel="noopener noreferrer" aria-label={key==='whatsapp'?'Chat with MCL Tech on WhatsApp':label} title={label}>{icon}</a> : <span key={key} className={`${className} social-pending`} style={{'--social-color':color}} role="img" aria-label={`${label} (profile link not configured)`} title={`${label} - profile link coming soon`}>{icon}</span>;
  })}</nav>;
}
const Dots = () => <span className="window-dots"><i/><i/><i/></span>;
const SectionTag = ({num,children}) => <div className="section-tag"><span>{num} /</span><span className="tag-line"/>{children}</div>;
function Logo() {
  return <a className="brand" href="#home" aria-label="MCL Tech home"><span className="brand-img"><img src={asset('mcl-icon.webp')} alt=""/></span><span>mcl<span className="brand-tech">tech.</span></span></a>;
}
function tilt(e) {
  if (window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return;
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX-r.left)/r.width - .5, y = (e.clientY-r.top)/r.height - .5;
  el.style.setProperty('--rx', `${-y*8}deg`); el.style.setProperty('--ry', `${x*10}deg`);
  el.style.setProperty('--mx', `${(x+.5)*100}%`); el.style.setProperty('--my', `${(y+.5)*100}%`);
}
function resetTilt(e) { const el = e.currentTarget; el.style.setProperty('--rx','0deg'); el.style.setProperty('--ry','0deg'); el.style.setProperty('--mx','50%'); el.style.setProperty('--my','50%'); }
function HeroScene() {
  return <div className="scene-wrap" onPointerMove={tilt} onPointerLeave={resetTilt}>
    <div className="scene">
      <div className="scene-grid"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
      <div className="scene-hud"><span><i/> MCL / STUDIO</span><span>FIG. 01</span></div>
      <div className="logo-object"><img src={asset('mcl-emblem.webp')} alt="MCL Tech's purple and cyan abstract emblem"/></div>
      <div className="floating-note note-top"><span className="note-icon"><Icon name="layers" size={20}/></span><div><small>DESIGN SYSTEM</small><strong>Built to evolve.</strong></div></div>
      <div className="floating-note note-bottom"><span className="note-icon cyan"><Icon name="code" size={20}/></span><div><small>DEVELOPMENT</small><strong>Ideas into action.</strong></div></div>
      <span className="scene-coordinate">X 24.06 / Y 08.12</span><div className="scene-caption"><span>THE MCL MARK</span><span>FORM <i/> FUNCTION</span></div>
    </div>
    <div className="scene-foot"><span><span className="tiny-cross">+</span> An evolving digital studio.</span><span>INTERACTIVE OBJECT <Icon name="up" size={12}/></span></div>
  </div>;
}
function EstatePreview() {
  return <div className="mock estate-mock"><div className="mock-top"><Dots/><span>estate / workspace</span><span className="mock-live">●</span></div><div className="estate-ui"><aside><b><i/> estate.</b>{['Overview','Attendance','Green leaf','Payroll','Payments'].map((s,i)=><div className={i===0?'mock-selected':''} key={s}><span className="mini-sq"/>{s}</div>)}</aside><div className="estate-main"><div className="mock-title">Estate overview<small>Weekly operations</small></div><div className="mini-stats">{[['Workers','148'],['Green leaf','2,460'],['Attendance','96%']].map(([label,value])=><div key={label}><small>{label}</small><b>{value}</b></div>)}</div><div className="mini-chart"><div><b>Weekly activity</b><small> MON — SAT</small></div><div className="bars">{[45,72,58,88,65,96,74,89,58,78,68,92].map((v,i)=><i key={i} style={{height:v+'%'}}/>)}</div></div><div className="mini-table"><span>Worker payment status</span><i/><i/></div></div></div></div>;
}
function ZenoPreview() {
  return <div className="zeno-display"><div className="zeno-halo"/><div className="mock zeno-mock"><div className="mock-top"><Dots/><span>zeno / chat</span></div><div className="zeno-ui"><div className="zeno-side"><b>zeno<span>.</span></b><small>DISCOVER</small>{['#bda1ff','#eea8ae','#7fe5d7','#99bbff'].map((c,i)=><div className="zeno-person" key={c}><span style={{background:c}}>{['A','J','M','S'][i]}</span><i/><i className="zeno-dot"/></div>)}</div><div className="zeno-conversation"><div className="chat-head"><div className="chat-avatar">A</div><div><b>Alex</b><small>Online</small></div></div><div className="bubble">Hey! How's your day?</div><div className="bubble right">Pretty good ✨</div><div className="bubble">Nice to meet you!</div><div className="chat-input">Write a message <span>➜</span></div></div></div></div><div className="phone"><div className="phone-notch"/><div className="phone-brand">zeno<span>.</span></div><div className="phone-avatar">Z</div><b>Say hello.</b><small>Discover new connections.</small><div className="phone-btn">Explore people ↗</div></div></div>;
}
function AgroPreview() {
  return <div className="mock agro-mock"><div className="mock-top"><Dots/><span>buhungiro / nursery</span></div><div className="agro-ui"><div className="agro-nav"><b>BUHUNGIRO<span>AGRO</span></b><small>Home　 Plants　 Contact</small></div><div className="agro-hero"><div><span>ROOTED IN NATURE</span><b>Good things<br/> grow here.</b><small>Healthy seedlings. Strong roots.</small><i>Explore plants ↗</i></div><svg viewBox="0 0 170 190" aria-hidden="true"><defs><linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8fae72"/><stop offset="1" stopColor="#275b38"/></linearGradient></defs><path d="M82 177C77 103 100 52 110 15M82 147C45 115 27 84 18 56M87 112C114 97 139 66 147 39" fill="none" stroke="#426747" strokeWidth="3"/><path d="M107 58Q73 29 109 5Q133 34 107 58ZM88 104Q45 100 45 55Q85 59 88 104ZM57 127Q5 124 11 71Q48 78 57 127ZM102 92Q123 38 156 32Q159 82 102 92ZM88 145Q117 97 157 103Q142 150 88 145Z" fill="url(#leaf)"/><path d="M53 162h67l-10 28H63z" fill="#a77b54"/></svg></div><div className="agro-bottom"><span>01 / SEEDLINGS</span><span>02 / NURSERY</span><span>03 / GROWTH</span></div></div></div>;
}
// The linked projects have original thematic cover art, not simulated screenshots.
const coverSymbols = {
  travel: <><circle cx="65" cy="23" r="11" fill="currentColor" stroke="none"/><path d="M6 75 35 29l20 26 12-15 27 35H6Z"/><path d="m23 49 12-20 20 26m-43 27h80M30 92h40"/><path opacity=".45" d="M35 29 48 75M67 40l9 35"/></>,
  gaming: <><path d="m24 31 15-8h22l15 8 12 35q4 16-9 16l-17-15H38L21 82Q8 82 12 66Z"/><path d="M26 47h18M35 38v18"/><circle cx="66" cy="43" r="3.5" fill="currentColor"/><circle cx="76" cy="53" r="3.5" fill="currentColor"/><path opacity=".45" d="M39 10h22M50 85v8"/></>,
  journal: <><rect x="20" y="12" width="63" height="76" rx="8"/><path d="M35 12v76M16 27h10m-10 15h10m-10 15h10m-10 15h10M44 72h29"/><path d="m44 57 8-11 8 5 13-19m-10 0h10v10"/><path opacity=".45" d="M44 26h19"/></>,
  pulse: <><circle cx="50" cy="50" r="41" opacity=".28"/><circle cx="50" cy="50" r="31" opacity=".28"/><path d="M5 53h19l10-23 15 42 14-33 9 14h23" strokeWidth="4"/><path opacity=".45" d="M50 5v13m0 64v13M5 19h14m62 62h14"/></>,
  sacco: <><path d="M50 8 86 26v47L50 92 14 73V26Z" opacity=".6"/><path d="M50 78V42m0 13Q26 55 26 32q24 0 24 23Zm0 9q24 0 24-23-24 0-24 23Z"/><path d="M50 42q-15-13 0-25 15 12 0 25ZM28 78h44"/></>,
  market: <><path d="M10 48 45 17l35 31M20 42v38h30V57h18v23h17V42"/><path d="M49 79h43v-9l-8-13H66l-9 13-8 3Z" fill="#302323"/><circle cx="61" cy="81" r="5" fill="#302323"/><circle cx="82" cy="81" r="5" fill="#302323"/><path opacity=".5" d="M29 48h10v12H29ZM70 19h15v18"/></>,
  hotel: <><path d="M10 20h60v50H10z" fill="#9c3805"/><path d="M10 20h60v50H10z" fill="none" stroke="#fff" strokeWidth="2"/><path d="M20 30h40v30H20z" fill="#fff"/><path d="M20 30h40v30H20z" fill="none" stroke="#9c3805" strokeWidth="2"/><path d="M30 40h20v10H30z" fill="#9c3805"/><path d="M30 40h20v10H30z" fill="none" stroke="#fff" strokeWidth="2"/></>,
};
function LiveProjectCover({project}) {
  return <div className={`live-cover cover-${project.cover}`} style={{'--cover-accent':project.color}}>
    <div className="cover-grid"/><div className="cover-orbit"/><div className="cover-orbit second"/>
    <div className="cover-content"><div className="cover-emblem"><svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{coverSymbols[project.cover]}</svg></div><div className="cover-name">{project.coverTitle}</div><span className="cover-line">{project.coverLine}</span></div>
    <div className="cover-caption"><span>MCL / SELECTED WORK</span><span>ARTWORK</span></div>
  </div>;
}
function ProjectPreview({project}) {
  return <div className={`project-art art-${project.id}`}><span className="art-index">/ {project.number}</span><span className="art-label">{project.image?'SCREENSHOT':project.cover?'PROJECT ARTWORK':'CONCEPT PREVIEW'}</span>{project.image ? <img className="real-project-image" src={project.image} alt={`${project.title} screenshot`}/> : project.cover ? <LiveProjectCover project={project}/> : project.id==='estate' ? <EstatePreview/> : project.id==='zeno' ? <ZenoPreview/> : project.id==='agro' ? <AgroPreview/> : <div className="generic-preview"><Icon name="layers" size={60}/></div>}<div className="art-shade"/></div>;
}
function ProjectCard({project,onOpen}) {
  return <article className="project-card" style={{'--accent':project.color}} onPointerMove={tilt} onPointerLeave={resetTilt}>
    <button className="project-image-button" onClick={()=>onOpen(project)} aria-label={`View ${project.title} details`}><ProjectPreview project={project}/><span className="open-circle"><Icon name="up" size={22}/></span></button>
    <div className="project-body"><div className="project-meta"><span><i/>{project.category}</span><span>{project.number} / WORK</span></div><h3><button onClick={()=>onOpen(project)}>{project.title}<Icon name="up" size={19}/></button></h3><p>{project.subtitle}</p><div className="project-tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div><div className="project-card-actions"><span className="project-state"><i className={project.demoUrl?'linked':''}/>{project.demoUrl?'Website linked':'Showcase'}</span>{project.demoUrl?<a className="project-visit" href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} website`}>Visit website <Icon name="up" size={14}/></a>:<button className="project-visit" onClick={()=>onOpen(project)}>View details <Icon name="arrow" size={14}/></button>}</div></div>
  </article>;
}
const services = [
  ['01','layers','Business systems','Workflows, dashboards and tools that simplify everyday operations.'],
  ['02','code','Web & app development','Responsive experiences designed to be clear, fast and useful.'],
  ['03','spark','Digital design','Thoughtful interfaces where form, function and identity meet.'],
];
class App extends React.Component {
  state = { filter:'All work', modal:null, menu:false, active:'home', copied:false, briefError:'', brief:{name:'',email:'',type:'Website',details:''} };
  previousFocus = null;
  modalPanel = React.createRef();
  componentDidMount() {
    this.onKey = (e) => {
      if(e.key==='Escape' && this.state.modal) this.closeModal();
      if(e.key==='Tab' && this.state.modal && this.modalPanel.current) {
        const els = [...this.modalPanel.current.querySelectorAll('button:not([disabled]), a[href], input, textarea, select, [tabindex="0"]')];
        if(!els.length) return;
        if(e.shiftKey && document.activeElement===els[0]) { e.preventDefault(); els[els.length-1].focus(); }
        else if(!e.shiftKey && document.activeElement===els[els.length-1]) { e.preventDefault(); els[0].focus(); }
      }
    };
    document.addEventListener('keydown',this.onKey);
    if('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(entries=>{ entries.forEach(entry=>{if(entry.isIntersecting) this.setState({active:entry.target.id});}); },{rootMargin:'-20% 0px -55% 0px'});
      ['home','work','about','contact'].forEach(id=>{const el=document.getElementById(id); if(el)this.observer.observe(el);});
    }
  }
  componentWillUnmount(){ document.removeEventListener('keydown',this.onKey); this.observer?.disconnect(); document.body.style.overflow=''; }
  openModal = (modal) => {this.previousFocus=document.activeElement; this.setState({modal,copied:false,briefError:'',menu:false},()=>{document.body.style.overflow='hidden'; this.modalPanel.current?.querySelector('button')?.focus();});};
  closeModal = () => {this.setState({modal:null,copied:false,briefError:''},()=>{document.body.style.overflow=''; this.previousFocus?.focus();});};
  updateBrief = (field,value) => this.setState(state=>({brief:{...state.brief,[field]:value},copied:false,briefError:''}));
  briefText = () => formatProjectBrief(this.state.brief);
  contactUs = (e) => {
    e.preventDefault();
    const {brief} = this.state;
    if (!brief.name.trim() || !brief.email.trim() || !brief.type.trim() || !brief.details.trim()) {
      this.setState({briefError:'Please complete all fields before contacting us.'});
      return;
    }
    // The user initiates the handoff; WhatsApp opens with a draft, not an automatically sent message.
    const link = document.createElement('a');
    link.href = projectWhatsAppUrl(site.whatsapp, brief);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };
  copyBrief = async () => {const t=this.briefText(); try {await navigator.clipboard.writeText(t); this.setState({copied:true});} catch {const el=document.createElement('textarea'); el.value=t; document.body.appendChild(el); el.select(); const ok=document.execCommand('copy'); el.remove(); this.setState({copied:ok});}};
  renderModal() {
    const {modal,brief,copied,briefError}=this.state;
    if(!modal)return null;
    const isBrief=modal==='brief';
    return <div className="modal-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)this.closeModal();}}><section className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={this.modalPanel}><button className="modal-close" aria-label="Close dialog" onClick={this.closeModal}><Icon name="close"/></button>{isBrief ? <><div className="section-tag">NEW PROJECT / 01</div><h2 id="modal-title">Let's make something.</h2><p className="modal-intro">Tell us a little about your project. We’ll prepare a summary of your enquiry to share with MCL Tech on WhatsApp.</p><form onSubmit={this.contactUs}><div className="form-row"><label>Your name<input required value={brief.name} onChange={e=>this.updateBrief('name',e.target.value)} placeholder="Your name"/></label><label>Email<input required type="email" value={brief.email} onChange={e=>this.updateBrief('email',e.target.value)} placeholder="you@example.com"/></label></div><label>Project type<select value={brief.type} onChange={e=>this.updateBrief('type',e.target.value)}>{['Website','Business system','Web application','Mobile experience','Other'].map(x=><option key={x}>{x}</option>)}</select></label><label>What do you have in mind?<textarea required rows="5" value={brief.details} onChange={e=>this.updateBrief('details',e.target.value)} placeholder="Tell us about the idea, audience and goals..."/></label>{briefError&&<p className="brief-error" role="alert">{briefError}</p>}<div className="modal-actions"><button className="primary-btn whatsapp-contact" type="submit">Contact Us <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={socialIcons.find(icon=>icon.key==='whatsapp').path} fillRule="evenodd"/></svg></button><button className="secondary-btn" type="button" onClick={this.copyBrief}>{copied?'Copied':'Copy brief'} <Icon name={copied?'check':'copy'}/></button>{site.email&&<a className="secondary-btn" href={`mailto:${site.email}?subject=${encodeURIComponent('New MCL Tech project')}&body=${encodeURIComponent(this.briefText())}`}>Open email <Icon name="up"/></a>}</div><p className="brief-handoff-note">Opens WhatsApp with your project summary. Review the message and tap Send to complete your enquiry.</p></form></> : <><div className="section-tag">PROJECT / {modal.number} <span className="tag-line"/> {modal.status}</div><h2 id="modal-title">{modal.title}</h2><p className="modal-intro">{modal.description}</p><ProjectPreview project={modal}/><div className="case-study"><h3>The challenge</h3><p>{modal.problem}</p><h3>{modal.cover?'Project focus':'Key features'}</h3><ul>{modal.features.map(f=><li key={f}><Icon name="check" size={16}/>{f}</li>)}</ul><div className="project-tags">{modal.stack.map(s=><span key={s}>{s}</span>)}</div>{modal.demoUrl&&<a className="primary-btn" href={modal.demoUrl} target="_blank" rel="noreferrer">Visit project <Icon name="up"/></a>}<p className="preview-note">{modal.image?'Project screenshot.':modal.cover?'Original portfolio artwork — not a screenshot of the linked website.':'Illustrative interface preview — not a live application.'}</p></div></>}</section></div>;
  }
  render(){ const {filter,menu,active}=this.state; const visible=filter==='All work'?projects:projects.filter(p=>p.category===filter);
    return <><a className="skip-link" href="#main">Skip to content</a><header className="header"><div className="nav-shell"><Logo/><nav className={menu?'nav-links open':'nav-links'} aria-label="Main navigation">{[['home','Home'],['work','Work'],['about','About'],['contact','Contact']].map(([id,label])=><a key={id} href={'#'+id} className={active===id?'nav-active':''} onClick={()=>this.setState({menu:false,active:id})}>{label}</a>)}</nav><button className="nav-cta" onClick={()=>this.openModal('brief')}>Start a project <Icon name="up" size={15}/></button><button className="menu-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>this.setState({menu:!menu})}><Icon name={menu?'close':'menu'} size={25}/></button></div></header>
    <main id="main"><section id="home" className="hero container"><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> INDEPENDENT DIGITAL STUDIO <span className="eyebrow-slash">/</span> {site.location.toUpperCase()}</div><h1>Ideas,<br/>made <span>real.</span></h1><p>Exploring the intersection of design, technology and everyday problems. Building digital experiences that work beautifully.</p><div className="hero-actions"><a className="primary-btn" href="#work">Explore my work <Icon name="arrow"/></a><a className="text-btn" href="#about">About MCL <Icon name="down" size={16}/></a></div><div className="hero-bottom"><div className="hero-mini-logo"><Icon name="spark" size={21}/></div><div><strong>Built with intention.</strong><small>Software. Websites. Digital experiences.</small></div></div></div><HeroScene/></section>
    <div className="ticker"><div className="container ticker-inner"><span><i/> FROM IDEA TO INTERFACE</span><span><Icon name="code"/> SOFTWARE</span><span><Icon name="layers"/> BUSINESS SYSTEMS</span><span><Icon name="globe"/> WEB EXPERIENCES</span><span><Icon name="spark"/> DIGITAL DESIGN</span></div></div>
    <section id="work" className="container work-section"><SectionTag num="01">SELECTED WORK</SectionTag><div className="section-heading"><h2>Work with <em>purpose.</em></h2><p>A collection of digital ideas, experiments and solutions. Explore the thinking behind each project.</p></div><div className="filter-row"><div className="filters" aria-label="Filter projects">{categories.map(c=><button type="button" key={c} aria-pressed={filter===c} className={filter===c?'selected':''} onClick={()=>this.setState({filter:c})}>{c}</button>)}</div><span className="project-count" aria-live="polite">{String(visible.length).padStart(2,'0')} PROJECTS</span></div><div className="project-grid">{visible.map(p=><ProjectCard key={p.id} project={p} onOpen={this.openModal}/>)}</div><div className="work-end"><span>Good software starts with a good question.</span><span>END / COLLECTION 01</span></div></section>
    <section id="about" className="container about-section"><div className="about-card"><div className="about-copy"><SectionTag num="02">BEHIND MCL</SectionTag><h2>Curiosity.<br/>Craft.<br/><em>Code.</em></h2><p>MCL Tech is my space for building and sharing digital projects — a portfolio of practical ideas, thoughtful interfaces and software that puts people first.</p><div className="about-signature"><span className="signature-line"/> INDEPENDENT BY DESIGN</div></div><div className="services">{services.map(([n,icon,title,description])=><div className="service" key={n}><span className="service-num">{n}.</span><span className="service-icon"><Icon name={icon} size={22}/></span><div><h3>{title}</h3><p>{description}</p></div><Icon name="up" size={16} className="service-arrow"/></div>)}</div></div></section>
    <section id="contact" className="container contact-section"><div className="contact-card"><div className="contact-glow"/><div className="contact-orbit one"/><div className="contact-orbit two"/><SectionTag num="03">WHAT'S NEXT?</SectionTag><h2>Let's build<br/>something <em>good.</em></h2><p>Have an idea that deserves a digital home? Start by putting it into words.</p><button className="primary-btn" onClick={()=>this.openModal('brief')}>Start a project brief <Icon name="up"/></button><div className="contact-note"><span className="live-dot"/> OPEN TO NEW IDEAS</div></div></section></main>
    <footer className="footer container"><Logo/><span>© {new Date().getFullYear()} MCL Tech. Designed with intention.</span><div className="footer-actions"><SocialLinks/>{site.github&&<a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>}<a className="footer-top" href="#home">Back to top <Icon name="up" size={14}/></a></div></footer>{this.renderModal()}</>;
  }
}
export default App;
