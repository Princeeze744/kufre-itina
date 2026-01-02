
import React from 'react';
import { SERVICES, getIcon } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 space-y-6 lg:space-y-0">
          <div className="max-w-xl">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
              My awesome <br />
              <span className="text-orange-500">services</span>
            </h2>
            <p className="text-slate-600 text-lg">
              I leverage the best tools in the market to build custom solutions that save you time, 
              reduce errors, and scale your business without increasing headcount.
            </p>
          </div>
          <div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-orange-100 transition-all">
              Download CV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group bg-slate-50 hover:bg-white p-8 rounded-[40px] border-2 border-transparent hover:border-orange-100 hover:shadow-2xl hover:shadow-orange-50 transition-all cursor-pointer flex flex-col items-center text-center"
            >
              <div className={`p-6 rounded-[30px] mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                {getIcon(service.icon)}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <button className="text-orange-500 font-bold text-sm hover:underline mt-auto">
                LEARN MORE
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
