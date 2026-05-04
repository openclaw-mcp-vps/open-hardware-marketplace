export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Open Hardware
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          The Marketplace for{" "}
          <span className="text-[#58a6ff]">Open-Source Hardware</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect your hardware designs with manufacturers and buyers worldwide. Upload schematics, find fabrication partners, and sell your open-source creations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Get Started — $19/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            ["500+", "Designs"],
            ["120+", "Manufacturers"],
            ["2k+", "Makers"]
          ].map(([num, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{num}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-4 py-1 rounded-full">
            MOST POPULAR
          </span>
          <h3 className="text-xl font-bold text-white mb-1">Pro Maker</h3>
          <div className="text-5xl font-extrabold text-[#58a6ff] my-4">
            $19<span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited design uploads (S3-hosted)",
              "Manufacturer matching & RFQ tools",
              "Storefront to sell your designs",
              "Priority support & community access"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
          <p className="text-xs text-[#8b949e] mt-3">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "What file formats are supported for hardware designs?",
              a: "We support KiCad, Eagle, Gerber, STEP, STL, and most common EDA/CAD formats. Files are securely stored on AWS S3."
            },
            {
              q: "How does manufacturer matching work?",
              a: "Upload your design specs and our platform surfaces verified manufacturers that match your requirements — PCB fab, CNC, injection molding, and more."
            },
            {
              q: "Can I sell my open-source designs and still keep them open?",
              a: "Absolutely. You retain full ownership and choose your license. Many creators sell convenience kits or support tiers while keeping source files public."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} Open Hardware Marketplace. All rights reserved.
      </footer>
    </main>
  )
}
