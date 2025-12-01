// tomiwa: Redesigned creative legal-themed authentication page for Legal Hub
// Features sophisticated monochrome design with legal imagery and modern layout

import AuthForm from '../components/AuthForm';

export const metadata = {
  title: 'Legal Hub - Access Your Legal Hub',
  description: 'Welcome to the Future of Legal Technology - Sign in to Legal Hub',
};

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* tomiwa: Main grid layout handling responsive stacking and desktop split */}
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12">
        
        {/* tomiwa: Left Creative Panel - Legal Branding & Imagery 
            Spans 12 cols on mobile, 5 cols on large screens, 7 cols on xl screens for a modern asymmetric look */}
        <div className="relative hidden lg:flex lg:col-span-5 xl:col-span-5 bg-slate-950 overflow-hidden flex-col justify-between p-12 xl:p-16 text-white">
          
          {/* tomiwa: Background Image Layer - Lady Justice (Subtle & Professional)
              Updated to a grayscale Lady Justice image with low opacity (10%) to support mood without competing. */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 grayscale mix-blend-luminosity"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2012&auto=format&fit=crop')` // Unsplash: Lady Justice Statue
            }}
          />
          
          {/* tomiwa: Secondary Texture Layer for depth - Kept subtle */}
          <div 
            className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-soft-light"
          />

          {/* tomiwa: Gradient Overlay - Soft Navy Vertical Gradient
              Ensures text readability and adds a premium, deep feel. */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-900/20 to-slate-950/90" />

          {/* tomiwa: Top Content - Logo Area */}
          <div className="relative z-10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 border-2 border-white/20 rounded flex items-center justify-center backdrop-blur-sm">
                <span className="text-xl font-serif font-bold">L</span>
              </div>
              <span className="text-lg font-light tracking-widest uppercase opacity-80">Legal Hub</span>
            </div>
          </div>

          {/* tomiwa: Center Creative Content - Main Message */}
          <div className="relative z-10 mt-12">
            <h1 className="text-5xl xl:text-6xl font-serif font-bold leading-tight tracking-tight mb-6">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                Access Your
              </span>
              <span className="block text-white">
                Legal Hub
              </span>
            </h1>
            <div className="w-24 h-1 bg-white/20 mb-8"></div>
            <p className="text-xl xl:text-2xl text-slate-300 font-light leading-relaxed max-w-md">
              Welcome to the Future of <br/>
              <span className="font-medium text-white">Legal Technology</span>
            </p>
          </div>

          {/* tomiwa: Bottom Content - Trust Indicators 
              Updated "Verified Nigerian Lawyers" to replace generic encryption text. */}
          <div className="relative z-10">
            <div className="flex items-center space-x-8 text-sm font-medium text-slate-400">
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
                <span>Secure Access</span>
              </div>
              {/* tomiwa: Updated Trust Bar Item */}
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                <span>Verified Nigerian Lawyers</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 bg-purple-500 rounded-full"></div>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* tomiwa: Right Panel - Authentication Form
            Spans full width on mobile, remaining cols on desktop */}
        <div className="col-span-1 lg:col-span-7 xl:col-span-7 bg-slate-50 flex items-center justify-center relative">
          
          {/* tomiwa: Mobile Header (Visible only on small screens) */}
          <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center lg:hidden bg-white/80 backdrop-blur-md z-20 border-b border-slate-100">
            <span className="font-serif font-bold text-slate-900">Legal Hub</span>
          </div>

          {/* tomiwa: Decorative Background Elements for Right Side */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-slate-200/50 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[30%] bg-gray-200/50 rounded-full blur-3xl opacity-50"></div>
          </div>

          {/* tomiwa: Form Container with Responsive Sizing 
              Added responsive width comments for learning purposes as requested */}
          {/* tomiwa: Responsive container
              Edit the classes below to adjust sizing for each screen width */}
          <div className="w-full px-6 py-12 md:px-12 relative z-10 
            sm:w-[90%]    // Small screens (640px and up)
            md:w-4/5      // Medium screens (768px and up)
            lg:w-3/4      // Large screens (1024px and up)
            xl:w-2/3      // Extra large screens (1280px and up)
            2xl:w-1/2     // 2XL screens (1536px and up)
            max-w-md xl:max-w-lg
          ">
            
            {/* tomiwa: Mobile-only Welcome Text (Hidden on Desktop as it's in the left panel) */}
            <div className="lg:hidden mb-8 text-center">
              <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">
                Access Your Legal Hub
              </h1>
              <p className="text-slate-600">
                Welcome to the Future of Legal Technology
              </p>
            </div>

            {/* tomiwa: Authentication Component */}
            <AuthForm />

            {/* tomiwa: Footer / Copyright */}
            <div className="mt-8 text-center text-xs text-slate-400">
              &copy; {new Date().getFullYear()} Legal Hub Systems. All rights reserved.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
