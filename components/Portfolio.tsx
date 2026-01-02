
import React from 'react';
import { PROJECTS } from '../constants';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Portfolio: React.FC = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 space-y-6 md:space-y-0">
          <div>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-2">
              Recent <span className="text-orange-500">Project</span>
            </h2>
            <p className="text-slate-500">Building the future of business operations, one automation at a time.</p>
          </div>
          <div className="flex space-x-4">
            <button className="p-4 rounded-full border border-slate-200 hover:bg-orange-500 hover:text-white transition-all shadow-sm">
              <ChevronLeft size={24} />
            </button>
            <button className="p-4 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-all shadow-lg shadow-orange-100">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group relative rounded-[40px] overflow-hidden bg-slate-100 aspect-[4/3] shadow-lg">
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <span className="text-orange-400 font-semibold text-sm mb-1">{project.category}</span>
                <h3 className="text-white text-2xl font-bold">{project.title}</h3>
                <button className="mt-4 text-white text-sm font-bold underline underline-offset-4 decoration-orange-500">
                  View Case Study
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
