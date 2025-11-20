import React from 'react';
import { MARKETPLACE_ITEMS } from '../constants';
import { MarketplaceItem } from '../types';
import { Plus } from 'lucide-react';

interface MarketplaceProps {
  onAddItem: (item: MarketplaceItem) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ onAddItem }) => {
  // Color cycling for cards
  const bgColors = ['bg-neo-pink', 'bg-neo-cyan', 'bg-neo-yellow', 'bg-white'];

  return (
    <div className="space-y-4 mt-8 border-t-4 border-black pt-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg font-black text-black uppercase italic bg-black text-white px-2 transform -skew-x-12 inline-block">Marketplace of Grievances</h3>
        <span className="text-[10px] font-bold text-slate-500 uppercase">Scroll for more pettiness</span>
      </div>
      
      {/* Scrollable Container */}
      <div className="max-h-[500px] overflow-y-auto pr-2 -mr-2 pb-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MARKETPLACE_ITEMS.map((item, idx) => {
             const bgColor = bgColors[idx % bgColors.length];
             return (
              <button
                key={item.id}
                onClick={() => onAddItem(item)}
                className={`flex items-start text-left p-4 ${bgColor} border-2 border-black shadow-neo-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all group h-full min-h-[100px]`}
              >
                <span className="text-3xl mr-3 filter drop-shadow-md">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold text-sm text-black leading-tight">{item.title}</span>
                    <Plus className="w-5 h-5 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-slate-800 font-medium leading-snug line-clamp-2 border-l-2 border-black pl-2 mt-1">{item.description}</p>
                  <div className="mt-2 inline-block px-1 bg-black text-white text-[10px] font-bold">
                    {item.cost} CREDITS
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};