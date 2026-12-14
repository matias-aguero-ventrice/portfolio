"use client";

import { useRef } from "react";
import { m as motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const blur = useTransform(progress, range, [6, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);
  return (
    <motion.span style={{ filter }} className="inline-block will-change-[filter]">
      {word}
    </motion.span>
  );
}

/* Parrafo cuyas palabras se aclaran (desenfoque que se enfoca; sin bajar la opacidad para mantener el contraste) mientras se hace scroll. */
export function WordReveal({ text, className, style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });

  if (reduce) {
    return <p className={className} style={style}>{text}</p>;
  }

  const words = text.split(" ");
  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 2 / words.length);
        return (
          <span key={i}>
            <Word word={word} range={[start, end]} progress={scrollYProgress} />
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
