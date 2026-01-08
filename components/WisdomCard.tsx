
import React from 'react';
import { WisdomPerspective } from '../types';

interface WisdomCardProps {
  data: WisdomPerspective;
  icon: React.ReactNode;
  colorClass: string;
}

const WisdomCard: React.FC<WisdomCardProps> = ({ data, icon, colorClass }) => {
  return (
    <div className={`p-6 rounded-2xl shadow-sm border border-slate-200 glass transition-all hover:shadow-md ${colorClass}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-full bg-white/50">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-800">{data.teacher}</h3>
      </div>
      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Perspective</h4>
          <p className="text-slate-700 leading-relaxed italic">{data.perspective}</p>
        </div>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Inner Action</h4>
          <p className="text-slate-700 leading-relaxed font-medium">{data.advice}</p>
        </div>
        {data.quote && (
          <div className="pt-4 border-t border-slate-100 italic text-slate-500 text-sm">
            "{data.quote}"
          </div>
        )}
      </div>
    </div>
  );
};

export default WisdomCard;
