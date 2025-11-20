import React, { useState } from 'react';
import { INITIAL_INVOICE } from './constants';
import { InvoiceData } from './types';
import { InvoiceForm } from './components/InvoiceForm';
import { InvoicePreview } from './components/InvoicePreview';
import { ScrollText, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(INITIAL_INVOICE);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-100">
      {/* Navbar */}
      <nav className="bg-white border-b-4 border-black px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-50">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-neo-lime border-2 border-black shadow-neo-sm flex items-center justify-center text-black transform -rotate-3 shrink-0">
               <ScrollText className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-2xl italic tracking-tighter text-black leading-none">BillMyBro</span>
              <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wide leading-none mt-1">
                Forged by Mayank Pandey using Gemini 3
              </span>
            </div>
         </div>
         <div>
            <span className="hidden sm:inline-block text-xs font-bold px-3 py-1 bg-neo-yellow border-2 border-black shadow-neo-sm text-black uppercase">Petty Invoice Generator</span>
         </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto p-4 md:p-8 pb-24">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* Left Col: Form */}
            <div className="order-2 lg:order-1">
               <div className="mb-6">
                  <h1 className="text-4xl font-black text-black mb-2 uppercase transform -skew-x-6">Create Invoice</h1>
                  <div className="bg-black text-white inline-block px-2 py-1 transform skew-x-6">
                     <p className="font-mono text-sm">Step 1: Fill details. Step 2: Save & Send.</p>
                  </div>
               </div>
               <InvoiceForm 
                  data={invoiceData} 
                  onChange={setInvoiceData} 
               />
            </div>

            {/* Right Col: Live Preview */}
            <div className="order-1 lg:order-2 lg:sticky lg:top-32" id="preview-section">
               <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-black text-black uppercase tracking-wider bg-neo-cyan border-2 border-black px-2 py-1 shadow-neo-sm transform rotate-1">Live Preview</h2>
                  <div className="text-xs font-bold text-slate-500">Auto-updates</div>
               </div>
               <div className="flex justify-center perspective-1000 mb-8 lg:mb-0">
                 <InvoicePreview data={invoiceData} />
               </div>
               
               <div className="hidden lg:block mt-8 bg-white p-4 border-2 border-black shadow-neo text-sm text-black relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-12 h-12 bg-neo-pink rounded-full opacity-50 blur-xl"></div>
                  <p className="font-black mb-1 uppercase">💡 Pro Tip:</p>
                  <p className="font-medium">Use the <span className="bg-neo-yellow px-1 border border-black text-xs font-bold">MARKETPLACE</span> to quickly add common petty grievances.</p>
               </div>
            </div>

         </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white border-t-4 border-black py-12 px-6">
         <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            
            <div>
               <h3 className="text-2xl font-black italic tracking-tighter mb-2">
                  Forged by <span className="text-neo-pink">Mayank Pandey</span> using <span className="text-transparent bg-clip-text bg-gradient-to-r from-neo-cyan to-neo-lime">Gemini 3</span>
               </h3>
               <p className="text-slate-500 text-xs uppercase tracking-widest font-mono">
                  © {new Date().getFullYear()} BillMyBro // Petty Cash, Major Drama.
               </p>
            </div>

            <a 
               href="https://mayank-portfolio-rose.vercel.app/" 
               target="_blank" 
               rel="noopener noreferrer"
               className="group relative inline-block"
            >
               <div className="absolute inset-0 bg-neo-lime translate-x-2 translate-y-2 border-2 border-white"></div>
               <div className="relative bg-black border-2 border-white text-white px-6 py-3 font-black uppercase tracking-wider flex items-center gap-2 hover:-translate-y-1 hover:translate-x-1 hover:bg-white hover:text-black transition-all">
                  Who is Mayank?
                  <ExternalLink className="w-4 h-4" />
               </div>
            </a>

         </div>
      </footer>
    </div>
  );
};

export default App;