"use client";

import { PROJECTS } from "@/lib/data";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 relative">
            {/* Section Background Decoration */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-[500px] bg-accent/5 blur-[120px] -z-10 pointer-events-none" />

            <div className="container mx-auto px-6 mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-sm font-bold tracking-widest text-accent uppercase mb-3">Selected Work</h2>
                    <h3 className="text-4xl md:text-6xl font-heading font-bold tracking-tight">
                        Engineering <span className="text-muted-foreground">showcases.</span>
                    </h3>
                </motion.div>
            </div>

            <div className="container mx-auto px-6 space-y-32 md:space-y-48">
                {PROJECTS.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </section>
    );
}

interface Project {
    id: string;
    title: string;
    tagline: string;
    description: string;
    tech: string[];
    features?: string[];
    links: {
        demo: string;
        repo: string;
    };
    image: string;
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
    const isEven = index % 2 === 0;

    // 3D Tilt Values
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col md:flex-row gap-8 md:gap-20 items-center ${isEven ? '' : 'md:flex-row-reverse'}`}
        >
            {/* Visual Side with 3D Tilt */}
            <div
                className="w-full md:w-3/5 perspective-[1000px]"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                <motion.div
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                    }}
                    className="relative aspect-video rounded-3xl group cursor-pointer"
                >
                    {/* Background Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent to-purple-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />

                    <div className="relative h-full w-full rounded-3xl overflow-hidden bg-surface-highlight border border-white/10 flex items-center justify-center">
                        {/* Mesh Gradient Background */}
                        <div className="absolute inset-0 bg-[#0a0a0a]">
                            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[80px] animate-pulse" />
                            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/20 rounded-full blur-[80px]" />
                        </div>

                        {/* Content Placeholder / Visual */}
                        <div className="z-10 text-center p-8 translate-z-[50px]">
                            <h4 className="text-4xl md:text-5xl font-heading font-black opacity-10 select-none uppercase tracking-tighter">
                                {project.title}
                            </h4>
                        </div>

                        {/* Hover Overlay */}
                        <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/60 backdrop-blur-md">
                            <div className="flex gap-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <Link
                                    href={project.links.repo}
                                    className="px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-accent hover:text-white transition-all flex items-center gap-2"
                                >
                                    Source <Github size={18} />
                                </Link>
                                <Link
                                    href={project.links.demo}
                                    className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-xl font-bold hover:bg-white/20 transition-all flex items-center gap-2 backdrop-blur-sm"
                                >
                                    Live <ExternalLink size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-2/5 flex flex-col items-start">
                <motion.div
                    initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="w-full"
                >
                    <div className="flex items-center gap-4 mb-6">
                        <span className="text-accent font-mono text-lg font-black">/0{index + 1}</span>
                        <div className="h-[2px] flex-grow bg-gradient-to-r from-accent/50 to-transparent" />
                    </div>

                    <h3 className="text-3xl md:text-4xl font-bold font-heading mb-4 leading-tight">{project.title}</h3>
                    <p className="text-xl font-medium text-accent mb-6">{project.tagline}</p>

                    <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-10">
                        {project.tech.map((tech: string) => (
                            <span
                                key={tech}
                                className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:border-accent/40 hover:text-accent transition-colors cursor-default"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="flex items-center gap-8">
                        <Link
                            href={project.links.repo}
                            className="text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors flex items-center gap-2 group"
                        >
                            Check GitHub <Github size={16} className="group-hover:rotate-12 transition-transform" />
                        </Link>
                        <Link
                            href={project.links.demo}
                            className="text-sm font-bold uppercase tracking-widest text-foreground hover:text-accent transition-colors flex items-center gap-2 group"
                        >
                            Live Preview <ExternalLink size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

