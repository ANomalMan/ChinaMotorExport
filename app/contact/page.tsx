import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact · ChinaMotorExport" };

export default function ContactPage() {
  return (
    <div className="container-x py-14">
      <header className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-500 font-semibold">
          Contact
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Talk to our export desk.
        </h1>
        <p className="mt-5 text-lg text-slate-300 leading-relaxed">
          Tell us what you&apos;re looking for, your destination port, and your
          target budget. We typically reply within a few hours during Beijing
          working hours.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <a
            href="https://wa.me/8613800000000"
            target="_blank"
            rel="noreferrer"
            className="block rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-5 hover:bg-emerald-500/15 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-emerald-500/90 text-white inline-flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1s-.7.9-.9 1.1c-.2.2-.3.2-.6.1-1.5-.7-2.4-1.3-3.4-3.1-.3-.5.3-.5.8-1.5.1-.2.1-.4 0-.5-.1-.1-.7-1.7-.9-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.2 3.4 5.4 4.7 2 .8 2.8.9 3.8.7.6-.1 1.7-.7 2-1.4.3-.7.3-1.3.2-1.4l-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-emerald-300 uppercase tracking-wider">
                  Fastest channel
                </p>
                <p className="text-white font-semibold">WhatsApp</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-300">+86 138 0000 0000</p>
          </a>

          <a
            href="mailto:sales@chinamotorexport.com"
            className="block rounded-lg border border-ink-700 bg-ink-800 p-5 hover:border-ink-600 transition"
          >
            <p className="text-xs text-slate-400 uppercase tracking-wider">
              Email
            </p>
            <p className="text-white font-semibold mt-1">
              sales@chinamotorexport.com
            </p>
            <p className="mt-2 text-sm text-slate-400">Replies within 24 hours.</p>
          </a>

          <div className="rounded-lg border border-ink-700 bg-ink-800 p-5">
            <p className="text-xs text-slate-400 uppercase tracking-wider">
              Working hours (Beijing)
            </p>
            <p className="text-white font-medium mt-1">
              Mon – Sat · 09:00 – 19:00
            </p>
            <p className="text-sm text-slate-400 mt-3">
              Offices in Guangzhou · Tianjin · Shanghai
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
