"use client";

import React from "react";
import { motion } from "motion/react";
import { sourceSerif4 } from "@/lib/font";
import { cn } from "@/lib/utils";
import { ABOUT_SERVICE_CATEGORIES } from "@/lib/seo-data";

export default function ServiceCategories() {
    return (
        <section className="pt-5 bg-gray-50/50">
            <div className="container px-4 mx-auto">
                <div className="flex justify-center mt-2 mb-5">
                    <div className="h-1 w-16 bg-gradient-to-r from-primary to-cyan-400 rounded-full opacity-80"></div>
                </div>

                <div className="flex items-center justify-center mb-5">
                    <div className="h-px w-10 bg-primary/30"></div>
                    <span className="mx-4 text-primary font-medium text-sm uppercase tracking-wider">
                        Our Vision
                    </span>
                    <div className="h-px w-10 bg-primary/30"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className={cn(
                        "text-center max-w-3xl mx-auto mb-8 md:mb-16",
                        sourceSerif4.className,
                    )}
                >
                    <h1 className="text-3xl font-bold relative inline-block">
                        Exceptional Print Solutions for{" "}
                        <span className="text-primary relative">
                            Every Vision
                            <svg
                                className="absolute -bottom-2 left-0 w-full"
                                viewBox="0 0 200 8"
                            >
                                <path
                                    d="M0,5 Q40,0 80,5 T160,5 T240,5"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    fill="none"
                                    className="text-primary/40"
                                />
                            </svg>
                        </span>
                    </h1>
                    <p className="text-base text-muted-foreground mt-4 md:mt-6">
                        From business essentials to large format displays, our
                        premium printing services bring your ideas to life with
                        unmatched quality and precision.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
                    {ABOUT_SERVICE_CATEGORIES.map((category, index) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: Math.min(0.1 * index, 0.5),
                            }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="cursor-pointer"
                        >
                            <div className="group flex flex-col items-center text-center p-3 md:p-6 rounded-xl border border-gray-100 bg-white transition-all duration-300 hover:shadow-xl hover:border-primary/20">
                                <div
                                    className={`mb-3 p-2 rounded-full bg-gradient-to-br ${category.color} text-white transform transition-transform group-hover:scale-110 duration-300`}
                                >
                                    <div className="w-6 h-6 md:w-7 md:h-7 flex items-center justify-center">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            aria-hidden="true"
                                        >
                                            <path d={category.icon} />
                                        </svg>
                                    </div>
                                </div>
                                <h2 className="text-base md:text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                    {category.name}
                                </h2>
                                <p className="text-sm text-gray-600 max-w-xs">
                                    {category.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="mt-8 md:mt-16 p-4 md:p-6 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 text-center"
                >
                    <p className="text-xs text-gray-700 font-medium">
                        Can&apos;t find what you need? We offer custom printing
                        solutions tailored to your specific requirements.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
