"use client"

import Link from "next/link"
import { Rocket } from "lucide-react"


const Navbar =  () =>{
  return (
    
    <>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="bg-indigo-600 text-white/100 p-1 rounded-lg">
              <Rocket size={20} />
            </div>
            <span className="text-white/100">Nexus AI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <Link href="#home" className="hover:text-white transition-colors">Home</Link>
            <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          </div>

          <div className="flex items-center gap-4">
           <Link href="#auth"><button  className=" text-sm font-medium hover:text-indigo-400 text-white/100 transition-colors">Login</button></Link> 
           <Link href="#contact"><button className="bg-indigo-600 text-white/100 hover:bg-indigo-500 px-4 py-2 rounded-full text-sm font-semibold transition-all">
              Sign Up
            </button></Link> 
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar;
