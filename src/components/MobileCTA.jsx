import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, ChevronRight } from 'lucide-react';

const MobileCTA = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] px-4 pb-4">
      <div className="bg-[#1e3a8a] text-white rounded-2xl shadow-2xl p-4 flex items-center justify-between border border-white/10 backdrop-blur-lg">
        <div className="flex items-center gap-3">
          <div className="bg-[#14b8a6] p-2 rounded-lg">
            <TrendingUp size={20} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">Success Metric</p>
            <p className="text-sm font-black">98% Clean Claims</p>
          </div>
        </div>
        
        <Link 
          to="/contact" 
          className="bg-[#14b8a6] hover:bg-[#0d9488] text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition-all active:scale-95 shadow-lg"
        >
          Free Audit <ChevronRight size={14} />
        </Link>
      </div>
    </div>
  );
};

export default MobileCTA;