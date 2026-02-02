import { SKILLS } from "@/lib/data";
import { motion } from "framer-motion";

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-surface/50 border-y border-white/5">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-6">Technical Arsenal</h2>
                    <p className="text-muted-foreground max-w-2xl">
                        My toolkit is selected for reliability and scalability. I value deep understanding of core technologies over chasing every new framework.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SKILLS.map((category, index) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-accent/30 hover:bg-white/[0.07] transition-all duration-300"
                        >
                            <h3 className="text-xl font-bold mb-6 text-foreground group-hover:text-accent transition-colors">
                                {category.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 text-sm rounded-md bg-black/20 text-muted-foreground border border-white/5 group-hover:border-white/10 group-hover:text-foreground transition-all"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
