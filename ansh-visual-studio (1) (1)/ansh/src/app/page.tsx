"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { sb, DEFAULT_THEME, type Theme, type Project } from "@/lib/supabase";
import Works from "@/components/Works";
const Hero3D=dynamic(()=>import("@/components/Hero3D"),{ssr:false});
const SERVICES=["Professional Video Editing","Cinematic Editing","Motion Graphics","YouTube Video Editing","Social Media Content","AI Advertisement Editing","Creative Storytelling"];
export default function Home(){
 const [t,setT]=useState<Theme>(DEFAULT_THEME);const [ps,setPs]=useState<Project[]>([]);const [sent,setSent]=useState("");
 useEffect(()=>{(async()=>{
  const preview=new URLSearchParams(location.search).get("preview")==="1";
  const {data:s}=await sb.from("site_settings").select("key,value").in("key",preview?["theme","theme_draft"]:["theme"]);
  const m=Object.fromEntries((s||[]).map(r=>[r.key,r.value]));setT({...DEFAULT_THEME,...(m.theme||{}),...(preview?m.theme_draft||{}:{})});
  const {data:p}=await sb.from("projects").select("*").eq("published",true).order("sort_order");setPs((p||[]) as Project[]);})()},[]);
 async function send(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const f=new FormData(e.currentTarget);
  const {error}=await sb.from("messages").insert({name:f.get("name"),email:f.get("email"),body:f.get("body")});
  setSent(error?"Message failed to send. Please try again.":"Message sent. I'll reply soon.");if(!error)e.currentTarget.reset();}
 const css={"--bg":t.bg,"--ink":t.ink,"--accent":t.accent,"--cyan":t.cyan,"--surface":t.surface,"--radius":t.radius} as React.CSSProperties;
 return <main style={css} className="bg-bg text-ink min-h-screen">
  <header className="fixed top-0 inset-x-0 z-40 flex justify-between px-6 md:px-16 py-5 backdrop-blur"><span className="font-display text-xl">Ansh Visual Studio</span>
   <nav className="flex gap-6 text-sm"><a href="#works">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></nav></header>
  <section className="relative h-screen overflow-hidden"><div className="absolute inset-0"><Hero3D accent={t.accent} particles={Math.round(t.particles*t.motion)}/></div>
   <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent"/>
   <div className="relative h-full flex flex-col justify-end px-6 md:px-16 pb-24 max-w-5xl"><h1 className="font-display text-6xl md:text-9xl leading-[.95]">{t.headline}</h1>
    <p className="mt-6 text-lg opacity-80">{t.sub}</p><div className="mt-8 flex gap-3"><a href="#works" className="px-6 py-3 bg-acc rounded-t">View the work</a><a href="#contact" className="px-6 py-3 border border-white/25 rounded-t">Start a project</a></div></div></section>
  <Works projects={ps}/>
  <section id="services" className="px-6 md:px-16 py-28"><h2 className="font-display text-5xl md:text-7xl mb-10">What I make</h2>
   <ul className="divide-y divide-white/10 max-w-3xl">{SERVICES.map(s=><li key={s} className="py-5 font-display text-3xl hover:text-cy transition-colors">{s}</li>)}</ul></section>
  <section id="contact" className="px-6 md:px-16 py-28 max-w-2xl"><h2 className="font-display text-5xl mb-8">Tell me about your video</h2>
   <form onSubmit={send} className="grid gap-4">{[["name","Name"],["email","Email"]].map(([n,l])=><label key={n} className="grid gap-1 text-sm">{l}<input required name={n} type={n==="email"?"email":"text"} className="bg-surf rounded-t p-3"/></label>)}
    <label className="grid gap-1 text-sm">Project details<textarea required name="body" rows={5} className="bg-surf rounded-t p-3"/></label>
    <button className="px-6 py-3 bg-acc rounded-t w-fit">Send message</button><p role="status">{sent}</p></form></section></main>}
