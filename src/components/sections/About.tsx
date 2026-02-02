"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    return (
        <section id="about" className="py-24 md:py-32 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-16 items-center">

                    {/* Profile Image */}
                    <div className="w-full md:w-1/2 relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden bg-surface-highlight/50 border border-white/5 group">
                        <motion.div style={{ y }} className="absolute inset-0 z-10 bg-gradient-to-tr from-accent/20 to-transparent opacity-50 pointer-events-none" />
                        <Image
                            src="/images/profile.jpg"
                            alt="Aryan Gupta"
                            fill
                            className="object-cover object-top grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                        />
                    </div>

                    <div ref={containerRef} className="w-full md:w-1/2 flex flex-col justify-center">
                        <motion.h2
                            style={{ opacity }}
                            className="text-accent font-semibold tracking-wider uppercase mb-6"
                        >
                            Who I Am
                        </motion.h2>

                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed"
                        >
                            <p>
                                <span className="text-foreground font-medium">I&apos;m Aryan Gupta</span>, a software engineer driven by clear thinking and solid fundamentals. Currently completing my B.Tech in Information Technology.
                            </p>
                            <p>
                                My passion lies in <span className="text-foreground">Backend & APIs</span>. While I appreciate a beautiful interface, my real strength happens under the hood—designing robust schemas, optimizing queries, and architecting systems that scale.
                            </p>
                            <p>
                                I am deeply curious about <span className="text-foreground">Artificial Intelligence</span> and how large language models can be integrated into practical software solutions. I don&apos;t just write code; I engineer solutions.
                            </p>

                            <div className="pt-8 grid grid-cols-2 gap-6">
                                <div>
                                    <h3 className="text-foreground font-bold mb-2">Education</h3>
                                    <p className="text-sm">B.Tech IT (2022-2026)</p>
                                    <p className="text-sm text-accent">AKTU</p>
                                </div>
                                <div>
                                    <h3 className="text-foreground font-bold mb-2">Focus</h3>
                                    <p className="text-sm">Backend Systems</p>
                                    <p className="text-sm">AI Integration</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
