import {useEffect,useState} from 'react'
import {motion,AnimatePresence,animate} from 'framer-motion'
import {Sprout,Check,Clock,ChevronDown,Send,Sparkles,Quote,ArrowRight,Flame,ListChecks,MessageCircle,Eye,PartyPopper,LayoutDashboard,MessageSquareText,History as HistoryIcon,UploadCloud,Star,Target,Inbox,Menu,X,Plus,RotateCcw,Info,TrendingUp} from 'lucide-react'
import {BarChart,Bar,XAxis,Tooltip,ResponsiveContainer} from 'recharts'
import {init,week,history,sections,templates,type S} from './data'

type V='dash'|'detail'|'history'|'mentor'|'submit'
const PC={High:'bg-peach text-[#9A3412]',Medium:'bg-lav text-[#4b3f7a]',Low:'bg-sage text-forest'}
function useStore(){
  const [s,set]=useState<S>(()=>{try{return {...init,...JSON.parse(localStorage.getItem('fl')||'{}')}}catch{return init}})
  useEffect(()=>{localStorage.setItem('fl',JSON.stringify(s))},[s])
  return [s,(p:Partial<S>)=>set(x=>({...x,...p}))] as const
}
function Ring({v,size=120}:{v:number;size?:number}){
  const r=size/2-9,c=2*Math.PI*r
  return <svg width={size} height={size} role="img" aria-label={`${Math.round(v*100)}% complete`}><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4F46E5"/><stop offset="1" stopColor="#8B5CF6"/></linearGradient></defs>
    <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E4E8FF" strokeWidth="10"/>
    <motion.circle cx={size/2} cy={size/2} r={r} fill="none" stroke="url(#rg)" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} animate={{strokeDashoffset:c*(1-v)}} initial={{strokeDashoffset:c}} transition={{duration:.8}} transform={`rotate(-90 ${size/2} ${size/2})`}/>
    <text x="50%" y="54%" textAnchor="middle" className="fill-ink font-serif text-2xl font-bold">{Math.round(v*100)}%</text></svg>
}
function Leaf({className=''}:{className?:string}){
  return <motion.svg animate={{y:[0,-8,0],rotate:[0,4,0]}} transition={{duration:6,repeat:Infinity}} className={className} viewBox="0 0 120 120" aria-hidden>
    <path d="M60 110V55" stroke="#1B1F4B" strokeWidth="4" strokeLinecap="round"/><path d="M60 62C60 30 82 16 108 14 108 44 88 62 60 62Z" fill="#E4E8FF" stroke="#1B1F4B" strokeWidth="3"/>
    <path d="M60 80C60 58 44 48 22 48 22 70 38 80 60 80Z" fill="#FFE6D5" stroke="#1B1F4B" strokeWidth="3"/><circle cx="30" cy="22" r="8" fill="#ECE4FF"/></motion.svg>
}
function Confetti(){
  const cols=['#4F46E5','#8B5CF6','#60A5FA','#FDBA74']
  return <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>{Array.from({length:40}).map((_,i)=>
    <motion.span key={i} className="absolute h-3 w-2 rounded-sm" style={{left:`${(i*37)%100}%`,background:cols[i%4],top:-20}} initial={{y:0,rotate:0,opacity:1}} animate={{y:900,rotate:360+i*20,opacity:0}} transition={{duration:2+(i%5)*.3,delay:(i%8)*.05}}/>)}</div>
}
const ago=(t:number)=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'just now':m<60?`${m}m ago`:m<1440?`${Math.floor(m/60)}h ago`:`${Math.floor(m/1440)}d ago`}
const KC:any={task:'bg-indigo-500',ask:'bg-sky-400',submit:'bg-violet-500',review:'bg-fuchsia-400'}
const STRIPE:any={High:'bg-rose-400',Medium:'bg-amber-300',Low:'bg-sky-300'}
const CATS=['Code quality','Architecture','Testing','Design','Documentation']
function Count({n,className='font-serif text-4xl font-bold'}:any){const [v,setV]=useState(0);useEffect(()=>{const c=animate(0,n,{duration:.9,onUpdate:x=>setV(Math.round(x))});return()=>c.stop()},[n]);return <span className={className}>{v}</span>}
function Tip({t,children}:any){return <span className="group relative inline-flex">{children}<span role="tooltip" className="pointer-events-none absolute -top-10 left-1/2 z-30 w-max max-w-[220px] -translate-x-1/2 rounded-lg bg-[#12163A] px-2.5 py-1.5 text-xs text-white opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-within:opacity-100">{t}</span></span>}
function Modal({open,title,body,ok,onOk,onClose}:any){return <AnimatePresence>{open&&<motion.div className="fixed inset-0 z-[60] grid place-items-center bg-[#0E1130]/60 p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}><motion.div role="dialog" aria-modal="true" aria-label={title} initial={{scale:.95,y:10}} animate={{scale:1,y:0}} exit={{scale:.95}} onClick={e=>e.stopPropagation()} className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"><h3 className="font-serif text-lg font-bold">{title}</h3><p className="mt-2 text-sm text-ink/70">{body}</p><div className="mt-5 flex justify-end gap-2"><button className="btn2" onClick={onClose}>Cancel</button><button className="btn" onClick={onOk}>{ok}</button></div></motion.div></motion.div>}</AnimatePresence>}
function Chips({opts,v,on}:any){return <div className="flex flex-wrap gap-1.5">{opts.map(([k,l]:any)=><button key={k} aria-pressed={v===k} onClick={()=>on(k)} className={`rounded-full px-3 py-1 text-xs font-medium transition ${v===k?'bg-indigo-600 text-white':'bg-white text-ink/70 ring-1 ring-slate-200 hover:ring-indigo-300'}`}>{l}</button>)}</div>}
function Timeline({log}:any){
  const [f,setF]=useState('all');const L=log.filter((l:any)=>f==='all'||l.k===f).slice(0,6)
  return <div className="card p-5"><h2 className="font-serif text-lg font-bold">Activity</h2><div className="my-3"><Chips v={f} on={setF} opts={[['all','All'],['task','Tasks'],['ask','Questions'],['submit','Submissions'],['review','Reviews']]}/></div>
    {L.length?<ol className="relative space-y-3 border-l border-indigo-100 pl-4">{L.map((l:any)=><motion.li key={l.at+l.text} initial={{opacity:0,x:-6}} animate={{opacity:1,x:0}} className="relative text-sm"><span className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${KC[l.k]}`}/>{l.text}<span className="block text-xs text-ink/50">{ago(l.at)}</span></motion.li>)}</ol>
    :<div className="py-6 text-center text-sm text-ink/60"><Leaf className="mx-auto h-16 w-16"/>Nothing here yet. Complete a task or ask your mentor a question and it shows up here.</div>}</div>
}
function Analytics({s,go}:any){
  const [r,setR]=useState<'week'|'month'|'project'>('week');const day=864e5,now=Date.now()
  const data=r==='week'?Array.from({length:7},(_,i)=>{const d=new Date(now-(6-i)*day);return {n:d.toLocaleDateString('en',{weekday:'short'}),v:s.log.filter((l:any)=>new Date(l.at).toDateString()===d.toDateString()).length}})
   :r==='month'?Array.from({length:4},(_,i)=>{const e=now-(3-i)*7*day;return {n:`Week ${i+1}`,v:s.log.filter((l:any)=>l.at<=e&&l.at>e-7*day).length}})
   :history.map(h=>({n:h.title.split(' ').slice(0,2).join(' '),v:Math.round((h.id===2?s.tasks.filter((t:any)=>t.done).length/s.tasks.length:h.done/h.total)*100)}))
  const tot=data.reduce((a:number,b:any)=>a+b.v,0),srt=[...data].sort((a:any,b:any)=>b.v-a.v)
  const ins=r==='project'?`Strongest: ${srt[0].n} (${srt[0].v}%). Next focus: ${srt[srt.length-1].n} (${srt[srt.length-1].v}%).`:tot?`${tot} actions ${r==='week'?'in the last 7 days':'in the last 4 weeks'}. Busiest: ${srt[0].n}.`:'No activity yet. Complete a task or ask your mentor to start your trend.'
  return <div id="analytics" className="rounded-3xl bg-gradient-to-br from-[#12163A] to-[#232A6B] p-6 text-white shadow-xl"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-serif text-lg font-bold">{r==='project'?'Goals completed by project':'Your activity'}</h2>
    <div className="inline-flex rounded-full bg-white/10 p-1 text-xs" role="tablist">{[['week','Week'],['month','Month'],['project','By project']].map(([k,l])=><button key={k} role="tab" aria-selected={r===k} onClick={()=>setR(k as any)} className="relative rounded-full px-3 py-1">{r===k&&<motion.span layoutId="rg" className="absolute inset-0 rounded-full bg-white/20"/>}<span className="relative">{l}</span></button>)}</div></div>
    {r!=='project'&&!tot?<EmptyChart go={go}/>:<div className="mt-4 h-44 sm:h-52"><ResponsiveContainer><BarChart key={r} data={data}><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A5B4FC"/><stop offset="1" stopColor="#7C3AED"/></linearGradient></defs><XAxis dataKey="n" interval={0} axisLine={false} tickLine={false} tick={{fill:'#A5B4FC',fontSize:12}}/><Tooltip cursor={{fill:'rgba(255,255,255,.08)'}} contentStyle={{borderRadius:12,border:0,background:'#fff',color:'#1A1D2E'}} itemStyle={{color:'#1A1D2E'}} labelStyle={{color:'#1A1D2E',fontWeight:600}} formatter={(v:any)=>[r==='project'?`${v}%`:`${v} actions`,'']}/><Bar dataKey="v" fill="url(#bg)" radius={[8,8,0,0]} animationDuration={700}/></BarChart></ResponsiveContainer></div>}
    {(r==='project'||tot>0)&&<p className="mt-3 rounded-2xl bg-white/10 px-4 py-2.5 text-sm text-white/85"><Target size={14} className="mr-1.5 inline"/>{ins}</p>}</div>
}
function EmptyChart({go}:any){const h=[12,24,16,34,22];return <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-white/20 px-4 py-6 text-center"><svg width="124" height="64" viewBox="0 0 124 64" aria-hidden><g fill="none" stroke="#A5B4FC" strokeWidth="2" strokeDasharray="4 4">{h.map((v,i)=><rect key={i} x={4+i*22} y={56-v} width="16" height={v} rx="4"/>)}</g><motion.path d="M106 6l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#C4B5FD" style={{transformOrigin:'106px 16px'}} animate={{scale:[1,1.25,1]}} transition={{duration:2.4,repeat:Infinity}}/></svg><p className="mt-3 font-medium">Your activity will show up here</p><p className="mt-1 max-w-xs text-sm text-white/65">Complete a goal or ask your mentor a question to start your trend.</p><button className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#1B1F4B] transition hover:scale-105 active:scale-95" onClick={()=>go('detail')}>Start your first goal</button></motion.div>}
function Subs({s,limit,onSeen}:any){
  const [f,setF]=useState('all');const [o,setO]=useState<number|null>(null)
  const L=s.subs.filter((b:any)=>{const r=s.reviewed.some((x:any)=>x.id===b.id);return f==='all'||(f==='done')===r}).slice(0,limit||99)
  return <div className="card p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-serif text-lg font-bold">Your submissions</h2><Chips v={f} on={setF} opts={[['all','All'],['wait','Awaiting'],['done','Reviewed']]}/></div>
    <div className="mt-4 space-y-3">{L.map((b:any)=>{const r=s.reviewed.find((x:any)=>x.id===b.id);return <motion.div layout key={b.id} className="rounded-2xl bg-gradient-to-r from-slate-50 to-indigo-50/60 p-4 ring-1 ring-slate-200/70">
      <button className="flex w-full items-center gap-3 text-left" aria-expanded={o===b.id} onClick={()=>{setO(o===b.id?null:b.id);onSeen&&onSeen(b.id)}}><div className="flex-1"><p className="font-medium">{b.project}</p><p className="text-xs text-ink/55">{b.cat} · {ago(b.at)}</p></div>
        {r&&!(s.seen||[]).includes(b.id)&&<span className="h-2 w-2 rounded-full bg-rose-500" aria-label="New feedback"/>}<span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${r?'bg-indigo-600 text-white':'bg-amber-100 text-amber-800'}`}>{r?'Reviewed':'Awaiting review'}</span><ChevronDown size={16} className={o===b.id?'rotate-180':''}/></button>
      <div className="mt-3 flex items-center gap-1.5" aria-hidden>{['Submitted','In mentor queue','Reviewed'].map((x,i)=><div key={x} className="flex-1"><div className={`h-1.5 rounded-full ${i<(r?3:2)?'bg-indigo-500':'bg-slate-200'}`}/><p className="mt-1 text-[10px] text-ink/50">{x}</p></div>)}</div>
      <AnimatePresence initial={false}>{o===b.id&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden text-sm"><div className="space-y-2 pt-3"><p><b>You asked:</b> {b.focus||'No specific question.'}</p><p className="text-ink/60">Self-rated confidence: {b.rating}/5</p>
        {r?sections.map(x=><p key={x.k}><b>{x.title}:</b> {r.fb?.[x.k]||'No comment.'}</p>):<p className="text-ink/60">Your mentor hasn’t reviewed this yet.</p>}</div></motion.div>}</AnimatePresence></motion.div>})}
      {!L.length&&<div className="py-6 text-center text-sm text-ink/60"><Leaf className="mx-auto h-16 w-16"/>{s.subs.length?'No submissions match this filter.':'No submissions yet. Submit a project to get mentor feedback.'}</div>}</div></div>
}
function Submit({s,sub,go,onSeen}:any){
  const [f,setF]=useState({project:'',cat:CATS[0],focus:'',rating:3});const [ok,setOk]=useState(false);const [err,setErr]=useState(false)
  const send=()=>{if(!f.project.trim()){setErr(true);return}sub({...f,project:f.project.trim()});setOk(true)}
  return <div className="grid gap-5 lg:grid-cols-5"><div className="lg:col-span-3"><div className="card overflow-hidden"><div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white"><h1 className="font-serif text-2xl font-bold">Submit work for feedback</h1><p className="text-sm text-white/75">Tell your mentor what to look at. It goes straight to their review queue.</p></div>
    <AnimatePresence mode="wait">{ok?<motion.div key="ok" initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} className="p-10 text-center"><motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring'}} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-indigo-600 text-white"><Check size={30}/></motion.div><h2 className="mt-4 font-serif text-xl font-bold">Submitted</h2><p className="text-sm text-ink/65">Your mentor will see it in their queue ({s.queue.length} waiting). Track it under Your submissions.</p><div className="mt-5 flex justify-center gap-2"><button className="btn2" onClick={()=>{setOk(false);setF({project:'',cat:CATS[0],focus:'',rating:3})}}>Submit another</button><button className="btn" onClick={()=>go('history')}>View history</button></div></motion.div>
    :<motion.div key="f" className="space-y-5 p-6"><div><label htmlFor="pj" className="text-sm font-medium">Project name</label><input id="pj" value={f.project} onChange={e=>{setF({...f,project:e.target.value});setErr(false)}} aria-invalid={err} className={`mt-1 w-full rounded-xl border bg-white px-4 py-2.5 text-sm ${err?'border-rose-400':'border-slate-200'}`} placeholder="e.g. Library Booking API"/>{err&&<p className="mt-1 text-xs text-rose-600">Add a project name to continue.</p>}</div>
      <div><p className="text-sm font-medium">Category</p><div className="mt-2 flex flex-wrap gap-2">{CATS.map(c=><button key={c} aria-pressed={f.cat===c} onClick={()=>setF({...f,cat:c})} className={`rounded-full px-4 py-1.5 text-sm transition ${f.cat===c?'bg-indigo-600 text-white shadow':'bg-slate-100 hover:bg-indigo-100'}`}>{c}</button>)}</div></div>
      <div><label htmlFor="fc" className="text-sm font-medium">What should your mentor focus on?</label><div className="my-2 flex flex-wrap gap-2">{['Is my error handling consistent?','Is my code structure easy to follow?','What tests am I missing?'].map(q=><button key={q} onClick={()=>setF({...f,focus:q})} className="btn2 text-xs">{q}</button>)}</div><textarea id="fc" rows={3} maxLength={280} value={f.focus} onChange={e=>setF({...f,focus:e.target.value})} className="mt-1 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm" placeholder="Optional. Pick a suggestion or write your own."/><p className="text-right text-xs text-ink/50">{f.focus.length}/280</p></div>
      <div><p className="text-sm font-medium">How confident are you in this work?</p><div className="mt-2 flex gap-1" role="radiogroup" aria-label="Confidence">{[1,2,3,4,5].map(n=><button key={n} role="radio" aria-checked={f.rating===n} aria-label={`${n} of 5`} onClick={()=>setF({...f,rating:n})}><Star size={26} className={`transition hover:scale-110 ${n<=f.rating?'fill-amber-300 text-amber-400':'text-slate-300'}`}/></button>)}</div></div>
      <div className="rounded-2xl bg-lav/50 p-4 text-sm"><p className="text-xs font-medium text-indigo-700">Preview: what your mentor sees</p><p className="mt-1 font-medium">{f.project||'Untitled project'}</p><p className="text-ink/65">{f.cat} · confidence {f.rating}/5 ({['just started','unsure','okay','confident','very confident'][f.rating-1]})</p><p className="mt-1">{f.focus||'No specific question.'}</p><p className="mt-2 text-xs text-ink/55">Queue position after you submit: {s.queue.length+1}</p></div><button className="btn" onClick={send}><UploadCloud size={16}/>Submit for feedback</button></motion.div>}</AnimatePresence></div></div>
    <div className="lg:col-span-2"><Subs s={s} onSeen={onSeen}/></div></div>
}
export default function App(){
  const [s,set]=useStore() as any
  const [v,setV]=useState<V>('dash');const [toast,setToast]=useState('');const [boom,setBoom]=useState(false);const [ld,setLd]=useState(false);const [menu,setMenu]=useState(false);const [reset,setReset]=useState(false)
  useEffect(()=>{setLd(true);const t=setTimeout(()=>setLd(false),350);return()=>clearTimeout(t)},[v,s.role])
  const [undo,setUndo]=useState<any>(null)
  const say=(m:string,u?:()=>void)=>{setToast(m);setUndo(()=>u||null);clearTimeout((window as any).__t);(window as any).__t=setTimeout(()=>{setToast('');setUndo(null)},u?4500:2200)}
  const log=(k:string,text:string)=>({log:[{at:Date.now(),k,text},...s.log].slice(0,60)})
  const up=(p:any)=>{let x={};if(p.msgs&&p.msgs.length>s.msgs.length){if(p.msgs[p.msgs.length-1].me){x=log('ask','Asked your mentor a question');say('Question sent to your mentor')}else x=log('ask','Your mentor replied to your question')};if(p.reviewed&&p.reviewed.length>s.reviewed.length){const r=p.reviewed[0];x=log('review',`Reviewed “${r.project}” for ${r.student}`)};set({...p,...x})}
  const done=s.tasks.filter((t:any)=>t.done).length,pct=done/s.tasks.length
  const toggle=(id:number)=>{const tasks=s.tasks.map((t:any)=>t.id===id?{...t,done:!t.done}:t);const t=s.tasks.find((x:any)=>x.id===id);set({tasks,...log('task',`${t.done?'Reopened':'Completed'}: ${t.t}`)})
    if(tasks.every((x:any)=>x.done)){setBoom(true);setTimeout(()=>setBoom(false),3200);say('All tasks complete. Nice work!')}else say(t.done?'Moved back to to-do':'Marked done',()=>set({tasks:s.tasks}))}
  const sub=(x:any)=>{const id=Date.now();set({subs:[{id,...x,at:id},...s.subs],queue:[...s.queue,{id,student:'Tejas',project:x.project,mins:2,cat:x.cat,focus:x.focus,rating:x.rating}],...log('submit',`Submitted “${x.project}” for review`)});say('Submitted for mentor review')}
  const role=s.role
  const seen=(id:number)=>{if(!(s.seen||[]).includes(id))set({seen:[...(s.seen||[]),id]})}
  const unread=s.reviewed.filter((r:any)=>s.subs.some((b:any)=>b.id===r.id)&&!(s.seen||[]).includes(r.id)).length
  const badge:any={dash:unread,detail:s.tasks.length-done,mentor:s.queue.length+(s.msgs.length&&s.msgs[s.msgs.length-1].me?1:0)}
  const total=role==='mentor'?s.queue.length+(s.msgs.length&&s.msgs[s.msgs.length-1].me?1:0):unread
  const switchRole=(r:string)=>{set({role:r});setV(r==='student'?'dash':'mentor');setMenu(false);say(`Switched to ${r} view`)}
  if(!s.started) return <Landing start={()=>set({started:true})}/>
  const items:any[]=role==='student'?[['dash','Home',LayoutDashboard],['detail','Feedback',MessageSquareText],['submit','Submit work',UploadCloud],['history','History',HistoryIcon]]:[['mentor','Review queue',Inbox]]
  return <div className="min-h-screen">
    {boom&&<Confetti/>}
    {menu&&<div className="fixed inset-0 z-40 bg-black/40 lg:hidden" onClick={()=>setMenu(false)}/>}
    <aside aria-label="Main navigation" className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col gap-6 bg-[#0E1130] p-5 transition-transform lg:translate-x-0 ${menu?'translate-x-0':'-translate-x-full'}`}>
      <div className="flex items-center justify-between"><button onClick={()=>set({started:false})} className="flex items-center gap-2 text-lg font-semibold text-white"><span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500"><Sprout size={18}/></span>FeedbackLoop</button><button className="text-white lg:hidden" aria-label="Close menu" onClick={()=>setMenu(false)}><X/></button></div>
      <div className="flex rounded-xl bg-white/10 p-1 text-sm" role="group" aria-label="Switch role">{['student','mentor'].map(r=><button key={r} aria-pressed={role===r} onClick={()=>switchRole(r)} className="relative flex-1 rounded-lg py-1.5 capitalize text-white/85">{role===r&&<motion.span layoutId="role" className="absolute inset-0 rounded-lg bg-white/20"/>}<span className="relative">{r}</span></button>)}</div>
      <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2 text-white"><span className="grid h-8 w-8 place-items-center rounded-full bg-indigo-500 text-sm font-semibold">{role==='student'?'T':'P'}</span><div className="text-xs leading-tight"><p className="font-medium">{role==='student'?'Tejas':'Priya Menon'}</p><p className="text-white/55">{role==='student'?'Student':'Mentor'}</p></div></div>
      <nav className="flex flex-col gap-1">{items.map(([k,l,I])=><button key={k} onClick={()=>{setV(k);setMenu(false)}} aria-current={v===k?'page':undefined} className="relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/75 transition hover:bg-white/5 hover:text-white active:scale-[.97]">{v===k&&<motion.span layoutId="nav" className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/40 to-violet-500/30 ring-1 ring-white/10"/>}<I size={18} className="relative"/><span className="relative">{l}</span>{badge[k]>0&&<motion.span key={badge[k]} initial={{scale:.5}} animate={{scale:1}} className="relative ml-auto rounded-full bg-rose-500 px-1.5 text-[10px] font-semibold text-white"><span className="sr-only">{k==='dash'?'unread feedback: ':k==='detail'?'open tasks: ':'waiting: '}</span>{badge[k]}</motion.span>}</button>)}</nav>
      <div className="mt-auto space-y-4">{role==='student'&&<div className="rounded-2xl bg-white/10 p-3 text-xs text-white/80"><p>Latest feedback</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><motion.div className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-violet-400" animate={{width:`${pct*100}%`}}/></div><p className="mt-1">{done} of {s.tasks.length} tasks done</p></div>}
        {role==='mentor'&&<div className="rounded-2xl bg-white/10 p-3 text-xs text-white/80"><p>Review completion</p><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><motion.div className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-violet-400" animate={{width:`${s.reviewed.length/(s.reviewed.length+s.queue.length||1)*100}%`}}/></div><p className="mt-1">{s.reviewed.length} reviewed, {s.queue.length} waiting</p></div>}<button onClick={()=>setReset(true)} className="flex items-center gap-2 text-xs text-white/60 hover:text-white"><RotateCcw size={14}/>Reset demo data</button></div></aside>
    <div className="sticky top-0 z-30 flex items-center gap-3 bg-[#0E1130] px-4 py-3 text-white lg:hidden"><button aria-label="Open menu" className="relative" onClick={()=>setMenu(true)}><Menu/>{total>0&&<span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-rose-500"/>}</button><span className="font-semibold">FeedbackLoop</span></div>
    <main className="px-4 py-6 lg:ml-64 lg:px-10 lg:py-8"><div className="mx-auto max-w-6xl"><AnimatePresence mode="wait"><motion.div key={v+role} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}}>
      {ld&&<Skel/>}
      {!ld&&v==='dash'&&<Dash s={s} done={done} pct={pct} go={setV} toggle={toggle} onSeen={seen}/>}
      {!ld&&v==='detail'&&<Detail s={s} up={up} toggle={toggle} done={done} pct={pct}/>}
      {!ld&&v==='submit'&&<Submit s={s} sub={sub} go={setV} onSeen={seen}/>}
      {!ld&&v==='history'&&<History/>}
      {!ld&&v==='mentor'&&<Mentor s={s} up={up} say={say}/>}
    </motion.div></AnimatePresence>{!ld&&role==='mentor'&&v==='mentor'&&<div className="mt-5"><Timeline log={s.log.filter((l:any)=>l.k==='review')}/></div>}</div></main>
    <Modal open={reset} title="Reset demo data?" body="This clears your tasks, messages, submissions and activity saved in this browser." ok="Reset" onOk={()=>{localStorage.removeItem('fl');location.reload()}} onClose={()=>setReset(false)}/>
    <AnimatePresence>{toast&&<motion.div role="status" initial={{opacity:0,y:30,scale:.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}} className="fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#12163A] py-2.5 pl-3 pr-4 text-sm text-white shadow-xl ring-1 ring-white/10"><span className="grid h-6 w-6 place-items-center rounded-full bg-indigo-500"><Check size={14}/></span>{toast}{undo&&<button className="ml-1 rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold hover:bg-white/25" onClick={()=>{undo();setToast('');setUndo(null)}}>Undo</button>}</motion.div>}</AnimatePresence>
  </div>
}
function Skel(){return <div className="space-y-4" aria-busy="true" aria-label="Loading"><div className="h-36 animate-pulse rounded-3xl bg-slate-200/70"/><div className="grid gap-4 md:grid-cols-3">{[0,1,2].map(i=><div key={i} className="h-32 animate-pulse rounded-3xl bg-slate-200/70"/>)}</div><div className="h-48 animate-pulse rounded-3xl bg-slate-200/70"/></div>}
function Landing({start}:{start:()=>void}){
  return <div className="relative min-h-screen overflow-hidden bg-[#0E1130] text-white">
    <div className="absolute -top-40 left-1/2 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-600/30 blur-3xl"/><div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl"/>
    <div className="relative mx-auto max-w-6xl px-6 py-8">
      <div className="flex items-center gap-2 text-lg font-semibold"><span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500"><Sprout size={18}/></span>FeedbackLoop</div>
      <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
          <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">Feedback shouldn’t stop at comments. It should lead to growth.</h1>
          <p className="mt-5 max-w-xl text-lg text-white/70">FeedbackLoop turns mentor comments into a clear checklist, explains them in plain language, and lets students ask when something is unclear. Mentors review in about two minutes.</p>
          <button onClick={start} className="btn mt-8 px-7 py-3 text-base">Start exploring <ArrowRight size={18}/></button></motion.div>
        <motion.div animate={{y:[0,-8,0]}} transition={{duration:6,repeat:Infinity}} className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur">
          <p className="text-xs text-white/60">Mentor’s original comment</p><p className="mt-2 text-lg leading-snug">“Your API structure is clean, but error handling is inconsistent. Consider adding proper validation and meaningful error responses.”</p>
          <div className="mt-4 grid gap-2">{sections.map(x=><div key={x.k} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-2.5 text-sm"><span className={`h-4 w-1.5 rounded-full ${x.color}`}/>{x.title}</div>)}</div>
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-dashed border-violet-300/60 px-4 py-2.5 text-sm text-violet-200"><Sparkles size={15}/>AI explanation · labelled, never mixed with mentor words</div></motion.div>
      </div></div></div>
}
function Dash({s,done,pct,go,toggle,onSeen}:any){
  const pending=s.tasks.length-done,next=s.tasks.find((t:any)=>!t.done),[ex,setEx]=useState<number|null>(null)
  const wait=s.subs.filter((b:any)=>!s.reviewed.some((r:any)=>r.id===b.id)).length
  const msg=wait?`${wait} submission${wait>1?'s':''} waiting for mentor review.`:pending?`${pending} task${pending>1?'s':''} left on your latest feedback. Next: ${next.t}.`:'All tasks done. Submit your next project when you’re ready.'
  return <div className="space-y-5">
    <motion.div animate={{backgroundPosition:['0% 50%','100% 50%','0% 50%']}} transition={{duration:14,repeat:Infinity}} style={{backgroundImage:'linear-gradient(120deg,#12163A,#2E2A8C,#5B3FD1,#1B1F4B)',backgroundSize:'300% 300%'}} className="relative overflow-hidden rounded-3xl p-7 text-white md:p-9"><div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-violet-400/25 blur-3xl"/>
      <div className="relative"><h1 className="font-serif text-3xl font-bold tracking-tight md:text-4xl">Good morning, Tejas!</h1><p className="mt-2 max-w-xl text-white/80">{msg}</p>
        <div className="mt-6 flex flex-wrap gap-3"><button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#1B1F4B] transition hover:scale-105 active:scale-95" onClick={()=>go('submit')}><UploadCloud size={16}/>Submit for feedback</button>
          <button className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold ring-1 ring-white/25 transition hover:bg-white/25" onClick={()=>document.getElementById('analytics')?.scrollIntoView({behavior:'smooth'})}>View progress</button>
          <button className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white/90 hover:text-white" onClick={()=>go('detail')}>Continue improving <ArrowRight size={16}/></button></div></div></motion.div>
    <div className="grid gap-4 md:grid-cols-3">
      <Tip t="Share of tasks done on your latest feedback"><motion.button type="button" onClick={()=>go('detail')} whileHover={{y:-4}} whileTap={{scale:.98}} className="card flex w-full items-center gap-4 bg-gradient-to-br from-lav to-white p-5 text-left"><Ring v={pct} size={92}/><div><p className="text-sm text-ink/60">Overall progress</p><p className="font-serif text-lg font-bold">Attendance System</p></div></motion.button></Tip>
      <Tip t="Tasks completed out of all tasks"><motion.button type="button" onClick={()=>document.getElementById('goals')?.scrollIntoView({behavior:'smooth'})} whileHover={{y:-4}} whileTap={{scale:.98}} className="card block w-full bg-gradient-to-br from-sky-100 to-white p-5 text-left"><p className="text-sm text-ink/60">Tasks done</p><p><Count n={done} className="font-serif text-4xl font-bold text-indigo-700"/><span className="text-xl text-ink/50"> / {s.tasks.length}</span></p><div className="mt-3 flex gap-1.5">{s.tasks.map((t:any)=><motion.div key={t.id} animate={{scaleY:t.done?1.4:1}} className={`h-2 flex-1 rounded-full ${t.done?'bg-indigo-500':'bg-slate-200'}`}/>)}</div></motion.button></Tip>
      <Tip t="Past submissions with feedback; bars show goals completed"><motion.button type="button" onClick={()=>go('history')} whileHover={{y:-4}} whileTap={{scale:.98}} className="card block w-full bg-gradient-to-br from-indigo-100 to-white p-5 text-left"><p className="text-sm text-ink/60">Feedback received</p><div className="flex items-end justify-between"><Count n={history.length} className="font-serif text-4xl font-bold text-indigo-700"/><div className="flex h-12 items-end gap-1" aria-hidden>{history.map((h,i)=><motion.div key={h.id} initial={{height:0}} animate={{height:`${Math.max(10,h.done/h.total*100)}%`}} transition={{delay:.1*i}} className="w-3 rounded-t bg-violet-400"/>)}</div></div></motion.button></Tip></div>
    <div className="grid gap-5 lg:grid-cols-3 lg:items-start"><div className="lg:col-span-2"><Analytics s={s} go={go}/></div>
      <div id="goals" className="card p-5"><div className="flex items-center justify-between"><h2 className="font-serif text-lg font-bold">Upcoming goals</h2><span className="text-xs text-ink/55">{done}/{s.tasks.length}</span></div>
        <div className="my-3 h-1.5 overflow-hidden rounded-full bg-sage"><motion.div className="h-full bg-forest" animate={{width:`${pct*100}%`}}/></div>
        <div className="space-y-2">{s.tasks.map((t:any)=><motion.div layout key={t.id} className="relative overflow-hidden rounded-2xl bg-slate-50 pl-4 ring-1 ring-slate-200/70"><span className={`absolute inset-y-0 left-0 w-1.5 ${STRIPE[t.p]}`}/>
          <div className="flex items-center gap-2 p-3"><button role="checkbox" aria-checked={t.done} aria-label={t.t} onClick={()=>toggle(t.id)} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-indigo-600 ${t.done?'bg-indigo-600':'bg-white'}`}>{t.done&&<Check size={14} className="text-white"/>}</button>
            <button className="flex-1 text-left text-sm" aria-expanded={ex===t.id} onClick={()=>setEx(ex===t.id?null:t.id)}><span className={t.done?'line-through opacity-60':''}>{t.t}</span></button><ChevronDown size={14} className={ex===t.id?'rotate-180':''}/></div>
          <AnimatePresence initial={false}>{ex===t.id&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="overflow-hidden"><p className="px-3 pb-3 text-xs text-ink/70">{t.d}<span className="mt-2 flex gap-2"><span className={`rounded-full px-2 py-0.5 ${PC[t.p as 'High']}`}>{t.p} priority</span><span className="flex items-center gap-1"><Clock size={12}/>{t.m} min</span></span><button className="btn mt-3 !px-4 !py-1.5 text-xs" onClick={()=>toggle(t.id)}>{t.done?'Reopen goal':'Mark as done'}</button></p></motion.div>}</AnimatePresence></motion.div>)}</div></div></div>
    <div className="grid gap-5 lg:grid-cols-3 lg:items-start"><Timeline log={s.log}/><div className="lg:col-span-2"><Subs s={s} limit={3} onSeen={onSeen}/></div></div>
  </div>
}
function Detail({s,up,toggle,done,pct}:any){
  const [tab,setTab]=useState<'tasks'|'ask'>('tasks')
  const [open,setOpen]=useState<string|null>('improve')
  const [text,setText]=useState('')
  const send=(t:string)=>{if(!t.trim())return;up({msgs:[...s.msgs,{me:true,text:t.trim()}],log:[{t:'Asked your mentor a question',at:Date.now(),k:'ask'},...(s.log||[])]});setText('')}
  const sug=['What does a good error response look like?','Can you share an example of validation middleware?','Which fix should I do first?']
  return <div className="space-y-6">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-ink/60">Submitted 2 Nov · Mentor: Priya Menon</p><h1 className="font-serif text-3xl font-bold text-forest">Student Attendance Management System</h1></div><Ring v={pct} size={84}/></div>
    <div className="card relative overflow-hidden p-6"><Quote className="absolute right-4 top-4 text-sage" size={48}/><p className="text-sm font-medium text-forest">Mentor’s original comment</p>
      <p className="mt-2 max-w-3xl font-serif text-xl leading-relaxed">“Your API structure is clean, but error handling is inconsistent. Consider adding proper validation and meaningful error responses.”</p></div>
    <div className="space-y-3">{sections.map(x=><div key={x.k} className="card overflow-hidden">
      <button aria-expanded={open===x.k} onClick={()=>setOpen(open===x.k?null:x.k)} className="flex w-full items-center gap-3 p-4 text-left"><span className={`h-8 w-2 rounded-full ${x.color}`}/><span className="flex-1 font-medium">{x.title}</span><motion.span animate={{rotate:open===x.k?180:0}}><ChevronDown size={18}/></motion.span></button>
      <AnimatePresence initial={false}>{open===x.k&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><p className="px-6 pb-5 text-ink/85">{x.text}</p></motion.div>}</AnimatePresence></div>)}</div>
    <div className="rounded-3xl border border-dashed border-[#8f84c4] bg-lav/40 p-6"><p className="flex items-center gap-2 text-sm font-medium text-[#4b3f7a]"><Sparkles size={16}/>AI explanation · not written by your mentor</p>
      <p className="mt-2 max-w-3xl">In plain words: when something goes wrong, your API behaves differently depending on the route. One route says “bad request”, another crashes, another says “OK” with nothing inside. Pick one clear format for errors, check input before using it, and the app becomes predictable. If this doesn’t match what your mentor meant, ask them below.</p></div>
    <div><div className="mb-4 flex gap-2" role="tablist">{([['tasks','Improvement checklist',ListChecks],['ask','Ask your mentor',MessageCircle]] as const).map(([k,l,I])=>
      <button key={k} role="tab" aria-selected={tab===k} onClick={()=>setTab(k)} className="relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium">{tab===k&&<motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-sage"/>}<span className="relative flex items-center gap-2"><I size={16}/>{l}</span></button>)}</div>
      <AnimatePresence mode="wait"><motion.div key={tab} initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0}}>
      {tab==='tasks'?<div className="space-y-3"><p className="text-sm text-ink/70">{done} of {s.tasks.length} done. {done<s.tasks.length?`Next: ${s.tasks.find((t:any)=>!t.done).t}.`:'All finished.'}</p>
        <div className="h-2 overflow-hidden rounded-full bg-sage"><motion.div className="h-full bg-forest" animate={{width:`${pct*100}%`}}/></div>
        {s.tasks.map((t:any)=><motion.div layout key={t.id} className={`card flex items-start gap-4 p-4 ${t.done?'opacity-70':''}`}>
          <button role="checkbox" aria-checked={t.done} aria-label={t.t} onClick={()=>toggle(t.id)} className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-forest transition ${t.done?'bg-forest':'bg-white'}`}><AnimatePresence>{t.done&&<motion.span initial={{scale:0}} animate={{scale:1}} exit={{scale:0}}><Check size={16} className="text-ivory"/></motion.span>}</AnimatePresence></button>
          <div className="flex-1"><p className={`font-medium ${t.done?'line-through':''}`}>{t.t}</p><p className="text-sm text-ink/70">{t.d}</p></div>
          <div className="flex flex-col items-end gap-1 text-xs"><span title={`${t.p} priority`} className={`rounded-full px-2 py-0.5 ${PC[t.p as 'High']}`}>{t.p}</span><span title="Estimated time" className="flex items-center gap-1 text-ink/60"><Clock size={12}/>{t.m} min</span></div></motion.div>)}
        {done===s.tasks.length&&<div className="card flex items-center gap-3 bg-sage/50 p-5"><PartyPopper className="text-forest"/><p className="font-medium">All feedback tasks complete. Ready to resubmit?</p></div>}</div>
      :<div className="card p-5"><div className="max-h-96 space-y-3 overflow-y-auto" aria-live="polite">{s.msgs.map((m:any,i:number)=><motion.div key={i} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.me?'ml-auto bg-forest text-ivory':'bg-sage'}`}>{m.text}</motion.div>)}</div>
        <div className="mt-4 flex flex-wrap gap-2">{sug.map(q=><button key={q} onClick={()=>send(q)} className="btn2 text-xs">{q}</button>)}</div>
        <div className="mt-3 flex gap-2"><input value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(text)} aria-label="Message to mentor" placeholder="Ask a question about this feedback" className="flex-1 rounded-full border border-forest/20 bg-white px-4 py-2 text-sm"/><button className="btn" onClick={()=>send(text)} aria-label="Send"><Send size={16}/></button></div>
        <p className="mt-2 text-xs text-ink/55">Your mentor sees this in their Student questions panel and replies here.</p></div>}
      </motion.div></AnimatePresence></div></div>
}
function History(){
  const [f,setF]=useState<'All'|'Completed'|'In progress'>('All')
  const [sort,setSort]=useState('Most complete')
  const list=history.filter(h=>f==='All'||(f==='Completed')===(h.done===h.total)).sort((a,b)=>(sort==='Most complete'?1:-1)*(b.done/b.total-a.done/a.total))
  return <div className="space-y-5"><h1 className="font-serif text-3xl font-bold text-forest">Feedback history</h1>
    <div className="flex gap-2">{(['All','Completed','In progress'] as const).map(x=><button key={x} aria-pressed={f===x} onClick={()=>setF(x)} className={f===x?'btn':'btn2'}>{x}</button>)}<select aria-label="Sort history" value={sort} onChange={e=>setSort(e.target.value)} className="ml-auto rounded-full border border-slate-200 bg-white px-3 text-sm"><option>Most complete</option><option>Least complete</option></select></div>
    <div className="grid gap-4 md:grid-cols-2">{list.map(h=><motion.div layout key={h.id} whileHover={{y:-3}} className="card p-5"><div className="flex justify-between gap-3"><h2 className="font-serif text-lg font-bold">{h.title}</h2><span className="text-xs text-ink/60">{h.date}</span></div>
      <p className="mt-2 text-sm text-ink/80">“{h.mentor}”</p><div className="mt-4 flex items-center gap-3"><div className="h-2 flex-1 overflow-hidden rounded-full bg-sage"><motion.div className="h-full bg-forest" initial={{width:0}} animate={{width:`${h.done/h.total*100}%`}}/></div><span className="text-xs">{h.done}/{h.total} goals</span></div></motion.div>)}
      {!list.length&&<div className="card col-span-2 p-10 text-center"><Leaf className="mx-auto h-24 w-24"/><p>Nothing here yet. Finish a checklist to see it here.</p></div>}</div></div>
}
function Questions({s,up,say}:any){
  const [t,setT]=useState('');const last=s.msgs[s.msgs.length-1],waiting=!!last&&last.me
  const send=(x:string)=>{if(!x.trim())return;up({msgs:[...s.msgs,{me:false,text:x.trim()}]});setT('');say('Reply sent to Tejas')}
  return <div className="card p-6"><div className="flex items-center justify-between gap-2"><h2 className="font-serif text-lg font-bold">Student questions</h2><span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${waiting?'bg-rose-100 text-rose-700':'bg-indigo-100 text-indigo-700'}`}>{waiting?'Needs your reply':'All answered'}</span></div>
    <p className="mt-1 text-sm text-ink/60">Tejas · Student Attendance Management System</p>
    <div className="mt-3 max-h-72 space-y-2 overflow-y-auto" aria-live="polite">{s.msgs.map((m:any,i:number)=><motion.div key={i} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm ${m.me?'bg-slate-100':'ml-auto bg-indigo-600 text-white'}`}><span className="block text-[10px] opacity-60">{m.me?'Tejas':'You'}</span>{m.text}</motion.div>)}</div>
    <div className="mt-3 flex flex-wrap gap-2">{['Good question. Let me walk you through it.','Check how one route handles errors, then copy that pattern.','Do the high-priority tasks first, then message me again.'].map(x=><button key={x} className="btn2 text-xs" onClick={()=>setT(x)}>{x}</button>)}</div>
    <div className="mt-3 flex gap-2"><input value={t} onChange={e=>setT(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send(t)} aria-label="Reply to student" placeholder="Write a reply" className="flex-1 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"/><button className="btn" aria-label="Send reply" onClick={()=>send(t)}><Send size={16}/></button></div></div>
}
function Mentor({s,up,say}:any){
  const [cur,setCur]=useState<any>(null)
  const [f,setF]=useState({well:'',improve:'',suggest:''})
  const [pri,setPri]=useState('Medium')
  const [prev,setPrev]=useState(false)
  const [ask,setAsk]=useState(false)
  const add=(k:'well'|'improve'|'suggest',t:string)=>setF(x=>({...x,[k]:(x[k]?x[k]+' ':'')+t}))
  const open=(q:any)=>{setCur(q);setF({well:'',improve:'',suggest:''});setPri('Medium');setPrev(false)}
  const submit=()=>{up({queue:s.queue.filter((q:any)=>q.id!==cur.id),reviewed:[{id:cur.id,student:cur.student,project:cur.project,priority:pri,fb:f},...s.reviewed]});say('Feedback sent to '+cur.student);setCur(null)}
  const total=s.queue.length+s.reviewed.length
  if(cur) return <div className="mx-auto max-w-3xl space-y-4"><button className="btn2" onClick={()=>setCur(null)}>Back to queue</button>
    <h1 className="font-serif text-3xl font-bold text-forest">{cur.project}</h1><p className="text-ink/60">{cur.student} · about {cur.mins} min to review{cur.cat?` · ${cur.cat}`:''}{cur.rating?` · self-rated ${cur.rating}/5`:''}</p>{cur.focus&&<p className="rounded-2xl bg-lav/70 p-3 text-sm"><b>Student asks:</b> {cur.focus}</p>}
    {!prev?<>{sections.map(x=>{const k=x.k as 'well'|'improve'|'suggest';return <div key={k} className="card p-5"><label htmlFor={k} className="flex items-center gap-2 font-medium"><span className={`h-4 w-2 rounded-full ${x.color}`}/>{x.title}</label>
      <div className="my-2 flex flex-wrap gap-2">{templates[k].map(t=><button key={t} onClick={()=>add(k,t)} className="btn2 text-xs">+ {t}</button>)}</div>
      <textarea id={k} rows={2} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} className="w-full rounded-2xl border border-forest/20 bg-white p-3 text-sm"/></div>})}
      <div className="card flex flex-wrap items-center gap-2 p-5"><span className="mr-2 font-medium">Priority</span>{['High','Medium','Low'].map(p=><button key={p} aria-pressed={pri===p} onClick={()=>setPri(p)} className={`rounded-full px-4 py-1.5 text-sm ${pri===p?'bg-forest text-ivory':PC[p as 'High']}`}>{p}</button>)}</div>
      <button className="btn" onClick={()=>setPrev(true)}><Eye size={16}/>Preview</button></>
    :<div className="card space-y-4 p-6"><p className="text-sm text-ink/60">What {cur.student} will see · priority {pri}</p>{sections.map(x=><div key={x.k}><p className="font-medium">{x.title}</p><p className="text-sm">{(f as any)[x.k]||'No comment added.'}</p></div>)}
      <div className="flex gap-2"><button className="btn2" onClick={()=>setPrev(false)}>Keep editing</button><button className="btn" onClick={()=>setAsk(true)}>Send feedback</button></div></div>}<Modal open={ask} title="Send this feedback?" body={`${cur.student} will see it as soon as you send it.`} ok="Send feedback" onOk={()=>{setAsk(false);submit()}} onClose={()=>setAsk(false)}/></div>
  return <div className="space-y-6"><div className="rounded-3xl bg-gradient-to-br from-[#12163A] to-[#3730A3] p-7 text-white"><h1 className="font-serif text-3xl font-bold">Good morning, Priya!</h1><p className="mt-1 text-white/70">{s.queue.length?`${s.queue.length} submission${s.queue.length>1?'s':''} waiting. Aim for about 2 minutes each.`:'Queue is clear. Nice work.'}</p></div>
    <div className="grid gap-4 md:grid-cols-3"><div className="card flex items-center gap-4 p-5"><Ring v={total?s.reviewed.length/total:0} size={80}/><div><p className="text-sm text-ink/60">Review completion</p><p className="font-serif text-xl font-bold">{s.reviewed.length} of {total}</p></div></div>
      <div className="card p-5"><p className="text-sm text-ink/60">Students waiting</p><Count n={s.queue.length} className="font-serif text-4xl font-bold text-indigo-700"/></div>
      <div className="card p-5"><p className="flex items-center gap-1 text-sm text-ink/60"><Flame size={14}/>Time budget</p><p className="font-serif text-4xl font-bold text-forest">2 min</p></div></div>
    <div className="card p-6"><h2 className="font-serif text-xl font-bold">Awaiting feedback</h2><ul className="mt-3 divide-y divide-forest/10">{s.queue.map((q:any)=><li key={q.id} className="flex items-center justify-between gap-3 py-3"><div><p className="font-medium">{q.project}</p><p className="text-sm text-ink/60">{q.student}{q.cat?` · ${q.cat}`:''}{q.rating?` · confidence ${q.rating}/5`:''}</p>{q.focus&&<p className="text-xs text-ink/55">Asks: {q.focus}</p>}</div><button className="btn" onClick={()=>open(q)}>Start review</button></li>)}
      {!s.queue.length&&<li className="py-6 text-center text-sm text-ink/60">Queue is clear. New submissions will appear here.</li>}</ul></div>
    <Questions s={s} up={up} say={say}/>
    <div className="card p-6"><h2 className="font-serif text-xl font-bold">Recently reviewed</h2><ul className="mt-3 divide-y divide-forest/10">{s.reviewed.map((q:any)=><li key={q.id} className="flex items-center justify-between py-3"><div><p className="font-medium">{q.project}</p><p className="text-sm text-ink/60">{q.student}</p></div><span className={`rounded-full px-3 py-1 text-xs ${PC[q.priority as 'High']}`}>{q.priority}</span></li>)}</ul></div></div>
}
