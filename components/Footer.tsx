import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-900 mt-20">
      <div className="container-x py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-accent-500 text-white font-bold">
              C
            </span>
            <span className="font-semibold text-white">
              ChinaMotor<span className="text-accent-500">Export</span>
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Source quality used cars directly from licensed Chinese dealers.
            Inspection, paperwork and FOB shipping handled.
          </p>
        </div>

        <div>
          <h4 className="text-white font-medium mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/cars">Cars</Link></li>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/process">Export Process</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-3">Markets</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>Africa</li>
            <li>Middle East</li>
            <li>South America</li>
            <li>South-East Asia</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>WhatsApp: +86 138 0000 0000</li>
            <li>Email: sales@chinamotorexport.com</li>
            <li>Guangzhou · Tianjin · Shanghai</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-700">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ChinaMotorExport. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            China Customs Export Licensed · CCIC Inspection Partner
          </p>
        </div>
      </div>
    </footer>
  );
}
