"use client"
import AuthSection from '../components/auth-form';
import {useEffect, useState } from 'react';
import { ChevronRight, Layout, Zap, Shield, Check } from 'lucide-react';
export default function LandingPage(){
const [Count, setCount] = useState(false);

const toggle_status= ()=>{
  setCount((prev) =>  !prev) 
}

useEffect(() => {
  if (Count === true){
      setTimeout(() => {
        console.log(Count);

      },5000);
    }
  
}, [Count])



  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-indigo-500/30">

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-indigo-400 text-xs font-medium mb-6">
        
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
            Build faster with <br /> modern intelligence.
          </h1>
          <p className="text-lg text-slate-400 mb-10 max-w-2xl mx-auto">
            The ultimate starter for your next big idea. Fully responsive, 
            type-safe, and optimized for peak performance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
              Get Started Free <ChevronRight size={18} />
            </button>
            <button className="w-full sm:w-auto bg-slate-900 border border-slate-800 px-8 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Everything you need</h2>
            <p className="text-slate-400">Powering the next generation of web apps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="text-yellow-400" />, title: "Instant Response", desc: "Built-in edge functions for zero latency." },
              { icon: <Shield className="text-blue-400" />, title: "Secure by Default", desc: "Enterprise-grade encryption for all data." },
              { icon: <Layout className="text-purple-400" />, title: "Custom UI", desc: "Tailwind CSS and Shadcn UI components." }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl border border-slate-800 bg-slate-950 hover:border-indigo-500/50 transition-colors group">
                <div className="mb-4 p-3 bg-slate-900 w-fit rounded-lg group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans/Pricing Section */}
      <section id="plans" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-slate-400">No hidden fees. Scale as you grow.</p>
          </div>

          <div className="grid md:grid-cols-2 max-w-4xl mx-auto gap-8">
            {/* Free Plan */}
            <div className="p-8 rounded-3xl border border-slate-800 bg-slate-950">
              <h3 className="text-lg font-medium mb-2">Hobby</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-sm text-slate-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {['5 Projects', 'Community Support', 'Basic Analytics'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-slate-300">
                    <Check size={16} className="text-indigo-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl border border-slate-800 hover:bg-slate-900 transition-colors font-semibold">
                Start for free
              </button>
            </div>

            {/* Pro Plan */}
            <div className="p-8 rounded-3xl border-2 border-indigo-600 bg-slate-950 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-indigo-600 text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest">Popular</div>
              <h3 className="text-lg font-medium mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-6">$19<span className="text-sm text-slate-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                {['Unlimited Projects', 'Priority Support', 'Advanced Analytics', 'Custom Domains'].map(item => (
                  <li key={item} className="flex items-center gap-2 text-slate-300">
                    <Check size={16} className="text-indigo-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-colors font-semibold shadow-lg shadow-indigo-500/20">
                Go Pro
              </button>
            </div>
          </div>
        </div>
      </section>
{/* Auth Section */}
 <h2>Status : {Count ?  "Active": "notActive" }</h2>
 <button onClick={toggle_status}>Click Me</button>



<AuthSection  />
      {/* Footer / About Info */}
      <footer id="about" className="border-t border-slate-800 py-12 px-4 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-sm">
            © 2026 Nexus AI. Built with Next.js 15.
          </div>
          <div className="flex gap-6 text-slate-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

