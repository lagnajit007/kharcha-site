"use client"
import {useEffect} from "react"
import {usePathname} from "next/navigation"
export default function SmoothScrollProvider(){
const path=usePathname()
useEffect(()=>{
let dead=false,cleanup
const start=()=>import("@/lib/motion").then(m=>{if(!dead)cleanup=m.setup()})
const id=requestAnimationFrame(start)
return ()=>{dead=true;cancelAnimationFrame(id);cleanup?.()}
},[path])
return null
}
