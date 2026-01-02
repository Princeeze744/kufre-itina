
import React from 'react';
import { CLIENT_LOGOS } from '../constants';

const Clients: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl font-extrabold text-slate-900">
            Work For All This <br />
            <span className="text-orange-500">Brand & Client</span>
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed max-w-lg">
            Trusted by forward-thinking companies worldwide. I've integrated these platforms into seamless 
            business processes that run 24/7 without intervention.
          </p>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-bold transition-all shadow-xl shadow-orange-200">
            Hire Me
          </button>
        </div>

        <div className="relative flex justify-center">
          <div className="w-full max-w-md aspect-square rounded-full border border-slate-200 relative animate-spin-slow" style={{ animationDuration: '20s' }}>
            {/* Center Logo - Hubspot Placeholder */}
            <div className="absolute inset-0 m-auto w-32 h-32 bg-white rounded-full shadow-2xl flex items-center justify-center p-6 border border-slate-50">
               <img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg" alt="Main Logo" className="w-full opacity-80" />
            </div>

            {/* Orbiting Logos */}
            {[0, 60, 120, 180, 240, 300].map((deg, i) => (
              <div 
                key={i}
                className="absolute w-16 h-16 bg-white rounded-full shadow-lg border border-slate-100 flex items-center justify-center p-3 animate-reverse-spin"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) rotate(${deg}deg) translate(180px) rotate(-${deg}deg)`
                }}
              >
                <img 
                  src={`https://picsum.photos/50/50?random=${i+20}`} 
                  alt="Client" 
                  className="w-full h-full rounded-full grayscale hover:grayscale-0 transition-all"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow linear infinite;
        }
        /* We'll handle the reverse-spin in JS or nested divs if needed, 
           but for simplicity, these orbiting divs will just rotate with the parent */
      `}</style>
    </section>
  );
};

export default Clients;
