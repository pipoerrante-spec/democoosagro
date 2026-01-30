"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { WhatsappIcon } from "./WhatsappIcon";
import { ChatWidget } from "./ChatWidget";
import { ChatOrb } from "./ChatOrb";

export function FloatingActions() {
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <>
            {/* 1. Official WhatsApp Button (Bottom Right) */}
            <div className="fixed bottom-8 right-8 z-[9990] flex flex-col gap-6 items-center">
                <div className="relative group">
                    <Button
                        size="icon"
                        className="h-14 w-14 rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#20bd5a] hover:scale-110 transition-all duration-300 border-2 border-white/20"
                        onClick={() => window.open("https://wa.me/", "_blank")}
                        aria-label="WhatsApp"
                    >
                        <WhatsappIcon className="h-7 w-7 fill-white" />
                    </Button>
                    {/* Tooltip WhatsApp */}
                    <span className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900/80 text-white px-3 py-1.5 rounded-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-sm backdrop-blur-sm">
                        WhatsApp
                    </span>
                </div>
            </div>

            {/* 2. 3D Floating Chat Orb (Bottom Left - High Impact) */}
            <div className="fixed bottom-8 left-8 z-[9990]">
                <ChatOrb onClick={() => setIsChatOpen(true)} isOpen={isChatOpen} />
            </div>

            {/* Chat Widget Modal */}
            <ChatWidget isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </>
    );
}
