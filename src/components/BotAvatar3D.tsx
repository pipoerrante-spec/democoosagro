export function BotAvatar3D({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 100 100"
            className={className}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                {/* Metallic Body Gradient */}
                <radialGradient
                    id="bodyGrad"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(35 30) rotate(50) scale(80)"
                >
                    <stop stopColor="white" />
                    <stop offset="0.4" stopColor="#e5e7eb" />
                    <stop offset="1" stopColor="#9ca3af" />
                </radialGradient>

                {/* Glossy Screen Gradient */}
                <linearGradient id="screenGrad" x1="20" y1="30" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#14532d" />
                    <stop offset="1" stopColor="#064e3b" />
                </linearGradient>

                {/* Eye Glow */}
                <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Antenna */}
            <path d="M50 20V10" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" />
            <circle cx="50" cy="8" r="4" fill="#ef4444" className="animate-pulse" />

            {/* Head Body */}
            <rect x="15" y="20" width="70" height="60" rx="20" fill="url(#bodyGrad)" />

            {/* Inner Shadow for Depth */}
            <rect x="15" y="20" width="70" height="60" rx="20" stroke="white" strokeOpacity="0.5" strokeWidth="2" />

            {/* Face Screen */}
            <rect x="25" y="32" width="50" height="36" rx="12" fill="#111827" />

            {/* 3D Glass Reflection on Screen */}
            <path d="M25 44C25 37.3726 30.3726 32 37 32H63C69.6274 32 75 37.3726 75 44V48C75 48 65 40 50 40C35 40 25 48 25 48V44Z" fill="white" fillOpacity="0.1" />

            {/* Eyes (Animated) */}
            <g filter="url(#glow)">
                <ellipse cx="38" cy="50" rx="4" ry="7" fill="#22d3ee" className="animate-[blink_4s_infinite]" />
                <ellipse cx="62" cy="50" rx="4" ry="7" fill="#22d3ee" className="animate-[blink_4s_infinite_0.2s]" />
            </g>

            {/* Mouth (Smile) */}
            <path d="M42 60C42 60 45 63 50 63C55 63 58 60 58 60" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" filter="url(#glow)" />

            {/* Reflection/Highlight on Head */}
            <ellipse cx="35" cy="30" rx="10" ry="5" fill="white" fillOpacity="0.6" transform="rotate(-30 35 30)" />
        </svg>
    );
}
