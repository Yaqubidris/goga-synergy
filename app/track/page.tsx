'use client';

import React, { useState } from 'react';

export default function TrackingPortal() {
  const [trackingId, setTrackingId] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    
    setIsLoading(true);
    // Simulate high-speed data extraction from secure terminal database
    setTimeout(() => {
      setIsLoading(false);
      setHasSearched(true);
    }, 900);
  };

  const triggerDemo = () => {
    setTrackingId('GOGA-9402-KANO');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setHasSearched(true);
    }, 700);
  };

  return (
    <main className="w-full min-h-screen bg-brand-gray text-brand-dark">
      
      {/* PORTAL INPUT HEADER SECTION */}
      <section className="w-full pt-20 pb-12 lg:pt-28 lg:pb-16 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3rem_3rem]" />
        
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 text-brand-red font-black text-xs uppercase tracking-[0.3em] justify-center">
            <span className="w-6 h-[2px] bg-brand-red inline-block" />
            <span>Synergy Node Core</span>
            <span className="w-6 h-[2px] bg-brand-red inline-block" />
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase">
            Global Cargo Tracking Hub
          </h1>
          <p className="text-gray-400 font-medium text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Input your assigned container identification vector, Bill of Lading sequence, or customs manifest index below to pull absolute status matrices.
          </p>

          {/* Core Input Field Box */}
          <div className="max-w-xl mx-auto pt-4">
            <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-sm">
              <input 
                type="text"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                placeholder="Enter Container ID (e.g., GOGA-9402-KANO)"
                className="flex-1 bg-transparent px-4 py-3 text-xs font-bold uppercase tracking-wider text-white placeholder:text-gray-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-brand-red hover:bg-red-600 disabled:bg-gray-700 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 shadow-md active:scale-98"
              >
                {isLoading ? 'Querying...' : 'Fetch Metrics'}
              </button>
            </form>
            
            {/* Quick Pitch Link For Owner Demonstration */}
            <div className="mt-3 text-left sm:text-center">
              <button 
                type="button"
                onClick={triggerDemo}
                className="text-[10px] font-black text-brand-red hover:text-red-400 uppercase tracking-widest bg-brand-red/10 px-3 py-1 rounded-full transition-colors border border-brand-red/20 inline-block"
              >
                ⚡ Trigger Live Pitch Demo (GOGA-9402-KANO)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PORTAL CONTENT VIEWPORT */}
      <section className="max-w-4xl mx-auto px-6 py-12 lg:py-20">
        
        {/* STATE 0: PRE-SEARCH GRAPHIC FRAME */}
        {!hasSearched && !isLoading && (
          <div className="w-full text-center py-16 bg-white border border-gray-100 rounded-3xl shadow-xl space-y-4 p-8">
            <div className="w-16 h-16 bg-brand-gray rounded-2xl flex items-center justify-center font-black text-gray-300 text-xl mx-auto border border-gray-100">
              ⎋
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-black text-brand-dark uppercase tracking-wide">Awaiting Manifest Query</h3>
              <p className="text-xs font-medium text-gray-400 max-w-xs mx-auto leading-relaxed">
                No active asset matrix has been called to viewport. Enter an ID above or click the pitch demo trigger to review layout architecture.
              </p>
            </div>
          </div>
        )}

        {/* STATE 1: LOADING ENGINE INFRASTRUCTURE */}
        {isLoading && (
          <div className="w-full text-center py-24 bg-white border border-gray-100 rounded-3xl shadow-xl p-8 flex flex-col items-center justify-center space-y-4">
            <div className="w-8 h-8 border-4 border-brand-red border-t-transparent rounded-full animate-spin" />
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-dark animate-pulse">
              Extracting Live Customs Terminal Nodes...
            </p>
          </div>
        )}

        {/* STATE 2: THE HIGH-FIDELITY INTERACTIVE LOGISTICS TIMELINE */}
        {hasSearched && !isLoading && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Top Container Metadata Profile Board */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-6 text-xs font-bold uppercase tracking-wider relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-brand-red" />
              <div>
                <p className="text-gray-400 text-[9px]">Asset Identifier</p>
                <p className="text-brand-dark font-black text-sm mt-0.5">{trackingId}</p>
              </div>
              <div>
                <p className="text-gray-400 text-[9px]">Consignment Spec</p>
                <p className="text-brand-dark font-black text-sm mt-0.5">1x 40ft FCL</p>
              </div>
              <div>
                <p className="text-gray-400 text-[9px]">Current Node Vector</p>
                <p className="text-brand-red font-black text-sm mt-0.5">Kaduna Transit</p>
              </div>
              <div>
                <p className="text-gray-400 text-[9px]">Est. Depot Terminal Arrival</p>
                <p className="text-brand-dark font-black text-sm mt-0.5 text-emerald-600">June 12, 2026</p>
              </div>
            </div>

            {/* The Cinematic Vertical Structural Timeline Engine */}
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-xl space-y-10 relative">
              
              {/* Timeline continuous vertical connecting skeletal bar */}
              <div className="absolute left-[27px] sm:left-[39px] top-12 bottom-12 w-[2px] bg-gradient-to-b from-emerald-500 via-brand-red to-gray-100" />

              {/* NODE NODE 04: CURRENT ACTIVE POSITION (KADUNA TRANSIT CORRIDOR) */}
              <div className="relative flex gap-4 sm:gap-8 items-start group">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-brand-red border-4 border-red-100 flex items-center justify-center text-white text-[10px] font-black z-10 shadow-md shrink-0 ring-4 ring-brand-red/20 animate-pulse" />
                <div className="space-y-1.5 flex-1 bg-red-50/40 p-4 rounded-xl border border-brand-red/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[9px] font-black text-brand-red uppercase tracking-widest bg-red-100/60 px-2 py-0.5 rounded">
                      In Transit // Active Node Location
                    </span>
                    <span className="text-[10px] font-bold text-gray-400">June 09, 2026 // 11:42 AM</span>
                  </div>
                  <h4 className="text-sm font-black text-brand-dark uppercase tracking-tight">Kaduna Interstate Logistics Corridor Checkpoint</h4>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    Container fleet cleared regional border checkpoint line coordinates safely. Rig security parameters verified operational. Moving directly north along the primary highway corridor towards final Kano dry port terminal commands.
                  </p>
                </div>
              </div>

              {/* NODE NODE 03: APAPA PORT EXTRACTION COMPLETED */}
              <div className="relative flex gap-4 sm:gap-8 items-start group">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-emerald-500 border-4 border-emerald-100 flex items-center justify-center text-white text-[10px] font-black z-10 shadow-md shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">
                      Milestone Finalized
                    </span>
                    <span className="text-[10px] font-bold text-gray-400">June 07, 2026 // 03:15 PM</span>
                  </div>
                  <h4 className="text-sm font-black text-brand-dark uppercase tracking-tight">Port Terminal Gate Exit & Haulage Deployment</h4>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    Physical container assets successfully loaded onto secured long-haul flatbed freight fleet. Official port gate exit stamps cleared terminal authority logs. Demurrage metrics halted at 0.00.
                  </p>
                </div>
              </div>

              {/* NODE NODE 02: CUSTOMS BRAKAGE RELEASE ARCHITECTURE APPROVED */}
              <div className="relative flex gap-4 sm:gap-8 items-start group">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-emerald-500 border-4 border-emerald-100 flex items-center justify-center text-white text-[10px] font-black z-10 shadow-md shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">
                      Milestone Finalized
                    </span>
                    <span className="text-[10px] font-bold text-gray-400">June 06, 2026 // 09:30 AM</span>
                  </div>
                  <h4 className="text-sm font-black text-brand-dark uppercase tracking-tight">Customs Assessment Command Release Issued</h4>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    HS classification alignment passed terminal assessment checks cleanly. Final trade tariff obligations verified and processed under custom single-window protocols. Asset status updated to unrestricted release.
                  </p>
                </div>
              </div>

              {/* NODE NODE 01: VESSEL BERTHING & CARGO ARRIVAL */}
              <div className="relative flex gap-4 sm:gap-8 items-start group">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-emerald-500 border-4 border-emerald-100 flex items-center justify-center text-white text-[10px] font-black z-10 shadow-md shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">
                      Origin Manifest Node
                    </span>
                    <span className="text-[10px] font-bold text-gray-400">June 04, 2026 // 22:10 PM</span>
                  </div>
                  <h4 className="text-sm font-black text-brand-dark uppercase tracking-tight">Vessel Berthing & Terminal Unloading Complex</h4>
                  <p className="text-xs font-medium text-gray-500 leading-relaxed">
                    Ocean vessel berthed safely at Apapa Port Terminals. Container offloaded from cellular ship stacks and marshaled into staging lane arrays for physical inspection tasks.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

      </section>
    </main>
  );
}