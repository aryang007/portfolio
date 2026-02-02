"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";

const letterAnimation = {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 1, delay: 2.5, ease: [0.6, 0.01, 0.05, 0.9] as [number, number, number, number] } },
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

    return (
        <section ref={containerRef} className="relative h-[120vh] flex flex-col justify-center items-center overflow-hidden px-6">
            {/* Background Ambience */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 45, 0],
                        x: [0, 50, 0],
                        y: [0, 30, 0]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -45, 0],
                        x: [0, -50, 0],
                        y: [0, -30, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/15 rounded-full blur-[120px]"
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#030712_80%)]" />

                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            </div>

            <motion.div
                style={{ y, opacity, scale }}
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="text-center z-10 max-w-5xl mx-auto pt-20"
            >
                {/* Profile Image Avatar */}
                <motion.div
                    variants={letterAnimation}
                    className="relative w-24 h-24 md:w-32 md:h-32 mx-auto mb-8 rounded-full p-[2px] bg-gradient-to-tr from-accent to-purple-500 shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                >
                    <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#030712]">
                        <Image
                            src="/images/profile.jpg"
                            alt="Aryan Gupta"
                            width={128}
                            height={128}
                            className="object-cover object-top hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                </motion.div>

                <div className="overflow-hidden mb-6">
                    <motion.div
                        variants={letterAnimation}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 backdrop-blur-md mb-4"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                        </span>
                        <span className="text-accent tracking-widest uppercase font-bold text-[10px] md:text-xs">
                            Available for new projects
                        </span>
                    </motion.div>
                </div>

                <div className="overflow-hidden mb-8">
                    <motion.h1
                        variants={letterAnimation}
                        className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter leading-[0.9] mb-4"
                    >
                        ARYAN <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">GUPTA</span>
                    </motion.h1>
                    <motion.div variants={letterAnimation}>
                        <h2 className="text-2xl md:text-4xl font-heading text-muted-foreground font-medium tracking-tight">
                            Fullstack <span className="text-foreground">Engineer</span> & LLM <span className="text-foreground">Architect</span>
                        </h2>
                    </motion.div>
                </div>

                <motion.p
                    variants={letterAnimation}
                    className="text-lg md:text-xl text-muted-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    Building high-performance backend systems and immersive digital experiences.
                    Specialized in Python, scalable APIs, and AI-driven automation.
                </motion.p>

                <motion.div variants={letterAnimation} className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                    <Link
                        href="#projects"
                        className="group relative px-10 py-5 bg-foreground text-background font-bold rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <span className="relative z-10">Explore Projects</span>
                        <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>
                    <Link
                        href="#contact"
                        className="px-10 py-5 border border-white/10 rounded-2xl font-bold hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
                    >
                        Let&apos;s Talk
                    </Link>
                </motion.div>

                {/* Socials */}
                <motion.div variants={letterAnimation} className="mt-16 flex gap-8 justify-center items-center">
                    {[
                        { icon: <Github size={22} />, href: "#" },
                        { icon: <Linkedin size={22} />, href: "#" },
                        { icon: <Mail size={22} />, href: "#" },
                    ].map((social, i) => (
                        <Link
                            key={i}
                            href={social.href}
                            className="p-3 bg-white/5 border border-white/5 rounded-xl text-muted-foreground hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all duration-300"
                        >
                            {social.icon}
                        </Link>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-muted-foreground/50">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
            </motion.div>
        </section>
    );
}

