"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { CATEGORIES, type Project } from "@/lib/supabase";
export default function Works({projects}:{projects:Project[]}){
 const [cat,setCat]=useState("All");const [open,setOpen]=useState<Project|null>(null);
 const list=projects.filter(p=>cat==="All"||p.category===cat);
 return <section id="works" className="px-6 md:px-16 py-28">
  <h2 className="font-display text-5xl md:text-7xl mb-10">Selected work</h2>
  <div className="flex flex-wrap gap-2 mb-12" role="tablist">{["All",...CATEGORIES].map(c=>
   <button key={c} role="tab" aria-selected={cat===c} onClick={()=>setCat(c)} className={`px-4 py-2 text-sm rounded-t border ${cat===c?"bg-acc border-acc":"border-white/15 hover:border-cy"}`}>{c}</button>)}</div>
  {list.length===0&&<p className="opacity-70">No projects in this category yet. Add one from the admin panel.</p>}
  <div className="grid md:grid-cols-6 gap-5">{list.map((p,i)=>
   <button key={p.id} onClick={()=>setOpen(p)} className={`group relative text-left overflow-hidden rounded-t bg-surf aspect-video ${i%3===0?"md:col-span-4":"md:col-span-2"}`}>
    {p.thumbnail_url&&<img loading="lazy" src={p.thumbnail_url} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"/>}
    <div className="absolute inset-0 bg-gradient-to-t from-bg/90 to-transparent"/>
    <div className="absolute bottom-0 p-5"><div className="text-xs opacity-70">{p.category}</div><div className="font-display text-2xl">{p.title}</div></div></button>)}</div>
  <AnimatePresence>{open&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-bg/95 grid place-items-center p-6" role="dialog" aria-modal>
   <button aria-label="Close" onClick={()=>setOpen(null)} className="absolute top-6 right-6"><X/></button>
   <div className="w-full max-w-5xl"><div className="aspect-video bg-black rounded-t overflow-hidden">{open.video_url&&(open.video_url.match(/\.(mp4|webm)$/)?<video src={open.video_url} controls autoPlay className="w-full h-full"/>:<iframe src={open.video_url} allowFullScreen className="w-full h-full" title={open.title}/>)}</div>
   <h3 className="font-display text-4xl mt-6">{open.title}</h3><p className="mt-2 max-w-prose opacity-80">{open.description}</p></div></motion.div>}</AnimatePresence></section>}
