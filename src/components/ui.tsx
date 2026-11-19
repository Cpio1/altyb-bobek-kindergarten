"use client";

import { motion } from "motion/react";

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article";
}) {
  const M = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

const eyebrowTone = {
  gold: "bg-gold-100 text-gold-700",
  sky: "bg-sky-100 text-sky-800",
  peach: "bg-peach-100 text-peach-800",
  mint: "bg-mint-100 text-mint-800",
  lilac: "bg-lilac-100 text-[#5a3fa8]",
} as const;

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "gold",
  align = "left",
  id,
  decor,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: keyof typeof eyebrowTone;
  align?: "left" | "center";
  id: string;
  decor?: React.ReactNode;
}) {
  return (
    <div className={`flex max-w-2xl flex-col ${align === "center" ? "mx-auto items-center text-center" : "items-start"}`}>
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-hand text-[1.15rem] leading-none font-bold ${eyebrowTone[tone]}`}
      >
        {eyebrow}
      </span>
      <h2 id={id} className="h2 relative mt-2 w-fit">
        {title}
        {decor}
      </h2>
      {lead && <p className="lead mt-2">{lead}</p>}
    </div>
  );
}
