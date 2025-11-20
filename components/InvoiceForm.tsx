import React from 'react';
import { InvoiceData, InvoiceStyle, LineItem, MarketplaceItem } from '../types';
import { CURRENCIES, DUE_DATES } from '../constants';
import { Trash2, Plus, ArrowDown, GripVertical } from 'lucide-react';
import { Marketplace } from './Marketplace';

interface InvoiceFormProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({ data, onChange }) => {

  const addMarketplaceItem = (mItem: MarketplaceItem) => {
    const newItem: LineItem = {
       id: Math.random().toString(36).substr(2, 9),
       description: mItem.description,
       originalDescription: mItem.description,
       cost: mItem.cost
    };
    onChange({ ...data, items: [...data.items, newItem] });
  };

  const removeItem = (id: string) => {
    onChange({ ...data, items: data.items.filter(i => i.id !== id) });
  };

  const updateItem = (id: string, field: keyof LineItem, value: any) => {
    onChange({
      ...data,
      items: data.items.map(i => i.id === id ? { ...i, [field]: value } : i)
    });
  };

  const addItem = () => {
    onChange({
      ...data,
      items: [...data.items, { id: Math.random().toString(), description: '', originalDescription: '', cost: 0 }]
    });
  };

  return (
    <div className="bg-white border-4 border-black shadow-neo p-6 md:p-8 relative z-10">
      <div className="space-y-8">
        
        {/* Header Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label className="block text-sm font-bold text-black uppercase mb-2 border-l-4 border-neo-pink pl-2">Your Name (Plaintiff)</label>
              <input 
                type="text" 
                value={data.senderName}
                onChange={e => onChange({...data, senderName: e.target.value})}
                placeholder="e.g. Boss Man"
                className="neo-input bg-white text-black"
              />
           </div>
           <div>
              <label className="block text-sm font-bold text-black uppercase mb-2 border-l-4 border-neo-cyan pl-2">Friend's Name (Defendant)</label>
              <input 
                type="text" 
                value={data.clientName}
                onChange={e => onChange({...data, clientName: e.target.value})}
                placeholder="e.g. Rahul"
                className="neo-input bg-white text-black"
              />
           </div>
        </div>

        {/* Configuration */}
        <div className="bg-neo-yellow border-2 border-black p-4 shadow-neo-sm">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                 <label className="block text-xs font-black text-black uppercase mb-1">Aesthetic</label>
                 <select 
                   value={data.style}
                   onChange={e => onChange({...data, style: e.target.value as InvoiceStyle})}
                   className="w-full p-2 bg-white text-black border-2 border-black outline-none font-bold focus:bg-white cursor-pointer"
                 >
                   <option value={InvoiceStyle.CORPORATE}>CEO Mindset (Minimal)</option>
                   <option value={InvoiceStyle.LEGAL}>Federal Case (Scary)</option>
                   <option value={InvoiceStyle.LOCAL}>The Drip (Dark/Neon)</option>
                 </select>
              </div>
              <div>
                 <label className="block text-xs font-black text-black uppercase mb-1">Currency</label>
                 <select 
                   value={data.currency}
                   onChange={e => onChange({...data, currency: e.target.value})}
                   className="w-full p-2 bg-white text-black border-2 border-black outline-none font-bold focus:bg-white cursor-pointer"
                 >
                    {CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                 </select>
              </div>
              <div>
                 <label className="block text-xs font-black text-black uppercase mb-1">Due Date</label>
                 <select 
                   value={data.dueDate}
                   onChange={e => onChange({...data, dueDate: e.target.value})}
                   className="w-full p-2 bg-white text-black border-2 border-black outline-none font-bold focus:bg-white cursor-pointer"
                 >
                    {DUE_DATES.map(d => <option key={d} value={d}>{d}</option>)}
                 </select>
              </div>
           </div>
        </div>

        {/* Line Items - IMPROVED ALIGNMENT */}
        <div className="space-y-4">
           <div className="flex justify-between items-end border-b-4 border-black pb-1">
             <label className="block text-sm font-bold text-black uppercase">Grievances (Line Items)</label>
             <span className="text-[10px] font-bold uppercase text-slate-500">Price</span>
           </div>
           
           <div className="space-y-3">
             {data.items.map((item, index) => (
               <div key={item.id} className="flex items-stretch bg-white border-2 border-black shadow-neo-sm hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-all">
                  
                  {/* Description Area */}
                  <div className="flex-1 relative border-r-2 border-black">
                    <textarea 
                        value={item.description}
                        onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                        placeholder="What did they do?"
                        className="w-full h-full p-3 outline-none resize-none text-sm font-bold bg-transparent min-h-[60px]"
                    />
                  </div>

                  {/* Cost Input */}
                  <div className="w-24 relative border-r-2 border-black bg-slate-50">
                     <span className="absolute top-1 left-1 text-[8px] font-black text-slate-400 uppercase z-10 pointer-events-none">Cost</span>
                     <input 
                        type="number" 
                        value={item.cost}
                        onChange={(e) => updateItem(item.id, 'cost', parseFloat(e.target.value))}
                        className="w-full h-full pt-4 pb-1 px-2 text-center bg-transparent outline-none font-black text-lg"
                        placeholder="0"
                     />
                  </div>

                  {/* Delete Button */}
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="w-12 flex items-center justify-center text-black hover:bg-red-500 hover:text-white transition-colors group/del"
                    title="Remove Item"
                  >
                    <Trash2 className="w-5 h-5 group-hover/del:scale-110 transition-transform" />
                  </button>
               </div>
             ))}
           </div>

           <button onClick={addItem} className="flex items-center gap-2 text-sm font-black uppercase hover:bg-neo-cyan px-3 py-3 border-2 border-dashed border-black hover:border-solid hover:shadow-neo-sm transition-all w-full justify-center bg-slate-50">
              <Plus className="w-4 h-4" /> Add Another Grievance
           </button>
        </div>

        <Marketplace onAddItem={addMarketplaceItem} />

        {/* Footer Action */}
        <div className="pt-6 text-center md:hidden">
           <p className="text-xs font-bold text-slate-500 uppercase mb-2">Finished Editing?</p>
           <a href="#preview-section" className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-sm font-bold uppercase border-2 border-black">
              Scroll to Preview <ArrowDown className="w-4 h-4" />
           </a>
        </div>

      </div>
    </div>
  );
};