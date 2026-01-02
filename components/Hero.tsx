
import React from 'react';
import { Star, Award, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 px-6 flex flex-col items-center overflow-hidden">
      {/* Background Blobs */}
      <div className="blob top-[-100px] left-[-100px] opacity-40"></div>
      <div className="blob bottom-[-100px] right-[-100px] bg-blue-400 opacity-20"></div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-orange-500 mb-4 border border-orange-50">
            <Zap size={16} />
            <span>AI & Automation Expert</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight text-slate-900">
            Hy! I Am <br />
            <span className="text-orange-500">Kufre Itina</span>
          </h1>
          
          <p className="text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            I help CEOs, Coaches & Entrepreneurs automate their work & save time using Python, N8N, Zapier, and Airtable. Let's turn your manual workflows into AI-powered growth engines.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-orange-200 w-full sm:w-auto">
              Hire Me
            </button>
            <button className="bg-white border-2 border-slate-100 hover:border-orange-500 text-slate-800 px-10 py-4 rounded-full text-lg font-bold transition-all w-full sm:w-auto">
              View Portfolio
            </button>
          </div>

          <div className="flex items-center justify-center lg:justify-start space-x-4 pt-4">
             <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <img key={i} src={`https://picsum.photos/100/100?random=${i+10}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Client" />
               ))}
             </div>
             <div className="text-sm">
                <div className="flex text-yellow-400">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <div className="text-slate-500 font-medium">150+ Workflows Delivered</div>
             </div>
          </div>
        </div>

        {/* Right Content - Visual Representation */}
        <div className="relative flex justify-center items-center">
          <div className="relative w-80 h-80 lg:w-[500px] lg:h-[500px]">
            {/* Main Blob Background */}
            <div className="absolute inset-0 bg-orange-400 rounded-full blur-[100px] opacity-20 animate-pulse"></div>
            
            {/* The Image Container */}
            <div className="relative z-10 w-full h-full bg-slate-200 rounded-[60px] overflow-hidden border-4 border-white shadow-2xl flex items-center justify-center">
              <img 
                src="https://picsum.photos/800/1000?random=5" 
                className="w-full h-full object-cover" 
                alt="Kufre Itina" 
              />
            </div>

            {/* Floating Cards */}
            <div className="absolute top-10 -left-10 z-20 glass p-4 rounded-2xl shadow-xl flex items-center space-x-3 float">
               <div className="bg-orange-100 p-2 rounded-xl">
                 <Award className="text-orange-500" size={24} />
               </div>
               <div>
                 <div className="font-bold text-slate-800 leading-none">Best Dev</div>
                 <div className="text-xs text-slate-500 mt-1">N8N Expert 2024</div>
               </div>
            </div>

            <div className="absolute bottom-20 -right-10 z-20 glass p-4 rounded-2xl shadow-xl flex items-center space-x-3 float" style={{ animationDelay: '2s' }}>
               <div className="bg-blue-100 p-2 rounded-xl">
                 <Zap className="text-blue-500" size={24} />
               </div>
               <div>
                 <div className="font-bold text-slate-800 leading-none">Fast ROI</div>
                 <div className="text-xs text-slate-500 mt-1">Automation Ninja</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
