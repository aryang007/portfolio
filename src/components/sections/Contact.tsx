"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold font-heading mb-6">Let&apos;s Connect</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Ready to contribute to backend systems and engineering teams.
                        Open to internships and junior developer roles.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 bg-surface/50 border border-white/5 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-xl font-bold text-foreground mb-4">Contact Details</h3>
                            <p className="text-muted-foreground mb-6">
                                Strictly professional inquiries preferred. I typically respond within 24 hours.
                            </p>

                            <a href="mailto:contact@aryangupta.dev" className="flex items-center gap-4 text-foreground hover:text-accent transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                                    <Mail size={20} />
                                </div>
                                <span className="font-medium">contact@aryangupta.dev</span>
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-foreground mb-4">Current Status</h3>
                            <div className="flex items-center gap-3">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                                <span className="text-sm font-medium text-green-400">Open to Opportunities</span>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Name</label>
                                <input type="text" className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent/50 transition-colors" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-muted-foreground">Email</label>
                                <input type="email" className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent/50 transition-colors" placeholder="john@example.com" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Subject</label>
                            <select className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent/50 transition-colors appearance-none">
                                <option>Hiring / Recruitment</option>
                                <option>Freelance Project</option>
                                <option>General Inquiry</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Message</label>
                            <textarea rows={4} className="w-full bg-background border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-accent/50 transition-colors resize-none" placeholder="Tell me about your project or role..." />
                        </div>

                        <button className="w-full py-4 bg-foreground text-background font-bold rounded-lg hover:bg-accent hover:text-white transition-all flex items-center justify-center gap-2">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
