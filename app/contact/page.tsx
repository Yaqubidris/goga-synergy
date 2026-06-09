'use client';

import React from 'react';

export default function ContactPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      
      {/* SECTION 1: CINEMATIC DIRECTORY HERO */}
      <section className="w-full pt-20 pb-12 lg:pt-32 lg:pb-20 bg-gradient-to-b from-brand-gray to-white relative overflow-hidden">
        {/* Subtle engineering grid background */}
        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-brand-red font-black text-xs uppercase tracking-[0.3em]">
              <span className="w-8 h-[2px] bg-brand-red inline-block" />
              <span>Communications Desk</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-brand-dark leading-none">
              Establish Direct <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-red-500 to-brand-dark">
                Operational Liaison.
              </span>
            </h1>
            <p className="text-gray-500 font-medium text-sm sm:text-base leading-relaxed max-w-xl pt-2">
              Connect directly with our regional command desks, customs brokerage teams, or long-haul logistics coordinators.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE MULTI-NODE INQUIRY GRID */}
      <section className="w-full pb-20 lg:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Physical Corporate Nodes (5 Columns) */}
            <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
              
              {/* Node 1: Northern Command (HQ) */}
              <div className="border-l-2 border-brand-red pl-6 space-y-3">
                <div className="text-[10px] tracking-[0.2em] font-black text-brand-red uppercase">
                  Northern Operational Command (HQ)
                </div>
                <h3 className="text-lg font-black text-brand-dark uppercase tracking-tight">Kano Hub</h3>
                <p className="text-xs font-medium text-gray-500 leading-relaxed">
                  Coordinates inland dry port customs frameworks, northern distribution routing, and corporate governance.
                </p>
                <div className="text-xs font-bold text-brand-dark pt-1 space-y-1">
                  <p>📍 Commercial District, Kano, Nigeria</p>
                  <p>✉️ kano.desk@gogasynergy.com</p>
                </div>
              </div>

              {/* Node 2: Southern Maritime Command */}
              <div className="border-l-2 border-brand-dark pl-6 space-y-3">
                <div className="text-[10px] tracking-[0.2em] font-black text-gray-400 uppercase">
                  Maritime Entry Command
                </div>
                <h3 className="text-lg font-black text-brand-dark uppercase tracking-tight">Lagos Field Office</h3>
                <p className="text-xs font-medium text-gray-500 leading-relaxed">
                  Manages physical port extraction, terminal staging, and frontline customs command clearance across coastal berths.
                </p>
                <div className="text-xs font-bold text-brand-dark pt-1 space-y-1">
                  <p>📍 Port Gate Corridor, Apapa, Lagos, Nigeria</p>
                  <p>✉️ lagos.desk@gogasynergy.com</p>
                </div>
              </div>

              {/* Support Availability Notice */}
              <div className="bg-brand-gray p-5 rounded-xl border border-gray-100/80 text-xs font-medium text-gray-500 leading-relaxed">
                <strong className="text-brand-dark font-black uppercase tracking-wider block mb-1 text-[10px]">Operations Status</strong>
                Our port desks inside Apapa and terminal clearance units maintain synchronized field access matching active customs schedules.
              </div>

            </div>

            {/* Right Side: High-Fidelity Communications Engine (7 Columns) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-xl space-y-6">
              <div>
                <h3 className="text-lg font-black text-brand-dark uppercase tracking-tight">Secure Message Routing</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Transmission encrypted directly to operational leads</p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Your Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Yakubu Idris" 
                      className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-brand-dark"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Corporate Email</label>
                    <input 
                      type="email" 
                      placeholder="name@company.com" 
                      className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-brand-dark"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Subject Sector</label>
                  <select className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-gray-500">
                    <option>Corporate Account Onboarding</option>
                    <option>Customs Valuation / HS Coding Dispute</option>
                    <option>Long-Haul Haulage Contract Tenders</option>
                    <option>General Institutional Partnership</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Message Payload</label>
                  <textarea 
                    rows={5} 
                    placeholder="Provide detailed context regarding your cargo schedule, manifest numbers, or corporate collaboration parameters..."
                    className="w-full bg-brand-gray border border-gray-200 p-4 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-brand-dark placeholder:text-gray-400"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-dark hover:bg-brand-dark/90 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-md transition-all duration-200 active:scale-98"
                >
                  Dispatch Message to Command Desk
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}