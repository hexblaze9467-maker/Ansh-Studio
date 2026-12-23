"use client";
import { useEffect, useState } from "react";
import { sb, CATEGORIES, DEFAULT_THEME, type Theme } from "@/lib/supabase";
type Row=Record<string,any>;
export default function Admin(){
 const [ok,setOk]=useState<boolean|null>(null);const [tab,setTab]=useState("projects");const [msg,setMsg]=useState("");
 const [ps,setPs]=useState<Row[]>([]);const [ms,setMs]=useState<Row[]>([]);const [t,setT]=useState<Theme>(DEFAULT_THEME);
 const toast=(m:string)=>{setMsg(m);setTimeout(()=>setMsg(""),2500)};
 async function load(){const {data:u}=await sb.auth.getUser();if(!u.user){setOk(false);return}
  const {data:a}=await sb.from("admins").select("user_id").eq("user_id",u.user.id);if(!a?.length){setOk(false);return}setOk(true);
  setPs((await sb.from("projects").select("*").order("sort_order")).data||[]);setMs((await sb.from("messages").select("*").order("created_at",{ascending:false})).data||[]);
  const {data:s}=await sb.from("site_settings").select("*").in("key",["theme","theme_draft"]);const m=Object.fromEntries((s||[]).map(r=>[r.key,r.value]));setT({...DEFAULT_THEME,...m.theme,...m.theme_draft})}
 useEffect(()=>{load()},[]);
 async function login(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);
  const {error}=await sb.auth.signInWithPassword({email:String(f.get("e")),password:String(f.get("p"))});if(error)toast("Sign-in failed: "+error.message);else load()}
 async function addProject(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);let thumb=String(f.get("thumb")||"");const file=f.get("file") as File;
  if(file&&file.size){const path=`thumbs/${Date.now()}-${file.name}`;const up=await sb.storage.from("media").upload(path,file);if(up.error)return toast(up.error.message);thumb=sb.storage.from("media").getPublicUrl(path).data.publicUrl}
  const {error}=await sb.from("projects").insert({title:f.get("title"),category:f.get("cat"),description:f.get("desc"),video_url:f.get("video"),thumbnail_url:thumb,sort_order:ps.length});
  if(error)toast(error.message);else{toast("Project added");(e.target as HTMLFormElement).reset();load()}}
 const upd=async(id:string,patch:Row)=>{const {error}=await sb.from("projects").update(patch).eq("id",id);toast(error?error.message:"Saved");load()};
 const del=async(id:string)=>{if(confirm("Delete this project permanently?")){await sb.from("projects").delete().eq("id",id);toast("Deleted");load()}};
 const saveDraft=async()=>{const {error}=await sb.from("site_settings").upsert({key:"theme_draft",value:t});toast(error?error.message:"Draft saved")};
 const publish=async()=>{const {error}=await sb.from("site_settings").upsert({key:"theme",value:t});toast(error?error.message:"Published")};
 const reset=()=>setT(DEFAULT_THEME);
 if(ok===null)return <p className="p-8">Loading…</p>;
 if(!ok)return <form onSubmit={login} className="max-w-sm mx-auto mt-32 grid gap-3 p-6 font-sans"><h1 className="text-2xl font-semibold">Admin sign-in</h1>
  <input name="e" type="email" placeholder="Email" required className="border p-2 rounded text-black"/><input name="p" type="password" placeholder="Password" required className="border p-2 rounded text-black"/>
  <button className="bg-blue-600 text-white p-2 rounded">Sign in</button><p role="status">{msg}</p></form>;
 const inp="border border-slate-300 rounded p-2 text-slate-900 bg-white";
 return <div className="min-h-screen bg-slate-100 text-slate-900 flex font-sans"><aside className="w-52 bg-slate-900 text-slate-200 p-4 grid content-start gap-1">
  <b className="mb-4">Ansh Admin</b>{["projects","theme","messages"].map(k=><button key={k} onClick={()=>setTab(k)} className={`text-left px-3 py-2 rounded capitalize ${tab===k?"bg-blue-600":""}`}>{k}{k==="messages"&&ms.some(m=>!m.read)?" •":""}</button>)}
  <button onClick={()=>sb.auth.signOut().then(()=>location.reload())} className="text-left px-3 py-2 mt-8 opacity-70">Sign out</button></aside>
  <main className="flex-1 p-8 overflow-auto">{msg&&<div role="status" className="fixed top-4 right-4 bg-slate-900 text-white px-4 py-2 rounded">{msg}</div>}
  {tab==="projects"&&<><h1 className="text-2xl font-semibold mb-4">Projects ({ps.length})</h1>
   <form onSubmit={addProject} className="grid md:grid-cols-3 gap-3 bg-white p-4 rounded mb-6"><input name="title" placeholder="Title" required className={inp}/><select name="cat" className={inp}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
    <input name="video" placeholder="Video URL (mp4 or embed link)" className={inp}/><input name="thumb" placeholder="Thumbnail URL (or upload)" className={inp}/><input name="file" type="file" accept="image/*" className={inp}/><input name="desc" placeholder="Description" className={inp}/>
    <button className="bg-blue-600 text-white rounded p-2 w-fit px-6">Add project</button></form>
   <table className="w-full bg-white rounded text-sm"><tbody>{ps.map((p,i)=><tr key={p.id} className="border-b"><td className="p-3">{p.title}<div className="text-xs text-slate-500">{p.category}</div></td>
    <td><label><input type="checkbox" checked={p.published} onChange={e=>upd(p.id,{published:e.target.checked})}/> Published</label></td>
    <td><label><input type="checkbox" checked={p.featured} onChange={e=>upd(p.id,{featured:e.target.checked})}/> Featured</label></td>
    <td><button disabled={i===0} onClick={()=>{upd(p.id,{sort_order:ps[i-1].sort_order});upd(ps[i-1].id,{sort_order:p.sort_order})}}>Up</button></td>
    <td><button onClick={()=>del(p.id)} className="text-red-600">Delete</button></td></tr>)}</tbody></table></>}
  {tab==="theme"&&<><h1 className="text-2xl font-semibold mb-4">Theme</h1><div className="grid md:grid-cols-2 gap-6"><div className="grid gap-3 bg-white p-4 rounded content-start">
   {(["bg","ink","accent","cyan","surface"] as const).map(k=><label key={k} className="flex justify-between capitalize">{k}<input type="color" value={t[k]} onChange={e=>setT({...t,[k]:e.target.value})}/></label>)}
   <label>Corner radius: {t.radius}<input type="range" min={0} max={24} value={parseInt(t.radius)} onChange={e=>setT({...t,radius:e.target.value+"px"})} className="w-full"/></label>
   <label>Particles: {t.particles}<input type="range" min={0} max={2000} step={100} value={t.particles} onChange={e=>setT({...t,particles:+e.target.value})} className="w-full"/></label>
   <label>Animation intensity: {t.motion}<input type="range" min={0} max={1} step={.1} value={t.motion} onChange={e=>setT({...t,motion:+e.target.value})} className="w-full"/></label>
   <input value={t.headline} onChange={e=>setT({...t,headline:e.target.value})} className={inp}/><input value={t.sub} onChange={e=>setT({...t,sub:e.target.value})} className={inp}/>
   <div className="flex gap-2"><button onClick={saveDraft} className="bg-slate-800 text-white px-4 py-2 rounded">Save draft</button><button onClick={publish} className="bg-blue-600 text-white px-4 py-2 rounded">Publish</button><button onClick={reset} className="px-4 py-2 border rounded">Reset</button></div></div>
   <iframe src="/?preview=1" title="Live preview" className="w-full h-[600px] bg-white rounded"/></div><p className="text-xs mt-2">Save draft, then reload the preview to see it. Publish makes it live.</p></>}
  {tab==="messages"&&<><h1 className="text-2xl font-semibold mb-4">Messages</h1>{ms.length===0&&<p>No messages yet.</p>}{ms.map(m=><div key={m.id} className={`bg-white p-4 rounded mb-3 ${m.read?"opacity-60":""}`}><b>{m.name}</b> · {m.email}<p className="my-2">{m.body}</p>
   <button onClick={async()=>{await sb.from("messages").update({read:true}).eq("id",m.id);load()}} className="mr-4 text-blue-600">Mark read</button><button onClick={async()=>{if(confirm("Delete message?")){await sb.from("messages").delete().eq("id",m.id);load()}}} className="text-red-600">Delete</button></div>)}</>}
  </main></div>}
