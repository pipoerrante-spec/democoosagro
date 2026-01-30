"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

interface PremiumCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    imageUrl: string;
    linkHref: string;
    linkColor: string;
    accentColor: string;
}

export function PremiumCard({
    title,
    description,
    icon: Icon,
    imageUrl,
    linkHref,
    linkColor,
    accentColor,
}: PremiumCardProps) {
    return (
        <motion.div
            className="group relative h-[450px] w-full cursor-pointer overflow-hidden rounded-3xl bg-white shadow-sm border border-gray-200"
            whileHover="hover"
            initial="rest"
            animate="rest"
        >
            {/* 1. Background Image (Hidden by default, revealed on hover) */}
            <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${imageUrl})` }}
                variants={{
                    rest: { scale: 1.1, opacity: 0 },
                    hover: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
                }}
            >
                <div className="absolute inset-0 bg-black/60 transition-opacity duration-300" />
            </motion.div>

            {/* 2. Default State Content (White Background) */}
            <motion.div
                className="absolute inset-0 z-10 flex flex-col p-8 bg-white transition-opacity duration-300"
                variants={{
                    rest: { opacity: 1 },
                    hover: { opacity: 0 },
                }}
            >
                {/* Top Color Line */}
                <div className="w-12 h-1.5 rounded-full mb-8" style={{ backgroundColor: accentColor }}></div>

                <div className="flex-1">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 shadow-sm`} style={{ backgroundColor: `${accentColor}15` }}> {/* 15 is roughly 8-9% opacity hex */}
                        <Icon className="w-8 h-8" style={{ color: accentColor }} />
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{title}</h3>
                    <p className="text-gray-500 text-lg leading-relaxed">{description}</p>
                </div>

                <div className="mt-auto">
                    <span className="inline-flex items-center font-bold text-lg" style={{ color: accentColor }}>
                        Ver Solución <ChevronRight className="ml-2 w-5 h-5" />
                    </span>
                </div>
            </motion.div>

            {/* 3. Hover State Content (Over Image) */}
            <motion.div
                className="absolute inset-0 z-20 flex flex-col justify-end p-8 text-white opacity-0"
                variants={{
                    rest: { opacity: 0, y: 20 },
                    hover: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.1 } },
                }}
            >
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20">
                            <Icon className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold">{title}</h3>
                    </div>

                    <p className="text-gray-200 text-base mb-8 line-clamp-3 leading-relaxed">
                        {description}
                    </p>

                    <Button
                        href={linkHref}
                        className="w-full h-12 text-base font-bold bg-white text-gray-900 hover:bg-white/90 border-0"
                    >
                        Explorar ahora <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </div>
            </motion.div>
        </motion.div>
    );
}
