import Link from "next/link";

const metricScroll = () => {
  return (
    <div className="absolute bottom-8 left-0 right-0 z-10 px-6 max-w-6xl mx-auto hidden md:flex justify-between items-center border-t border-white/10 pt-6 text-xs tracking-widest text-neutral-500 uppercase">
      <div>⚡ 100% Custom Code</div>
      <div>⏱️ Sub-1s Page Load Speeds</div>
      <div>🔌 Seamless Booking APIs</div>
    </div>
  );
};

const HeroPage = () => {
  return (
    <>
      <section className="relative flex items-center justify-center overflow-hidden">
        <main className="relative z-10 w-screen h-screen flex flex-col justify-center mx-auto max-w-7xl mt-6">
          <p className="mb-4 font-sans font-semibold text-sm tracking-widest uppercase text-neutral-500">
            DIGITAL ENGINEERING FOR PREMIUM HOSPITALITY
          </p>
          <div className="text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.1] font-sans font-medium">
            <h2>Branding, print & websites for</h2>
            <h2>hospitality brands; designed </h2>
            <h2>with a strategic, close and</h2>
            <h2> questioning approach.</h2>
          </div>
          <div className="flex gap-12 mt-12">
            <div className="flex flex-col group">
              <Link href="/" className="font-medium text-lg">
                Elevate Your Experience
              </Link>
              <span className="w-8 group-hover:w-20 transition-all duration-300 border border-neutral-600"></span>
            </div>
          </div>
        </main>
      </section>
      {/* <div className="absolute bottom-0 left-0 right-0 z-10 w-full border-b border-gray-300 bg-white text-black">
        <div className="px-6 max-w-6xl mx-auto hidden md:flex justify-between items-center  py-6 text-xs tracking-widest uppercase">
          <div>⚡ 100% Custom Code</div>
          <div>⏱️ Sub-1s Page Load Speeds</div>
          <div>🔌 Seamless Booking APIs</div>
        </div>
      </div> */}
    </>
  );
};

export default HeroPage;
