"use client";

import { motion } from "motion/react";

/**
 * Soft fade-in as the element scrolls into view (opacity plus a few pixels of
 * movement). Visitors with "reduce motion" switched on, or without JavaScript,
 * see the content straight away (see the [data-fade] rules in globals.css).
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "section";
}) {
  const Tag =
    as === "li" ? motion.li : as === "section" ? motion.section : motion.div;
  return (
    <Tag
      data-fade
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
