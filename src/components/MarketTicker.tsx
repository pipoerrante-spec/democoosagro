"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

const INDICATORS = [
    { name: "UF", value: "$36.540", change: "+0.1%", up: true },
    { name: "Dólar", value: "$945", change: "-0.5%", up: false },
    { name: "Euro", value: "$1.020", change: "+0.2%", up: true },
    { name: "UTM", value: "$64.793", change: "0%", up: true },
    { name: "IPSA", value: "6.200", change: "+1.2%", up: true },
];

export function MarketTicker() {
    return (
        <div className="w-full bg-[#16a34a] text-white overflow-hidden py-1.5 z-50 relative shadow-sm">
            <div className="flex animate-marquee whitespace-nowrap gap-16">
                {[...INDICATORS, ...INDICATORS].map((item, i) => ( // Duplicate for infinite scroll effect
                    <div key={i} className="flex items-center gap-3 text-xs md:text-sm tracking-wide font-medium">
                        <span className="opacity-80 uppercase">{item.name}</span>
                        <span className="font-mono">{item.value}</span>
                        <span className={`text-[10px] md:text-xs flex items-center px-1.5 py-0.5 rounded-full font-bold bg-white/20 text-white`}>
                            {item.up ? <TrendingUp size={10} className="mr-1" /> : <TrendingDown size={10} className="mr-1" />}
                            {item.change}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
