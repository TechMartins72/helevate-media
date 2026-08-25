import Link from "next/link";

const Footer = () => {
  return (
    <section className="bg-neutral-900 text-neutral-200 pt-32 pb-18">
      <footer className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-between gap-12">
        <div className="w-full flex justify-between gap-16">
          <div className="flex-1">
            <h2 className="text-8xl font-medium">Helevate</h2>
            <p className="text-sm mt-2 text-neutral-400 max-w-sm">
              Branding, print & websites for hospitality brands; designed with a
              strategic, close and questioning approach.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-lg **:hover:text-white transition-all duration-500">
            <div className="flex flex-col group">
              <Link href="/home">Home</Link>
              <span className="w-8 group-hover:w-20 transition-all duration-300 border border-neutral-200"></span>
            </div>

            <div className="flex flex-col group">
              <Link href="/portfolio">Portfolio</Link>
              <span className="w-8 group-hover:w-20 transition-all duration-300 border border-neutral-200"></span>
            </div>

            <div className="flex flex-col group">
              <Link href="/testimonials">Testimonials</Link>
              <span className="w-8 group-hover:w-20 transition-all duration-300 border border-neutral-200"></span>
            </div>

            <div className="flex flex-col group">
              <Link href="/contact">Contact</Link>
              <span className="w-8 group-hover:w-20 transition-all duration-300 border border-neutral-200"></span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="flex gap-4 text-xl **:hover:text-white transition-all duration-500">
              <Link
                href="https://www.instagram.com/helevatemedia/"
                target="_blank"
              >
                <i className="bi bi-instagram"></i>
              </Link>
              <Link
                href="https://www.linkedin.com/company/helevate/"
                target="_blank"
              >
                <i className="bi bi-linkedin"></i>
              </Link>
              <Link
                href="https://www.behance.net/helevatemedia"
                target="_blank"
              >
                <i className="bi bi-behance"></i>
              </Link>
            </div>

            <Link href="/" className="font-medium text-lg">
              Back to Top
            </Link>

            <div className="text-sm mt-auto text-neutral-400">
              <p>
                &copy; {new Date().getFullYear()} Helevate. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Footer;
