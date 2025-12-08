import { Link, Outlet, useLocation } from 'react-router-dom'
import { ImagePlus, Palette, UserCircle, CloudUpload } from 'lucide-react'
import { cn } from '../lib/utils'
import { motion } from 'framer-motion'
import { ToastContainer } from '../components/ui/ToastContainer';

export function Layout() {
  const location = useLocation()
  
  const navItems = [
    { icon: ImagePlus, label: 'Asset Generator', href: '/generate' },
    { icon: Palette, label: 'Style Model', href: '/models' },
    { icon: CloudUpload, label: 'Upload to Drive', href: '/upload' },
  ]

  return (
    <div className="flex h-screen w-full bg-mesh text-foreground font-sans overflow-hidden relative">
      <main className="flex-1 flex flex-col min-w-0 relative w-full h-full">
         <Outlet />
      </main>

      {/* Floating Dock Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-2 p-2 rounded-full bg-white/20 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-indigo-500/10"
        >
           {/* Logo/Home */}
           <Link to="/generate" className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-200 to-rose-200 flex items-center justify-center text-slate-700 font-bold shadow-lg shadow-indigo-500/10 mr-2 hover:scale-105 transition-transform">
              P
           </Link>

           <div className="w-px h-6 bg-black/10 mx-1" />

           {/* Nav Items */}
           {navItems.map((item) => {
             const Icon = item.icon
             const isActive = location.pathname === item.href
             return (
               <Link
                 key={item.href}
                 to={item.href}
                 className={cn(
                   "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all relative",
                   isActive 
                     ? "text-white bg-black/90 shadow-lg" 
                     : "text-muted-foreground hover:bg-black/5 hover:text-foreground"
                 )}
               >
                 <Icon className="w-4 h-4" />
                 <span>{item.label}</span>
               </Link>
             )
           })}

           <div className="w-px h-6 bg-black/10 mx-1" />
           
           {/* Profile */}
           <button className="w-9 h-9 rounded-full bg-black/5 flex items-center justify-center text-muted-foreground hover:bg-black/10 transition-colors">
              <UserCircle className="w-5 h-5" />
           </button>
        </motion.div>
      </div>
      <ToastContainer />
    </div>
  )
}
