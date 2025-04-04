"use client";

import React from "react";

const Loader = () => {
  const bars = Array.from({ length: 12 }, (_, index) => ({
    angle: index * 30,
    delay: -(1.1 - index * 0.1),
  }));

  return (
    <div className="relative w-[54px] h-[54px] rounded-[10px]">
      {bars.map((bar, index) => (
        <div
          key={index}
          className="absolute w-[8%] h-[24%] bg-gray-500 left-1/2 top-[30%] opacity-0 rounded-[50px] shadow-[0_0_3px_rgba(0,0,0,0.2)] animate-fade458"
          style={{
            transform: `rotate(${bar.angle}deg) translate(0, -130%)`,
            animationDelay: `${bar.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Loader;
