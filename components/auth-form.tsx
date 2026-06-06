import { login, signup } from '../login/action'
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react'


const AuthSection = () => {
  return (
    <section id="auth" className="py-24 px-4 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side: Content & Benefits */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
                Ready to build your <br />
                <span className="text-indigo-500 text-gradient">AI Experience?</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                Join a community of developers building high-performance
                chatbots with Next.js 15, Prisma, and Google Gemini.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "Developer First",
                  desc: "Pre-configured with Gemini API and SQLite.",
                  icon: <Zap className="text-indigo-500" />
                },
                {
                  title: "Secure by Design",
                  desc: "Protected by Prisma migrations and Supabase SSR.",
                  icon: <ShieldCheck className="text-indigo-500" />
                },
                {
                  title: "Instant Setup",
                  desc: "Start chatting in less than 5 minutes.",
                  icon: <CheckCircle2 className="text-indigo-500" />
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="text-white font-semibold">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: The Login Card */}
          <div className="w-full flex justify-center lg:justify-end">
            <AuthCard />
          </div>

        </div>
      </div>
    </section>
  )
}

const AuthCard = () => {
  return (
    <div id='auth' className="w-full max-w-md bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 shadow-2xl">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Get Started</h3>
        <p className="text-slate-500 text-sm">Log in or create a new account to continue.</p>
      </div>

      <form className="space-y-5">

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 ml-1">Name</label>
          <input
            name="name"
            type="text"
            placeholder="Your name"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl h-12 px-4 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
          <input
            name="email"
            type="email"
            placeholder="name@example.com"
            required
            className="w-full bg-slate-950 border border-slate-800 rounded-xl h-12 px-4 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
          <input
            name="password"
            type="password"
            placeholder="••••••••"
            required
            className="w-full bg-slate-950 border border-slate-800 rounded-xl h-12 px-4 text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all placeholder:text-slate-700"
          />
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button
            formAction={login}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white h-12 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20 active:scale-[0.98]">
            Sign In
          </button>

          <button
            formAction={signup}
            className="w-full bg-slate-800 hover:bg-slate-700 text-white h-12 rounded-xl font-bold transition-all active:scale-[0.98]"
          >
            Create Account
          </button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-slate-600 leading-relaxed">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  )
}

export default AuthSection;
