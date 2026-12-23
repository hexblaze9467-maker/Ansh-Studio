"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
function Lens({accent}:{accent:string}){const r=useRef<THREE.Group>(null);
 useFrame(({pointer},dt)=>{if(!r.current)return;r.current.rotation.y+=(pointer.x*.8-r.current.rotation.y)*dt*2;r.current.rotation.x+=(-pointer.y*.5-r.current.rotation.x)*dt*2;});
 return <Float speed={1.2} floatIntensity={.6}><group ref={r}>{[1.6,1.15,.7].map((s,i)=><mesh key={i} rotation={[0,0,i]}><torusGeometry args={[s,.035,16,120]}/><meshStandardMaterial color={accent} metalness={.9} roughness={.25}/></mesh>)}</group></Float>}
function Dust({n}:{n:number}){const p=useMemo(()=>{const a=new Float32Array(n*3);for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*14;return a},[n]);const r=useRef<THREE.Points>(null);
 useFrame((_,dt)=>{if(r.current)r.current.rotation.y+=dt*.02});
 return <Points ref={r} positions={p}><PointMaterial size={.018} color="#5fd0ff" transparent opacity={.55} depthWrite={false}/></Points>}
export default function Hero3D({accent,particles}:{accent:string;particles:number}){
 const low=typeof window!=="undefined"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 return <Canvas dpr={[1,1.5]} camera={{position:[0,0,5],fov:50}} frameloop={low?"demand":"always"}>
 <ambientLight intensity={.4}/><pointLight position={[3,3,4]} intensity={30} color="#5fd0ff"/><Lens accent={accent}/><Dust n={low?0:particles}/></Canvas>}
