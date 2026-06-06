import Link from 'next/link'
import { Home, ArrowLeft, Ghost } from 'lucide-react'
import { Button } from "../components/ui/button" 
export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 text-center">
      {/* Visual Element */}
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full" />
        <Ghost size={120} className="relative text-indigo-500 animate-bounce transition-all duration-1000" />
      </div>

      {/* Text Content */}
      <div className="space-y-4 max-w-md relative z-10">
        <h1 className="text-8xl font-extrabold text-white tracking-tighter">
          404
        </h1>
        <h2 className="text-2xl font-semibold text-slate-200">
          Lost in the matrix?
        </h2>
        <p className="text-slate-400 leading-relaxed">
          The page you&apos;re looking for has been moved, deleted, or never existed in this timeline.
        </p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
        <Button 
          variant="outline" 
          className="w-full sm:w-auto border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl h-12 px-6"
          asChild
        >
          <Link href="javascript:history.back()" className="flex items-center gap-2">
            <ArrowLeft size={18} />
            Go Back
          </Link>
        </Button>

        <Button 
          className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl h-12 px-8 font-bold shadow-lg shadow-indigo-500/20"
          asChild
        >
          <Link href="/" className="flex items-center gap-2">
            <Home size={18} />
            Return Home
          </Link>
        </Button>
      </div>

      {/* Decorative background grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
    </div>
  )
}
