"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { sourceSerif4 } from "@/lib/font";
import { motion } from "motion/react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageSquareText } from "lucide-react";
import { HOME_FAQS } from "@/lib/seo-data";

export default function FaqSection() {
    return (
        <section className={cn("pt-16 bg-white", sourceSerif4.className)}>
            <div className="container px-4 mx-auto">
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Find answers to our most commonly asked questions. If
                        you can&apos;t find what you&apos;re looking for, please
                        reach out to our support team.
                    </p>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-4"
                    >
                        {HOME_FAQS.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.1,
                                }}
                                viewport={{ once: true, margin: "-50px" }}
                            >
                                <AccordionItem
                                    value={`item-${index}`}
                                    className="border border-primary/10 rounded-lg px-6 shadow-sm"
                                >
                                    <AccordionTrigger className="text-left font-medium py-4 hover:text-primary transition-colors [&[data-state=open]>svg]:text-primary">
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground pb-4">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            </motion.div>
                        ))}
                    </Accordion>

                    <motion.div
                        className="mt-12 text-center"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <p className="mb-6 text-muted-foreground">
                            Still have questions? Our team is here to help.
                        </p>
                        <Link href="#connect">
                            <Button className="bg-gradient-to-r from-primary to-cyan-500 hover:from-primary/90 hover:to-cyan-600 shadow-md">
                                <MessageSquareText className="mr-2 h-4 w-4" />
                                Contact Support
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
