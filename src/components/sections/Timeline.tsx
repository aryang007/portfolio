"use client";

import { TIMELINE } from "@/lib/data";
import { motion, useScroll } from "framer-motion";
import { useRef } from "react";

export default function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    return (
        <section className="py-24 md:py-32 relative">
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">Journey</h2>
                    <p className="text-muted-foreground">The path from student to engineer.</p>
                </motion.div>

                <div ref={containerRef} className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-[0.5px]">
                        <motion.div
                            style={{ scaleY: scrollYProgress, transformOrigin: "top" }}
                            className="absolute top-0 left-0 w-full h-full bg-accent"
                        />
                    </div>

                    <div className="space-y-16">
                        {TIMELINE.map((item, index) => (
                            <TimelineItem key={index} item={item} index={index} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

interface TimelineItemProps {
    year: string;
    title: string;
    institution: string;
    description: string;
}

function TimelineItem({ item, index }: { item: TimelineItemProps, index: number }) {
    const isEven = index % 2 === 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className={`flex flex-col md:flex-row gap-8 relative ${isEven ? 'md:flex-row-reverse' : ''}`}
        >
            {/* Timeline Dot */}
            <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-background border-2 border-accent rounded-full -translate-x-[7px] md:-translate-x-1/2 mt-1.5 z-10">
                <div className="w-full h-full bg-accent/20 animate-pulse rounded-full" />
            </div>

            <div className={`pl-8 md:pl-0 w-full md:w-1/2 ${isEven ? 'md:text-left md:pr-12' : 'md:text-right md:pl-12'}`}>
                <span className="text-accent font-mono text-sm font-bold tracking-wider mb-2 block">{item.year}</span>
                <h3 className="text-xl font-bold text-foreground mb-1">{item.title}</h3>
                <h4 className="text-sm font-medium text-muted-foreground mb-3">{item.institution}</h4>
                <p className="text-muted-foreground/80 text-sm leading-relaxed">
                    {item.description}
                </p>
            </div>

            {/* Empty side for layout balance */}
            <div className="hidden md:block w-1/2" />
        </motion.div>
    )
}
