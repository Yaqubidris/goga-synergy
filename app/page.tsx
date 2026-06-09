'use client';

import React, { useState } from 'react';

export default function Home() {
  const [trackingId, setTrackingId] = useState('');

  const handleTrackingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;
    // We will hook this up to our MySQL router action later!
    alert(`Connecting to database to look up tracking key: ${trackingId}`);
  };

  return (
    <main className="min-h-screen bg-white">
      
      {/* SECTION 1: THE PREMIUM HERO SHOWCASE */}
      <section className="relative w-full bg-brand-dark overflow-hidden py-20 lg:py-32">
        {/* Subtle geometric background grid for an industrial feel */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text & Interactive Input Columns */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-brand-red/10 border border-brand-red/20 px-3 py-1.5 rounded-full text-brand-red text-xs font-bold uppercase tracking-wider">
              <span>✦ Global Logistics Hub</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
              End-to-End <br />
              <span className="text-brand-red">Customs Clearance</span> <br />
              & Freight Solutions.
            </h1>
            
            <p className="text-gray-400 text-base sm:text-lg max-w-xl font-medium leading-relaxed">
              GOGA SYNERGY is a trusted agency simplifying port procedures, tariff classifications, and nationwide transportation coordination so your business can focus entirely on growth.
            </p>

            {/* Premium Interactive Tracking Bar Card */}
            <div className="bg-brand-dark/50 backdrop-blur-md p-2 rounded-xl border border-gray-800 max-w-xl shadow-2xl">
              <form onSubmit={handleTrackingSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-grow">
                  <input 
                    type="text"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    placeholder="Enter Container / Bill of Lading ID..."
                    className="w-full h-14 bg-brand-dark/90 text-white rounded-lg pl-5 pr-4 text-sm font-semibold placeholder-gray-500 border border-gray-700 focus:outline-none focus:border-brand-red transition-all duration-300"
                  />
                </div>
                <button 
                  type="submit"
                  className="h-14 bg-brand-red hover:bg-red-600 text-white font-bold px-8 rounded-lg text-xs uppercase tracking-wider shadow-lg transition-all duration-200 active:scale-98 shrink-0"
                >
                  Track Cargo
                </button>
              </form>
            </div>
          </div>

          {/* Right Visual Perspective Showcase Column */}
          <div className="lg:col-span-5 relative hidden lg:block">
            {/* Custom stylized layout blocks creating the abstract lines of stacked shipping containers */}
            <div className="relative w-full aspect-square max-w-[440px] mx-auto flex items-center justify-center">
              {/* Outer Glow Ring */}
              <div className="absolute w-72 h-72 border-4 border-dashed border-brand-red/20 rounded-full animate-[spin_120s_linear_infinite]" />
              
              {/* Abstract structural block mimicking the branding layout */}
              <div className="w-64 h-80 bg-brand-red rounded-2xl shadow-2xl transform -rotate-6 relative overflow-hidden group hover:rotate-0 transition-transform duration-500 border-4 border-white">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                <div className="absolute bottom-6 left-6 z-20 text-white">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-red-200">Import & Export</p>
                  <p className="text-xl font-black uppercase tracking-tight mt-1">Kano Hub Gateway</p>
                </div>
                {/* Simulated Container Ridges Pattern */}
                <div className="absolute inset-0 opacity-15 flex justify-between px-2">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className="w-1 h-full bg-white" />
                  ))}
                </div>
              </div>

              {/* Second offset structural block */}
              <div className="absolute w-56 h-72 bg-gray-900 rounded-2xl shadow-2xl transform translate-x-16 translate-y-12 rotate-12 border-2 border-gray-800 -z-10" />
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: METRICS / AUTHORITY LINE */}
      <section className="bg-brand-gray border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center lg:text-left">
            {[
              { label: "Port Logistics", detail: "End-to-End Handling" },
              { label: "Tariff Analysis", detail: "Compliant Classification" },
              { label: "Duty Execution", detail: "Optimized Payment Processing" },
              { label: "Northern Hub", detail: "Direct Delivery to Kano" }
            ].map((metric, idx) => (
              <div key={idx} className="border-r border-gray-200 last:border-0 px-4">
                <p className="text-[10px] uppercase font-bold tracking-widest text-brand-red">{metric.label}</p>
                <p className="text-sm font-extrabold text-brand-dark mt-1">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* SECTION 3: CINEMATIC & MOBILE-OPTIMIZED SERVICES HUB */}
      <section className="w-full py-24 lg:py-36 bg-gradient-to-b from-white via-brand-gray to-white relative overflow-hidden">
        
        {/* Decorative subtle cinematic light flare background elements */}
        <div className="absolute top-1/4 -left-64 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl pointer-events-none hidden lg:block" />
        <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-brand-dark/5 rounded-full blur-3xl pointer-events-none hidden lg:block" />

        <div className="max-w-7xl mx-auto px-6">
          
          {/* Asymmetric Section Header Layout (Cinematic Editorial Style) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-16 lg:mb-24">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center space-x-2 text-brand-red font-black text-xs uppercase tracking-[0.25em]">
                <span className="w-6 h-[2px] bg-brand-red inline-block" />
                <span>Our Capabilities</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-brand-dark leading-tight">
                Architecting Seamless <br className="hidden sm:inline" />
                Global Trade Routes.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-500 font-medium text-sm sm:text-base leading-relaxed border-l-2 border-brand-red/30 pl-4 lg:pl-6">
                Goga Synergy handles complex international operations from port declaration to doorstep arrival, simplifying multi-jurisdictional compliance for growth-driven businesses.
              </p>
            </div>
          </div>

          {/* Premium Hyper-Interactive & Mobile-Friendly Cards Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {[
              {
                number: "01",
                title: "Customs Clearance",
                tagline: "Port Procedures & Tariffs",
                desc: "Complete, precision-guided management of complex documentation, strict tariff classifications, and automated duty validation structures.",
              },
              {
                number: "02",
                title: "Import & Export",
                tagline: "Cross-Border Compliance",
                desc: "End-to-end global trade execution powered by an in-depth operational understanding of international customs regulations.",
              },
              {
                number: "03",
                title: "Transportation",
                tagline: "Direct Northern Logistics",
                desc: "Strategic haulage coordination and optimized nationwide delivery lanes designed to ensure rapid, high-security cargo arrival.",
              }
            ].map((service, index) => (
            <div 
                key={index}
                className="group relative bg-white border border-gray-100 p-8 sm:p-10 rounded-2xl transition-all duration-300 transform will-change-transform select-none hover:shadow-[0_30px_60px_-15px_rgba(15,23,42,0.08)] hover:-translate-y-2 !active:scale-95 !active:bg-gray-50/50 overflow-hidden flex flex-col justify-between min-h-[340px] sm:min-h-[380px]"
              >
                {/* Invisible Hover Glow Grid Frame */}
                <div className="absolute inset-0 border border-transparent group-hover:border-brand-red/20 rounded-2xl transition-colors duration-500 pointer-events-none" />
                
                {/* Large Background Cinematic Numbers */}
                <div className="absolute -right-4 -bottom-6 text-9xl font-black text-slate-100/70 select-none group-hover:text-brand-red/5 transition-colors duration-500 font-sans z-0">
                  {service.number}
                </div>

                <div className="relative z-10 space-y-6">
                  {/* Top Header Card row */}
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-brand-red uppercase tracking-widest bg-red-50 inline-block px-2.5 py-1 rounded">
                      {service.tagline}
                    </p>
                    <h3 className="text-2xl font-black text-brand-dark tracking-tight pt-3 group-hover:text-brand-red transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>

                  {/* Body Copy description text */}
                  <p className="text-gray-500 text-xs sm:text-sm font-medium leading-relaxed max-w-[280px] sm:max-w-none">
                    {service.desc}
                  </p>
                </div>

                {/* Bottom Interactive Arrow Action (Premium indicator) */}
                <div className="relative z-10 pt-6 flex items-center space-x-2 text-brand-dark group-hover:text-brand-red transition-colors duration-300">
                  <span className="text-xs font-bold uppercase tracking-wider">Explore Solution</span>
                  <svg 
                    className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1.5" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: CORPORATE PROFILE & HIGH-IMPACT CALL TO ACTION */}
      <section className="w-full pb-24 lg:pb-36 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Corporate Profile Value Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-brand-dark rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
            {/* Subtle industrial line accents reminiscent of container structural ridges */}
            <div className="absolute inset-y-0 right-0 w-1/3 opacity-5 flex justify-between pointer-events-none hidden lg:flex">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-[2px] h-full bg-white" />
              ))}
            </div>

            {/* Left Content Side: The Corporate Message */}
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <span className="text-[10px] tracking-[0.2em] font-black text-brand-red uppercase bg-red-950/40 px-3 py-1.5 rounded border border-brand-red/20 inline-block">
                Corporate Mandate
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                Simplifying the Clearance Process So Your Business Can Focus on Growth.
              </h2>
              <p className="text-gray-400 text-sm sm:text-base font-medium leading-relaxed">
                With deep structural knowledge of international trade regulations and a strict client-focused approach, we manage tariff classifications, port documentation, and carrier compliance from end to end. We remove regulatory friction so local operations scale smoothly.
              </p>
              
              {/* Regional Office Coordinates Line */}
              <div className="pt-4 border-t border-gray-800 flex flex-col sm:flex-row gap-4 sm:gap-8 text-xs font-semibold text-gray-400">
                <div>
                  <p className="text-brand-red uppercase tracking-wider text-[10px] font-bold">Operational HQ</p>
                  <p className="mt-1 text-gray-300">No 04, JHD PLAZA, Civic Center Rd, Kano</p>
                </div>
                <div>
                  <p className="text-brand-red uppercase tracking-wider text-[10px] font-bold">Direct Desk</p>
                  <p className="mt-1 text-gray-300">0803 910 2240</p>
                </div>
              </div>
            </div>

            {/* Right Content Side: The High-Impact Engagement Button Container */}
            <div className="lg:col-span-5 flex flex-col justify-center items-start lg:items-end relative z-10">
              <div className="w-full bg-gradient-to-br from-brand-red to-red-700 p-8 rounded-2xl text-white space-y-6 shadow-xl border border-red-400/20">
                <h3 className="text-xl font-black uppercase tracking-tight">Ready to clear cargo?</h3>
                <p className="text-red-100 text-xs sm:text-sm font-medium leading-relaxed">
                  Initiate an open cargo declaration or speak directly with a clearing officer to secure optimized tariff routing.
                </p>
                <div className="pt-2">
                  <a 
                    href="/contact" 
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-white hover:bg-gray-100 text-brand-dark font-black text-xs uppercase tracking-wider px-6 py-4 rounded-xl shadow-md transition-all duration-200 active:scale-95"
                  >
                    Request Quotation
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

  {/* SECTION 4: OPERATIONAL FOOTPRINT & TRUST COMPLIANCE (MOBILE OPTIMIZED) */}
      <section className="w-full py-16 lg:py-32 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Regional Operations Footprint Card (Only sticky on Desktop!) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <p className="text-xs font-black uppercase tracking-widest text-brand-red">Network Reach</p>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-brand-dark">Operational Presence.</h2>
              <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed">
                Strategic coordination across Nigeria's primary trade gateways ensures zero-friction transit from maritime ports straight to the Northern commercial hubs.
              </p>
            </div>

            {/* Hub Status List Layout — Compact grid on mobile, stacks on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {[
                { location: "Kano Command (HQ)", status: "Active", details: "JHD Plaza, Civic Center Rd" },
                { location: "Lagos Port Operations", status: "Active", details: "Apapa & Tin Can Island Desk" },
                { location: "Cross-Border Transit", status: "Monitored", details: "Interstate Haulage Fleet" }
              ].map((hub, idx) => (
                <div key={idx} className="p-4 bg-brand-gray border border-gray-100 rounded-xl space-y-1.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs sm:text-sm font-black text-brand-dark tracking-tight">{hub.location}</p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0">
                      ● {hub.status}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-gray-400 leading-tight">{hub.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Premium Core Compliance FAQ */}
          <div className="lg:col-span-7 space-y-6 pt-6 lg:pt-0 border-t border-gray-100 lg:border-t-0">
            <div className="pb-4 border-b border-gray-100">
              <h3 className="text-lg sm:text-xl font-black text-brand-dark uppercase tracking-tight">Compliance & Operations FAQ</h3>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Direct answers for corporate importers</p>
            </div>

            <div className="space-y-6 mt-6">
              {[
                {
                  q: "How does Goga Synergy handle complex tariff classifications?",
                  a: "Our compliance desk reviews shipping documentation prior to port arrival. We map items directly to official harmonized system codes to prevent misdeclarations and ensure exact custom duty optimization."
                },
                {
                  q: "What is the typical turnaround time for customs clearance?",
                  a: "Standard customs clearance depends on port congestion and assessment channels. However, because we execute document validation prior to vessel berthing, our average processing cycle ranges from 3 to 7 working days."
                },
                {
                  q: "Do you coordinate long-haul transportation directly to Kano?",
                  a: "Yes. Once customs release is secured at maritime entry points, our transit desk coordinates secure bonded haulage systems to transport cargo seamlessly directly to our primary northern terminal commands."
                }
              ].map((faq, idx) => (
                <div key={idx} className="border-b border-gray-100 pb-6 last:border-0">
                  <h4 className="text-sm sm:text-base font-extrabold text-brand-dark flex items-start gap-2.5">
                    <span className="text-brand-red font-black shrink-0">Q.</span>
                    {faq.q}
                  </h4>
                  <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed pl-6 mt-2.5">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


    </main>
  );
}

