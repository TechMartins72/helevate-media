"use client";

import Image from "next/image";
import { useState } from "react";
import PortfolioCard from "./PortfolioCard";

const Portfolio = () => {
  return (
    <section className="mb-24">
      <main className="relative z-10 w-screen flex flex-col justify-center mx-auto max-w-7xl mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <PortfolioCard
            imageOne="/brookies-four.png"
            imageTwo="/brookies-three.jpg"
            col="col-span-3"
          />
          <div className="relative h-124 flex flex-col justify-center items-center gap-12">
            <h2 className="text-4xl font-semibold">
              Turning bold vision into brand impact.
            </h2>
            <p className="text-sm text-neutral-500">
              Brand transformations fall short because they stop at the
              surface—logos, taglines, campaigns. We go deeper, aligning your
              business around an Idea Worth Rallying Around®. The result? A
              brand your people will champion and your audience will love.
            </p>
          </div>
          <PortfolioCard
            imageOne="/brazucafe.png"
            imageTwo="/brazucafe-two.png"
            col="col-span-2"
          />
          <PortfolioCard
            imageOne="/uptaco-three.jpg"
            imageTwo="/uptaco-two.jpg"
            col="col-span-2"
          />
          <div className="relative h-124 flex flex-col justify-center gap-8">
            <h2 className="text-4xl font-semibold">
              Turning bold vision into brand impact.
            </h2>
            <p className="text-sm text-neutral-500">
              Brand transformations fall short because they stop at the
              surface—logos, taglines, campaigns. We go deeper, aligning your
              business around an Idea Worth Rallying Around®. The result? A
              brand your people will champion and your audience will love.
            </p>
          </div>
          <PortfolioCard
            imageOne="/ylife.jpg"
            imageTwo="/ylife-three.png"
            col="col-span-3"
          />
        </div>
      </main>
    </section>
  );
};

export default Portfolio;
