'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      
      {/* SECTION 1: CINEMATIC EDITORIAL HERO */}
      <section className="w-full pt-20 pb-16 lg:pt-32 lg:pb-24 bg-gradient-to-b from-brand-gray to-white relative overflow-hidden">
        {/* Subtle background industrial grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Frame: Typography Headline */}
            <div className="lg:col-span-7 space-y-6 relative z-10">
              <div className="inline-flex items-center space-x-2 text-brand-red font-black text-xs uppercase tracking-[0.3em]">
                <span className="w-8 h-[2px] bg-brand-red inline-block" />
                <span>Operational Portfolio</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-brand-dark leading-none">
                Elite Trade Brokerage <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-red-500 to-brand-dark">
                  Without Boundaries.
                </span>
              </h1>
              <p className="text-gray-500 font-medium text-sm sm:text-base leading-relaxed max-w-xl">
                Goga Synergy engineers high-performance customs clearance, multi-modal haulage, and meticulous tariff compliance frameworks built to navigate modern international supply chain pressures.
              </p>
            </div>

            {/* Right Frame: Micro Corporate Signifier Box */}
            <div className="lg:col-span-5 border-l-2 border-brand-red/20 pl-6 lg:pl-10 py-2 hidden lg:block">
              <div className="space-y-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <div>
                  <p className="text-brand-dark font-black">Lagos Operations</p>
                  <p className="mt-1 font-medium text-gray-500">Apapa & Tin Can Island Hubs</p>
                </div>
                <div>
                  <p className="text-brand-dark font-black">Northern Terminal</p>
                  <p className="mt-1 font-medium text-gray-500">Kano Inland Inland Depot Gateway</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

{/* SECTION 2: CINEMATIC MULTI-MODAL CAPABILITIES MATRIX */}
      <section className="w-full py-20 lg:py-32 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 space-y-24 lg:space-y-36">

          {/* Pillar 1: Port Operations & Marine Extraction */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Left Content Column (5 Columns wide on desktop) */}
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <span className="text-[10px] tracking-[0.25em] font-black text-brand-red uppercase bg-red-50 px-2.5 py-1 rounded">
                Phase 01 // Maritime Entry
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-brand-dark leading-tight">
                Port Extraction & Terminal Coordination.
              </h2>
              <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed">
                Our dedicated port teams operate directly inside Apapa and Tin Can Island complexes. We manage the critical window between vessel offloading and terminal staging, ensuring container verification runs with absolute precision to completely eliminate terminal demurrage penalties.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <div>
                  <p className="text-brand-dark font-black">Average Extraction</p>
                  <p className="mt-0.5 font-medium text-gray-500">48 Hours Post-Berth</p>
                </div>
                <div>
                  <p className="text-brand-dark font-black">Gateways Managed</p>
                  <p className="mt-0.5 font-medium text-gray-500">Apapa / Tin Can / Onne</p>
                </div>
              </div>
            </div>
            
            {/* Right Image Frame (7 Columns wide on desktop) */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative h-[260px] sm:h-[380px] rounded-2xl overflow-hidden shadow-2xl group border border-gray-100">
              <Image 
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
                alt="Goga Synergy Port Operations - Container Terminal Shipping Lines"
                fill
                className="object-cover transform transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Pillar 2: Tariff Classification & Customs Brokerage (Asymmetric Inverted Layout) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Left Image Frame */}
            <div className="lg:col-span-7 relative h-[260px] sm:h-[380px] rounded-2xl overflow-hidden shadow-2xl group border border-gray-100">
              <Image 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80"
                alt="Customs Brokerage, Regulatory Document Clearance and Tariff Auditing"
                fill
                className="object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] tracking-[0.25em] font-black text-brand-red uppercase bg-red-50 px-2.5 py-1 rounded">
                Phase 02 // Fiscal Compliance
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-brand-dark leading-tight">
                Advanced Customs Clearance & HS Coding.
              </h2>
              <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed">
                Regulatory compliance is our absolute forté. We provide pre-arrival documentation analysis, mapping your commercial invoices accurately to official Harmonized System (HS) codes. This protects your enterprise from custom duty inflation, severe cargo seizure risks, and administrative friction.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <div>
                  <p className="text-brand-dark font-black">Documentation</p>
                  <p className="mt-0.5 font-medium text-gray-500">Pre-Assessment Audit</p>
                </div>
                <div>
                  <p className="text-brand-dark font-black">Liaison Framework</p>
                  <p className="mt-0.5 font-medium text-gray-500">Direct Command Access</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 3: Long-Haul Freight & Interstate Delivery Corridor */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <span className="text-[10px] tracking-[0.25em] font-black text-brand-red uppercase bg-red-50 px-2.5 py-1 rounded">
                Phase 03 // Secure Transit
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-brand-dark leading-tight">
                Interstate Haulage & Northern Depot Arrival.
              </h2>
              <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed">
                Once port customs release is fully finalized, we deploy secured haulage networks to transport containers across primary interstate corridors. From Southern port exits straight to our Northern operational commands in Kano, we manage secure transit security protocols end-to-end.
              </p>
              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <div>
                  <p className="text-brand-dark font-black">Primary Corridors</p>
                  <p className="mt-0.5 font-medium text-gray-500">Lagos – Ibadan – Kaduna – Kano</p>
                </div>
                <div>
                  <p className="text-brand-dark font-black">Transit Tracking</p>
                  <p className="mt-0.5 font-medium text-gray-500">Active Node Monitoring</p>
                </div>
              </div>
            </div>
            
            {/* Right Image Frame */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative h-[260px] sm:h-[380px] rounded-2xl overflow-hidden shadow-2xl group border border-gray-100">
              <Image 
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80"
                alt="Goga Synergy Long Haul Supply Chain Trucks - Logistics Freight Logistics"
                fill
                className="object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </section>
{/* SECTION 3: THE HIGH-END CONSULTATION INTAKE BOARD */}
      <section className="w-full py-20 lg:py-32 bg-brand-gray border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Side: Informational Prompt Callout */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="space-y-3">
                <span className="text-[10px] tracking-[0.25em] font-black text-brand-red uppercase bg-red-50 px-2.5 py-1 rounded inline-block">
                  Corporate Advisory
                </span>
                <h2 className="text-3xl font-black tracking-tight text-brand-dark">
                  Initiate a Clearance Assessment.
                </h2>
                <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed">
                  Submit your upcoming manifest details, bill of lading specifications, or packing list overview. Our compliance desk will analyze your cargo profile to deliver an optimized duty assessment layout.
                </p>
              </div>

              {/* Minimal Trust Factors */}
              <div className="space-y-3 pt-6 border-t border-gray-200">
                <div className="flex items-start gap-3">
                  <span className="text-brand-red text-sm font-black mt-0.5">✓</span>
                  <p className="text-xs font-bold text-brand-dark">Exact Custom Duty Optimization & Tariff Alignment</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-brand-red text-sm font-black mt-0.5">✓</span>
                  <p className="text-xs font-bold text-brand-dark">Direct Customs Command Liaison Protocols</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-brand-red text-sm font-black mt-0.5">✓</span>
                  <p className="text-xs font-bold text-brand-dark">Secured Long-Haul Haulage to Northern Depots</p>
                </div>
              </div>
            </div>

            {/* Right Side: High-Fidelity Intake Form Component */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-xl space-y-6">
              <div>
                <h3 className="text-lg font-black text-brand-dark uppercase tracking-tight">Clearance Request Matrix</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Please provide accurate commercial logistics variables</p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Corporate Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g., Alfikrah Publications Ltd" 
                      className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-brand-dark"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Contact Email Address</label>
                    <input 
                      type="email" 
                      placeholder="corporate@company.com" 
                      className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-brand-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Primary Port of Entry</label>
                    <select className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-gray-500">
                      <option>Apapa Port Complex, Lagos</option>
                      <option>Tin Can Island Port, Lagos</option>
                      <option>Onne Port, Port Harcourt</option>
                      <option>Kano Inland Dry Port (Customs Command)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Estimated Cargo Volume</label>
                    <select className="w-full bg-brand-gray border border-gray-200 px-4 py-3 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-gray-500">
                      <option>LCL (Less than Container Load)</option>
                      <option>1x 20ft FCL Container</option>
                      <option>1x 40ft FCL Container</option>
                      <option>Multi-Container Fleet Project</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-wider text-brand-dark block">Cargo Description & Special Handling Requirements</label>
                  <textarea 
                    rows={4} 
                    placeholder="Provide a breakdown of the items, weight metrics, known HS tariff classification history, or specific haulage requests..."
                    className="w-full bg-brand-gray border border-gray-200 p-4 rounded-lg text-xs font-semibold focus:outline-none focus:border-brand-red transition-colors text-brand-dark placeholder:text-gray-400"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-brand-dark hover:bg-brand-dark/90 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-md transition-all duration-200 active:scale-98"
                >
                  Submit Manifest to Compliance Desk
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}