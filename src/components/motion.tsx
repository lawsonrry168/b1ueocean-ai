"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RevealStagger({
  children,
  className = "",
  itemClassName = "",
}: {
  children: ReactNode[];
  className?: string;
  itemClassName?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      {children.map((child, i) => (
        <motion.div
          key={i}
          className={itemClassName}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: i * 0.07, ease: EASE }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

export function Counter({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(reduce ? value : "");

  const match = value.match(/^([+-]?)(\d+(?:\.\d+)?)(.*)$/);
  const numeric = match ? parseFloat(match[2]) : null;
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 80, damping: 24 });

  useEffect(() => {
    if (reduce || numeric === null) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    motionVal.set(numeric);
    const decimals = match && match[2].includes(".") ? 1 : 0;
    const unsub = spring.on("change", (v) => {
      setDisplay(`${match![1]}${v.toFixed(decimals)}${match![3]}`);
    });
    return () => unsub();
  }, [inView, reduce, numeric, value, match, motionVal, spring]);

  return (
    <span ref={ref} className={className}>
      {display || (numeric !== null ? `${match![1]}0${match![3]}` : value)}
    </span>
  );
}
