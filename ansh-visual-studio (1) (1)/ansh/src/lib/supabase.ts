import { createClient } from "@supabase/supabase-js";
export const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export type Project={id:string;title:string;category:string;description:string;thumbnail_url:string|null;video_url:string|null;featured:boolean;published:boolean;sort_order:number};
export const CATEGORIES=["YouTube Videos","Minecraft Videos","Gaming Edits","Motion Graphics","AI Advertisements","Shorts & Reels","Commercial Projects","Other Creative Projects"];
export const DEFAULT_THEME={bg:"#050b1a",ink:"#e8eefc",accent:"#2f6bff",cyan:"#5fd0ff",surface:"#0c1a38",radius:"6px",particles:600,motion:1,headline:"Turning Ideas Into Cinematic Experiences.",sub:"Professional Video Editing | Motion Graphics | Creative Storytelling"};
export type Theme=typeof DEFAULT_THEME;
