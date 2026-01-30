"use client";

import { motion } from "framer-motion";
import { MessageSquareText } from "lucide-react";
import { BotAvatar3D } from "./BotAvatar3D";

export function ChatOrb({ onClick, isOpen }: { onClick: () => void; isOpen: boolean }) {
    return (
        <div className="relative group cursor-pointer" onClick={onClick}>
            {/* 3D Sphere with layers */}
            <motion.div
                className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                {/* Core Sphere - Deep Green Gradient */}
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,_#86efac_0%,_#22c55e_40%,_#14532d_100%)] shadow-[0_15px_35px_rgba(22,197,94,0.4),_inset_0_5px_15px_rgba(255,255,255,0.4)]"></div>

                {/* Inner Glow/Pulse */}
                <div className="absolute inset-0 rounded-full bg-[#4ade80] blur-xl opacity-30 animate-pulse"></div>

                {/* Shine Reflection */}
                <div className="absolute top-3 left-4 w-6 h-4 bg-white opacity-40 rounded-full blur-[2px] transform -rotate-45"></div>

                {/* Floating 3D Avatar (SVG) */}
                <div className="relative z-10 w-12 h-12 transform group-hover:scale-110 transition-transform duration-300">
                    <BotAvatar3D className="w-full h-full drop-shadow-md" />
                </div>

                {/* Orbit Ring 1 */}
                <motion.div
                    className="absolute inset-[-4px] rounded-full border border-green-400/30 border-t-transparent border-l-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />

                {/* Orbit Ring 2 */}
                <motion.div
                    className="absolute inset-[-8px] rounded-full border border-white/10 border-b-transparent border-r-transparent"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                />
            </motion.div>

            {/* Hover Tooltip (Modern) */}
            <span className={`absolute right-full mr-5 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-xl text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none shadow-xl transform translate-x-4 group-hover:translate-x-0 ${isOpen ? 'hidden' : ''}`}>
                Asistente IA
            </span>
        </div>
    );
}
