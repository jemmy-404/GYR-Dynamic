"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";

interface MarqueeProps {
  locale: Locale;
}

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export default function Marquee({ locale }: MarqueeProps) {
  const items = dictionary[locale].marquee;
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const skewX = useTransform(smoothVelocity, [-1500, 1500], [-6, 6]);
  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -3.5 * (delta / 1000);

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get());
    baseX.set(baseX.get() + moveBy);
  });

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  return (
    <div
      dir="ltr"
      className="w-full overflow-hidden border-y border-white/10 bg-black/50 py-5 my-4 backdrop-blur-md relative"
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max whitespace-nowrap will-change-transform"
      >
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center mx-6 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-muted hover:text-gold transition-colors"
          >
            <span>{item}</span>
            <span className="text-gold mx-6 font-normal">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
