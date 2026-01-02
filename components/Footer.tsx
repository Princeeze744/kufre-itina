
import React from 'react';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center space-y-12 md:space-y-0">
        <div className="max-w-md">
          <div className="font-bold text-3xl tracking-tight mb-6">
            Kufre<span className="text-orange-500">.</span>Itina
          </div>
          <p className="text-slate-400 leading-relaxed mb-8">
            Expert AI Agent Developer & Workflow Automator. Based in Abuja, Nigeria, working with forward-thinking leaders across the globe.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="p-3 bg-slate-800 rounded-2xl hover:bg-orange-500 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-3 bg-slate-800 rounded-2xl hover:bg-orange-500 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-3 bg-slate-800 rounded-2xl hover:bg-orange-500 transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="p-3 bg-slate-800 rounded-2xl hover:bg-orange-500 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="glass bg-white/5 border-white/10 p-10 rounded-[40px] w-full md:w-auto md:min-w-[400px]">
          <h3 className="text-2xl font-bold mb-6">Ready to scale?</h3>
          <p className="text-slate-400 mb-8">Let's discuss how automation can grow your business.</p>
          <form className="space-y-4">
             <input 
               type="email" 
               placeholder="Your Email Address" 
               className="w-full bg-slate-800 border-none rounded-2xl px-6 py-4 text-white focus:ring-2 focus:ring-orange-500 outline-none transition-all"
             />
             <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-orange-500/20">
               Send Message
             </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-slate-500 text-sm flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <div>© 2024 Kufre Itina. All rights reserved.</div>
        <div className="flex space-x-8">
           <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
           <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
