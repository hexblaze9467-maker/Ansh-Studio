import "./globals.css";
import { Instrument_Serif, Manrope } from "next/font/google";
const d=Instrument_Serif({weight:"400",subsets:["latin"],variable:"--f-display"});
const b=Manrope({subsets:["latin"],variable:"--f-body"});
export const metadata={title:"Ansh Visual Studio",description:"Professional video editing, motion graphics and creative storytelling."};
export default function L({children}:{children:React.ReactNode}){return <html lang="en" className={`${d.variable} ${b.variable}`}><body>{children}</body></html>}
