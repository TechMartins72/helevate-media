"use client";

import Image from "next/image";
import { useState } from "react";

const PortfolioCard = ({
  imageOne,
  imageTwo,
  col,
}: {
  imageOne: string;
  imageTwo: string;
  col: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative h-124 flex flex-col group overflow-hidden rounded-lg bg-neutral-100 ${col} hover:scale-105 transition-transform duration-500 cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={imageOne}
        alt="Portfolio Item"
        fill
        className={`object-cover transition-opacity duration-700 ease-in-out ${
          isHovered ? "opacity-0" : "opacity-100"
        }`}
      />
      <Image
        src={imageTwo}
        alt="Portfolio Item hover"
        fill
        className={`object-cover transition-opacity duration-700 ease-in-out ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default PortfolioCard;
