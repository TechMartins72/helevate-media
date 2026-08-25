import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <section className="fixed top-0 left-0 right-0 z-50 w-screen backdrop-blur-sm bg-white/60">
      <header className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div></div>
        <div className="flex flex-col group">
          <Link href="/" className="font-medium text-lg">
            Work With Us
          </Link>
          <span className="w-8 group-hover:w-20 transition-all duration-300 border border-neutral-600"></span>
        </div>
      </header>
    </section>
  );
};

export default Header;
