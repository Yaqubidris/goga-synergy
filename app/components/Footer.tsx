import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-brand-dark text-gray-400 pt-16 pb-8 border-t border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 xl:gap-16">
        
        {/* Column 1: Corporate Identity & Address Profile (Spans 5 Columns) */}
        <div className="md:col-span-5 space-y-6">
          <Link href="/" className="inline-block transition-opacity duration-200 hover:opacity-90">
            {/* Using the white variant of our SVG Logo for the dark background */}
            <Logo variant="light" />
          </Link>
          <p className="text-xs sm:text-sm text-gray-400 font-medium leading-relaxed max-w-sm">
            GOGA SYNERGY LTD is a licensed clearing and forwarding agency offering premium customs brokerage, cargo transit management, and supply chain logistics solutions across major regional trade corridors.
          </p>
          <div className="space-y-2 text-xs font-semibold text-gray-500">
            <p className="flex items-start gap-2">
              <span className="text-brand-red font-bold">HQ:</span>
              <span className="text-gray-400">No 04, JHD PLAZA, Civic Center Road, Kofar Mata, Kano, Nigeria</span>
            </p>
            <p className="flex items-center gap-2">
              <span className="text-brand-red font-bold">TEL:</span>
              <a href="tel:+2348039102240" className="text-gray-400 hover:text-white transition-colors">0803 910 2240</a>
            </p>
          </div>
        </div>

       {/* Column 2: Core Solutions (Spans 3 Columns) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Core Solutions</h4>
          <ul className="space-y-2.5 text-xs font-bold">
            <li>
              <Link href="/services" className="hover:text-brand-red transition-colors duration-200">Customs Clearance</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-brand-red transition-colors duration-200">Tariff Classification</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-brand-red transition-colors duration-200">Import & Export Support</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-brand-red transition-colors duration-200">Nationwide Haulage</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Corporate Links (Spans 2 Columns) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Company Directory</h4>
          <ul className="space-y-2.5 text-xs font-bold">
            <li>
              <Link href="/" className="hover:text-brand-red transition-colors duration-200">Home Overview</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-brand-red transition-colors duration-200">Our Services</Link>
            </li>
            <li>
              <Link href="/track" className="hover:text-brand-red transition-colors duration-200">Tracking Portal</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-red transition-colors duration-200">Corporate Profile</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-red transition-colors duration-200">Contact Desk</Link>
            </li>
          </ul>
        </div>
        {/* Column 4: Operational Status Signifier (Spans 2 Columns) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">System Status</h4>
          <div className="inline-flex items-center space-x-2 bg-emerald-950/50 border border-emerald-800/40 px-3 py-1.5 rounded-lg text-emerald-400 text-[10px] font-black uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Gateways Online</span>
          </div>
        </div>

      </div>

      {/* Bottom Legal Copyright Sub-Footer Line */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-wider text-gray-500">
        <p>© {currentYear} Goga Synergy Ltd. All Rights Reserved.</p>
        <p className="tracking-normal font-medium text-gray-600">
          Regulatory Compliant Clearing & Forwarding Agency
        </p>
      </div>
    </footer>
  );
}