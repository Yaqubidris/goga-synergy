'use client';

import React from 'react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      
      {/* SECTION 1: MONOLITHIC VISION HERO */}
      <section className="w-full pt-20 pb-20 lg:pt-32 lg:pb-32 bg-brand-dark text-white relative overflow-hidden">
        {/* Deep industrial grid overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:5rem_5rem]" />
        
        {/* Decorative dark red radial glow for subtle cinematic depth */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-red/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 text-brand-red font-black text-xs uppercase tracking-[0.3em]">
              <span className="w-8 h-[2px] bg-brand-red inline-block" />
              <span>Corporate Mandate</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-none">
              Architecting Resilient <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-red-400 to-white">
                Logistics Corridors.
              </span>
            </h1>
            
            <p className="text-gray-400 font-medium text-sm sm:text-base leading-relaxed max-w-2xl pt-2">
              Goga Synergy was founded to eliminate the operational frictions that bottleneck cross-border trade. We deploy structural customs brokerage, precision tariff analytics, and dedicated haulage frameworks to secure assets from port borders to inland distribution points.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: STRATEGIC PILLARS & CORE PERFORMANCE METRICS */}
      <section className="w-full py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Side: Deep Corporate Core Values (7 Columns wide) */}
            <div className="lg:col-span-7 space-y-12">
              <div className="space-y-3">
                <span className="text-[10px] tracking-[0.25em] font-black text-brand-red uppercase bg-red-50 px-2.5 py-1 rounded inline-block">
                  Institutional Foundation
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-brand-dark leading-tight">
                  Engineered for Absolute Operational Integrity.
                </h2>
                <p className="text-gray-500 font-medium text-xs sm:text-sm leading-relaxed max-w-xl">
                  Goga Synergy does not rely on guesswork. We approach international trade logistics through rigid compliance, proactive terminal coordination, and verified logistics security frameworks.
                </p>
              </div>

              {/* Core Values Asymmetric Stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                <div className="space-y-2.5 border-l-2 border-brand-red pl-4">
                  <h3 className="text-sm font-black text-brand-dark uppercase tracking-wider">Absolute Regulatory Guardrails</h3>
                  <p className="text-gray-500 font-medium text-xs leading-relaxed">
                    We map shipping parameters directly against official customs commands, completely eliminating structural valuation disputes or administrative clearance delays.
                  </p>
                </div>

                <div className="space-y-2.5 border-l-2 border-brand-dark pl-4">
                  <h3 className="text-sm font-black text-brand-dark uppercase tracking-wider">Corridor Security Integration</h3>
                  <p className="text-gray-500 font-medium text-xs leading-relaxed">
                    Our freight connections are actively monitored across major internal supply lines, keeping clients fully connected to asset milestones up to final warehouse staging.
                  </p>
                </div>

                <div className="space-y-2.5 border-l-2 border-brand-dark pl-4">
                  <h3 className="text-sm font-black text-brand-dark uppercase tracking-wider">Demurrage Prevention Focus</h3>
                  <p className="text-gray-500 font-medium text-xs leading-relaxed">
                    By initiating documentation auditing pre-arrival, terminal staging pipelines are coordinated seamlessly to transition cargo within optimal free-storage cycles.
                  </p>
                </div>

                <div className="space-y-2.5 border-l-2 border-brand-red pl-4">
                  <h3 className="text-sm font-black text-brand-dark uppercase tracking-wider">Regional Trade Infrastructure</h3>
                  <p className="text-gray-500 font-medium text-xs leading-relaxed">
                    Positioned seamlessly within premier distribution gateways, we bridge maritime incoming routes straight into highly productive domestic commerce networks.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: High-Impact Performance Analytics Matrix (5 Columns wide) */}
            <div className="lg:col-span-5 bg-brand-gray p-8 sm:p-10 rounded-2xl border border-gray-100 shadow-sm space-y-8 lg:sticky lg:top-28">
              <div>
                <h3 className="text-xs font-black text-brand-dark uppercase tracking-[0.15em]">Logistics Footprint</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">Verified Operational Metrics</p>
              </div>

              {/* Statistical Value Blocks */}
              <div className="space-y-6 divide-y divide-gray-200/60">
                <div className="pt-0">
                  <p className="text-4xl font-black text-brand-dark tracking-tight">99.4%</p>
                  <p className="text-xs font-bold text-brand-dark uppercase tracking-wider mt-1">Customs Compliance Rating</p>
                  <p className="text-[11px] font-medium text-gray-400 mt-0.5">Seamless HS code matching with absolute zero cargo seizures.</p>
                </div>

                <div className="pt-6">
                  <p className="text-4xl font-black text-brand-red tracking-tight">48hr</p>
                  <p className="text-xs font-bold text-brand-dark uppercase tracking-wider mt-1">Average Port Clearance Window</p>
                  <p className="text-[11px] font-medium text-gray-400 mt-0.5">Rapid asset extraction from Apapa and Tin Can Island hubs post-berth.</p>
                </div>

                <div className="pt-6">
                  <p className="text-4xl font-black text-brand-dark tracking-tight">100%</p>
                  <p className="text-xs font-bold text-brand-dark uppercase tracking-wider mt-1">Transit Asset Verification</p>
                  <p className="text-[11px] font-medium text-gray-400 mt-0.5">Constant logistical structural security from southern ports to inland dry depots.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

{/* SECTION 3: THE INTERSTATE TRADE CORRIDOR INFRASTRUCTURE */}
      <section className="w-full py-20 lg:py-32 bg-brand-dark text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header */}
          <div className="max-w-3xl space-y-4 mb-16 lg:mb-24">
            <span className="text-[10px] tracking-[0.25em] font-black text-brand-red uppercase bg-brand-red/10 px-2.5 py-1 rounded inline-block">
              Operational Footprint
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Bridging Southern Maritime Gateways to Northern Commercial Hubs.
            </h2>
            <p className="text-gray-400 font-medium text-xs sm:text-sm leading-relaxed">
              Goga Synergy manages a dedicated transit route across Nigeria's primary commercial corridors, ensuring secure logistics control from port extraction to final dry terminal delivery.
            </p>
          </div>

          {/* Infrastructure Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Node 1: Southern Port Authority Command */}
            <div className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 rounded-2xl space-y-4 hover:border-brand-red/30 transition-all duration-300">
              <div className="w-10 h-10 bg-brand-red/10 text-brand-red rounded-xl flex items-center justify-center font-black text-sm">
                01
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-black uppercase tracking-wider">Lagos Extraction Command</h3>
                <p className="text-xs font-bold text-brand-red">Apapa & Tin Can Island Complexes</p>
              </div>
              <p className="text-gray-400 font-medium text-xs leading-relaxed">
                Our frontline operations manage entry points, container handling, and immediate custom clearance tasks directly at the coastal ports.
              </p>
            </div>

            {/* Node 2: Transit & Freight Security Corridors */}
            <div className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 rounded-2xl space-y-4 hover:border-white/20 transition-all duration-300">
              <div className="w-10 h-10 bg-white/10 text-white rounded-xl flex items-center justify-center font-black text-sm">
                02
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-black uppercase tracking-wider">Interstate Transit Lines</h3>
                <p className="text-xs font-bold text-gray-400">The South-North Supply Corridor</p>
              </div>
              <p className="text-gray-400 font-medium text-xs leading-relaxed">
                Secured logistics links connect cargo routes across key regional checkpoints, ensuring continuous freight tracking up to northern destinations.
              </p>
            </div>

            {/* Node 3: Northern Terminal Distribution Command */}
            <div className="bg-white/[0.02] border border-white/5 p-6 sm:p-8 rounded-2xl space-y-4 hover:border-brand-red/30 transition-all duration-300">
              <div className="w-10 h-10 bg-brand-red/10 text-brand-red rounded-xl flex items-center justify-center font-black text-sm">
                03
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-black uppercase tracking-wider">Northern Depot Terminal</h3>
                <p className="text-xs font-bold text-brand-red">Kano Hub & Inland Commands</p>
              </div>
              <p className="text-gray-400 font-medium text-xs leading-relaxed">
                Our main northern terminal coordinates final customs processing, bulk freight de-consolidation, and local client delivery.
              </p>
            </div>

          </div>

        </div>
      </section>

{/* SECTION 4: THE EXECUTIVE LEADERSHIP TEAM BOARD */}
      <section className="w-full py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Header Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 lg:mb-24">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center space-x-2 text-brand-red font-black text-xs uppercase tracking-[0.3em]">
                <span className="w-8 h-[2px] bg-brand-red inline-block" />
                <span>Leadership Matrix</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-brand-dark leading-tight">
                The Experts Driving Goga Synergy Command.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right hidden lg:block">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest border-r-2 border-brand-red pr-4 inline-block">
                Corporate Governance <br />& Trade Execution
              </p>
            </div>
          </div>

          {/* Cinematic Executive Grid with Motion Hover Animation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Executive 1: Managing Director */}
            <div className="group relative bg-brand-gray rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2">
              {/* Animated Cinematic Image Wrapper Frame */}
              <div className="relative h-[340px] w-full overflow-hidden bg-brand-dark">
                <Image 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
                  alt="Managing Director & Principal Consultant"
                  fill
                  className="object-cover object-top grayscale contrast-115 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                {/* Asymmetric Tint Gradient Layer */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Dynamic Sliding Motion Red Bar */}
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-brand-red transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </div>

              {/* Text Meta Container */}
              <div className="p-6 bg-white relative z-10 transition-colors duration-300 group-hover:bg-brand-gray">
                <span className="text-[9px] tracking-[0.2em] font-black text-brand-red uppercase block mb-1">
                  Executive Command
                </span>
                <h3 className="text-base font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-red">
                  Managing Director / CEO
                </h3>
                <p className="text-[11px] font-medium text-gray-400 mt-0.5">
                  Directs cross-border customs strategy and high-volume corporate accounts.
                </p>
              </div>
            </div>

            {/* Executive 2: Head of Port Clearance Operations */}
            <div className="group relative bg-brand-gray rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2">
              <div className="relative h-[340px] w-full overflow-hidden bg-brand-dark">
                <Image 
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
                  alt="Director of Maritime Operations & Terminal Clearance"
                  fill
                  className="object-cover object-top grayscale contrast-115 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-brand-red transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </div>

              <div className="p-6 bg-white relative z-10 transition-colors duration-300 group-hover:bg-brand-gray">
                <span className="text-[9px] tracking-[0.2em] font-black text-brand-red uppercase block mb-1">
                  Lagos Maritime Command
                </span>
                <h3 className="text-base font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-red">
                  Head of Port Operations
                </h3>
                <p className="text-[11px] font-medium text-gray-400 mt-0.5">
                  Supervises live extraction fields inside Apapa and Tin Can Island complexes.
                </p>
              </div>
            </div>

            {/* Executive 3: Head of Tariff Compliance & Logistics Security */}
            <div className="group relative bg-brand-gray rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2">
              <div className="relative h-[340px] w-full overflow-hidden bg-brand-dark">
                <Image 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
                  alt="Chief Compliance Officer & Tariff Consultant"
                  fill
                  className="object-cover object-top grayscale contrast-115 transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 w-full h-1.5 bg-brand-red transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
              </div>

              <div className="p-6 bg-white relative z-10 transition-colors duration-300 group-hover:bg-brand-gray">
                <span className="text-[9px] tracking-[0.2em] font-black text-brand-red uppercase block mb-1">
                  Fiscal Policy Division
                </span>
                <h3 className="text-base font-black text-brand-dark tracking-tight transition-colors duration-300 group-hover:text-brand-red">
                  Chief Compliance Officer
                </h3>
                <p className="text-[11px] font-medium text-gray-400 mt-0.5">
                  Manages advanced HS classification, audit defense, and tariff optimization.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>
      
          </main>
  );
}