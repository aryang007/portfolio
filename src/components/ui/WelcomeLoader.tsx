"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WelcomeLoader() {
    const [loading, setLoading] = useState(true);
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Prevent scrolling while loading
        document.body.style.overflow = "hidden";

        const duration = 2000; // 2 seconds
        const interval = 20; // Update every 20ms
        const steps = duration / interval;
        const increment = 100 / steps;

        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= 100) {
                setCount(100);
                clearInterval(timer);
                setTimeout(() => {
                    setLoading(false);
                    document.body.style.overflow = "auto";
                }, 800);
            } else {
                setCount(Math.round(current));
            }
        }, interval);

        return () => {
            clearInterval(timer);
            document.body.style.overflow = "auto";
        };
    }, []);

    return (
        <AnimatePresence mode="wait">
            {loading && (
                <motion.div
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white"
                    initial={{ opacity: 1 }}
                    exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                >
                    <div className="relative flex flex-col items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-6xl md:text-9xl font-bold font-outfit"
                        >
                            {count}%
                        </motion.div>
                        <div className="absolute -bottom-12 text-sm text-gray-400 uppercase tracking-widest">
                            Loading Experience
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
