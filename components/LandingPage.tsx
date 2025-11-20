import React, { useState } from 'react';
import { InvoiceData } from '../types';
import { InvoicePreview } from './InvoicePreview';
import { ShieldAlert, CheckCircle2, RotateCcw, Siren } from 'lucide-react';

interface LandingPageProps {
  data: InvoiceData;
  onDispute: () => void;
  onReset: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ data, onDispute, onReset }) => {
  const [hasPaid, setHasPaid] = useState(false);

  if (hasPaid) {
    return (
      <div className="min-h-screen bg-neo-lime flex flex-col items-center justify-center p-4 text-center font-sans">
        <div className="bg-white p-8 border-4 border-black shadow-neo-lg max-w-md w-full relative">
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-16 h-16 bg-black border-2 border-white text-neo-lime rounded-full flex items-center justify-center">
             <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black text-black mb-4 mt-6 uppercase italic">DEBT SETTLED</h1>
          <p className="text-black font-medium mb-6 border-b-2 border-black pb-4">
            You have retained your dignity (and your aura points). The sender has been notified that you are not a total mooch.
          </p>
          <div className="bg-slate-100 p-4 border-2 border-black mb-6">
            <p className="text-xs font-bold uppercase mb-1">Total Paid</p>
            <p className="font-black text-2xl text-black">{data.items.reduce((a,b) => a + b.cost, 0)} {data.currency}</p>
          </div>
          <button 
            onClick={onReset}
            className="w-full py-3 px-4 bg-black text-white border-2 border-black font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 uppercase tracking-wider"
          >
            <RotateCcw className="w-4 h-4" /> Revenge Invoice
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 flex flex-col items-center font-sans relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-neo-yellow rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-neo-pink rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>

      <div className="mb-8 text-center relative z-10">
         <div className="inline-flex items-center gap-2 bg-red-600 text-white text-sm font-black px-4 py-2 border-2 border-black shadow-neo mb-4 transform -rotate-2">
           <Siren className="w-4 h-4 animate-spin" />
           OUTSTANDING PAYMENT REQUEST
         </div>
         <h1 className="text-4xl font-black text-black mt-2 uppercase italic tracking-tighter">You've Been Served</h1>
      </div>

      <div className="w-full max-w-md mb-24 relative z-10">
        <InvoicePreview data={data} isVictimView={true} />
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-white border-t-4 border-black p-4 z-50">
        <div className="max-w-md mx-auto w-full flex gap-4">
           <button 
             onClick={() => onDispute()}
             className="flex-1 py-4 px-4 bg-red-100 text-red-600 border-2 border-black shadow-neo font-black text-lg hover:bg-red-200 active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all flex items-center justify-center gap-2 uppercase"
           >
             <ShieldAlert className="w-6 h-6" />
             Dispute
           </button>
           <button 
             onClick={() => setHasPaid(true)}
             className="flex-1 py-4 px-4 bg-neo-lime text-black border-2 border-black shadow-neo font-black text-lg hover:bg-lime-400 active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all uppercase"
           >
             PAY NOW
           </button>
        </div>
        <p className="text-[10px] text-slate-500 text-center mt-2 uppercase font-bold">
           Payments processed via "Trust Me Bro" secure gateway.
        </p>
      </div>
    </div>
  );
};