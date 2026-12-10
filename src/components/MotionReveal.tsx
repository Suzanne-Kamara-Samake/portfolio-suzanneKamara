"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealDirection = "up" | "left" | "scale";

interface MotionRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: RevealDirection;
}

export default function MotionReveal({
    children,
    className,
    delay = 0,
    direction = "up",
}: MotionRevealProps) {
    const shouldAnimate = useReducedMotion() === false;
    const initial = {
        opacity: 0,
        x: direction === "left" ? -24 : 0,
        y: direction === "up" ? 16 : 0,
        scale: direction === "scale" ? 0.94 : 1,
        rotate: direction === "scale" ? -2 : 0,
    };

    return (
        <motion.div
            animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
            className={className}
            initial={initial}
            transition={{
                duration: shouldAnimate ? 0.55 : 0,
                delay: shouldAnimate ? delay : 0,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
