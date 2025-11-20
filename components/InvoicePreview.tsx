import React, { useState, useRef } from 'react';
import { InvoiceData, InvoiceStyle } from '../types';
import { QrCode, TriangleAlert, Fingerprint, Zap, Check, Download, Loader2, ImageDown } from 'lucide-react';

interface InvoicePreviewProps {
  data: InvoiceData;
  isVictimView?: boolean; // Optional prop to differentiate view modes if needed later
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ data }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const invoiceRef = useRef<HTMLDivElement>(null);
  
  const totalCost = data.items.reduce((sum, item) => sum + item.cost, 0);
  
  const handleShareImage = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSharing || !invoiceRef.current) return;

    setIsSharing(true);

    try {
      // 1. Ensure html2canvas is loaded
      if (!(window as any).html2canvas) {
         await new Promise<void>((resolve, reject) => {
            const script = document.createElement('script');
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";
            script.onload = () => resolve();
            script.onerror = () => reject(new Error('Failed to load html2canvas library'));
            document.head.appendChild(script);
         });
      }
      
      const h2c = (window as any).html2canvas;
      if (!h2c) throw new Error("Image generator not available");

      // 2. Generate Canvas
      const canvas = await h2c(invoiceRef.current, {
        scale: 3, // Higher quality
        useCORS: true,
        backgroundColor: null, // Allow transparency if needed, though we style bg
        logging: false,
        ignoreElements: (element: Element) => element.hasAttribute('data-html2canvas-ignore')
      });

      // 3. Convert to Blob and Download
      canvas.toBlob((blob: Blob | null) => {
        if (!blob) throw new Error('Blob generation failed');
        downloadImage(blob);
      }, 'image/png');

    } catch (error) {
      console.error('Image generation failed:', error);
      alert('Could not save image. Please try again or check your connection.');
      setIsSharing(false);
    }
  };

  const downloadImage = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `BillMyBro_${data.invoiceNumber}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setShareSuccess(true);
    setTimeout(() => {
        setShareSuccess(false);
        setIsSharing(false);
    }, 2000);
  };

  // Helper to render the button content based on state
  const renderButtonContent = (defaultText: string, defaultIcon: React.ReactNode) => {
    if (isSharing) {
      return (
        <>
          <Loader2 className="w-3 h-3 animate-spin" />
          <span>SAVING...</span>
        </>
      );
    }
    if (shareSuccess) {
      return (
        <>
          <Check className="w-3 h-3" />
          <span>SAVED!</span>
        </>
      );
    }
    return (
      <>
        {defaultIcon}
        <span>{defaultText}</span>
      </>
    );
  };

  // ---------------------------------------------------------------------------
  // STYLE: CORPORATE -> "CEO MINDSET" (Minimalist, High Fashion Brutalist)
  // ---------------------------------------------------------------------------
  if (data.style === InvoiceStyle.CORPORATE) {
    return (
      <div ref={invoiceRef} className="w-full max-w-md mx-auto bg-white shadow-xl rounded-none border-4 border-black font-sans transform transition-all duration-500 relative overflow-hidden group">
        
        {/* Top Bar */}
        <div className="bg-black text-white p-4 flex justify-between items-center">
           <div className="flex items-center gap-3">
             <div className="font-black tracking-tighter text-xl uppercase italic">
                OFFICIAL NOTICE
             </div>
             <button 
                onClick={handleShareImage}
                disabled={isSharing}
                data-html2canvas-ignore="true"
                className="flex items-center gap-1 bg-white text-black px-2 py-1 text-[10px] font-bold uppercase hover:bg-neo-lime transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Save Invoice Image"
             >
                {renderButtonContent('SAVE ASSET', <Download className="w-3 h-3" />)}
             </button>
           </div>
           <div className="text-xs font-mono border border-white px-2 py-1">
              {data.invoiceNumber}
           </div>
        </div>

        <div className="p-8 pb-12 bg-white">
          <div className="mb-10">
            <h1 className="text-5xl font-black tracking-tighter leading-none mb-2">INVOICE</h1>
            <p className="text-sm font-bold uppercase tracking-widest border-b-4 border-black pb-2">
              From the desk of {data.senderName || "The Boss"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
               <p className="text-[10px] font-bold uppercase bg-black text-white inline-block px-1 mb-1">Billed To</p>
               <p className="font-bold text-xl leading-tight break-words">{data.clientName}</p>
            </div>
            <div className="text-right">
               <p className="text-[10px] font-bold uppercase bg-black text-white inline-block px-1 mb-1">Due Date</p>
               <p className="font-bold text-red-600 text-lg">{data.dueDate}</p>
            </div>
          </div>

          <div className="space-y-6 mb-12">
             {data.items.map((item, i) => (
                <div key={item.id} className="border-b-2 border-black pb-3 flex items-start justify-between gap-4">
                   <div className="flex items-baseline gap-2 flex-1">
                      <span className="font-mono font-bold text-xs text-slate-400">0{i+1}</span>
                      <span className="font-bold text-sm leading-tight">{item.description}</span>
                   </div>
                   <span className="font-black text-lg whitespace-nowrap">{item.cost}</span>
                </div>
             ))}
          </div>
          
          <div className="mt-8">
             <p className="font-bold text-sm uppercase mb-1">Total Amount</p>
             <div className="relative inline-block">
                <div className="absolute inset-0 bg-neo-lime transform translate-x-1 translate-y-1 border-2 border-black"></div>
                <div className="relative bg-neo-lime border-2 border-black px-4 py-2 flex items-baseline gap-2">
                   <span className="text-4xl font-black leading-none">{totalCost}</span>
                   <span className="text-lg font-bold leading-none">{data.currency}</span>
                </div>
             </div>
          </div>

        </div>

        <div className="bg-slate-100 p-4 border-t-4 border-black flex justify-between items-center">
           <div className="text-xs font-bold uppercase">
              <p>Payable via</p>
              <p className="text-slate-500">CASH / SOUL / DIGNITY</p>
           </div>
           <QrCode className="w-12 h-12" />
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // STYLE: LEGAL -> "FEDERAL CASE" (Manila folder, Redacted, Scary)
  // ---------------------------------------------------------------------------
  if (data.style === InvoiceStyle.LEGAL) {
    return (
      <div ref={invoiceRef} className="w-full max-w-md mx-auto bg-[#fdfbf7] shadow-xl border-2 border-slate-300 p-1 font-mono relative group">
        {/* Background texture overlay */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cardboard-flat.png')] pointer-events-none"></div>
        
        {/* Share Button as a "Copy Summons" Label */}
        <button 
          onClick={handleShareImage}
          disabled={isSharing}
          data-html2canvas-ignore="true"
          className="absolute top-2 right-2 z-30 bg-slate-800 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest border border-slate-600 hover:bg-black flex items-center gap-1 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
           {renderButtonContent('SAVE EVIDENCE', <ImageDown className="w-3 h-3" />)}
        </button>

        {/* Red Stamp */}
        <div className="absolute top-12 right-8 border-4 border-red-700 text-red-700 p-2 transform rotate-12 opacity-80 z-20 pointer-events-none mix-blend-multiply">
           <p className="text-xs font-black uppercase text-center leading-none">FINAL<br/>NOTICE</p>
        </div>

        <div className="border border-slate-800 p-6 h-full relative z-10 bg-[#f4f1ea]">
           
           <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-4">
              <TriangleAlert className="w-8 h-8 text-red-700 flex-shrink-0" />
              <div className="flex-1 text-center">
                 <h1 className="text-2xl font-bold uppercase tracking-widest text-slate-900 leading-none mb-1">DEPARTMENT OF PETTY</h1>
                 <p className="text-[10px] uppercase tracking-[0.3em]">Official Grievance Filing</p>
              </div>
              <div className="w-8"></div>
           </div>

           <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-xs mb-6">
              <div className="font-bold uppercase text-slate-500 text-right">Case No:</div>
              <div className="font-bold text-slate-900">{data.invoiceNumber}</div>
              
              <div className="font-bold uppercase text-slate-500 text-right">Plaintiff:</div>
              <div className="font-bold text-slate-900 uppercase">{data.senderName || "Unknown"}</div>
              
              <div className="font-bold uppercase text-slate-500 text-right">Defendant:</div>
              <div className="font-bold text-slate-900 uppercase bg-yellow-200 inline-block w-max px-1">{data.clientName}</div>
              
              <div className="font-bold uppercase text-slate-500 text-right">Severity:</div>
              <div className="font-bold text-red-700">CRITICAL</div>
           </div>

           <div className="mb-4 text-xs uppercase font-bold border-b border-black pb-1">Description of Offense(s)</div>
           <div className="space-y-3 mb-8 min-h-[100px]">
              {data.items.map((item, idx) => (
                 <div key={item.id} className="flex justify-between items-start text-xs leading-relaxed gap-4 border-b border-dashed border-slate-300 pb-2">
                    <div className="flex gap-2">
                       <span className="font-bold text-slate-500">{idx+1}.</span>
                       <span className="font-medium">{item.description}</span>
                    </div>
                    <div className="font-bold font-mono whitespace-nowrap">{item.cost}</div>
                 </div>
              ))}
           </div>

           <div className="border-t-4 border-double border-slate-800 pt-4 flex justify-between items-center mb-8">
              <span className="text-sm font-bold uppercase tracking-wide">Total Judgment:</span>
              <span className="text-xl font-bold bg-slate-900 text-white px-2 py-1 font-sans">{totalCost} {data.currency}</span>
           </div>

           <div className="text-center mt-auto pt-6 border-t border-slate-300">
              <p className="text-[10px] text-slate-500 mb-4 max-w-[200px] mx-auto leading-tight">By scanning below, you admit guilt and forfeit all rights to complain about it later.</p>
              <div className="inline-block bg-white p-2 border border-slate-300">
                 <QrCode className="w-16 h-16" />
              </div>
           </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // STYLE: LOCAL -> "THE DRIP" (Neon, Cyber, Street)
  // ---------------------------------------------------------------------------
  return (
    <div ref={invoiceRef} className="w-full max-w-md mx-auto bg-black text-white shadow-2xl rounded-xl overflow-hidden font-sans relative border-2 border-neo-pink group">
       {/* Glitch effect decorations */}
       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neo-pink via-neo-yellow to-neo-cyan"></div>
       <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-neo-cyan via-neo-lime to-neo-pink"></div>
       
       {/* Share Button */}
       <button 
         onClick={handleShareImage}
         disabled={isSharing}
         data-html2canvas-ignore="true"
         className="absolute top-4 right-4 z-50 bg-neo-pink text-black px-3 py-1 rounded-full text-xs font-black hover:bg-white hover:text-neo-pink transition-all flex items-center gap-1 border border-black shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:translate-y-[2px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
       >
          {renderButtonContent('SAVE IMAGE', <Download className="w-3 h-3" />)}
       </button>

       <div className="p-6 pt-10 relative z-10">
          <div className="flex justify-between items-start mb-8">
             <div>
                <h2 className="text-3xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neo-lime to-neo-cyan animate-pulse">
                   PAY UP
                </h2>
                <p className="text-xs font-bold text-neo-pink uppercase tracking-widest">Don't make it awkward</p>
             </div>
             <Fingerprint className="w-8 h-8 text-neo-cyan opacity-50" />
          </div>

          <div className="bg-slate-900/50 rounded-lg border border-slate-800 p-4 backdrop-blur-sm mb-6">
             <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-800">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-neo-pink to-purple-600 flex items-center justify-center font-bold text-lg shrink-0">
                   {data.senderName ? data.senderName[0].toUpperCase() : '?'}
                </div>
                <div>
                   <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Request From</p>
                   <p className="font-bold text-sm text-white">{data.senderName || "Your Bro"}</p>
                </div>
             </div>
             
             <div className="space-y-3">
                {data.items.map((item) => (
                   <div key={item.id} className="flex justify-between items-center bg-black/40 p-3 rounded border-l-2 border-neo-lime gap-3">
                      <p className="text-xs font-medium leading-tight text-slate-200">{item.description}</p>
                      <p className="text-sm font-bold text-neo-lime whitespace-nowrap">{item.cost}</p>
                   </div>
                ))}
             </div>
          </div>

          <div className="text-center mb-8 py-4">
             <p className="text-xs font-bold text-slate-500 uppercase mb-1 tracking-[0.2em]">Total Drip Tax</p>
             <div className="text-6xl font-black text-white drop-shadow-[2px_2px_0px_rgba(255,0,255,0.5)] leading-none mb-2">
                {totalCost}
             </div>
             <p className="text-sm font-bold text-neo-yellow">{data.currency}</p>
          </div>

          <div className="bg-gradient-to-r from-neo-pink to-purple-600 p-[2px] rounded-lg">
             <div className="bg-black rounded-md p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <Zap className="w-5 h-5 text-neo-yellow fill-current" />
                   <span className="font-bold text-sm uppercase">Instant Transfer</span>
                </div>
                <QrCode className="w-8 h-8 text-white" />
             </div>
          </div>
          
          <p className="text-[10px] text-center text-slate-600 mt-4 font-mono">
             ID: {data.invoiceNumber} // {data.createdAt}
          </p>
       </div>
    </div>
  );
};