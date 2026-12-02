'use client';

import Image from 'next/image';

export const HeroBackground = () => {
    return (
        <div className="absolute inset-0 -z-10 h-full w-full">
            <Image
                src="/chandru-bg-img.png"
                alt="Hero background"
                fill
                priority
                sizes="100vw"
                className="h-full w-full object-cover object-center"
            />
            {/* Cohesive gradient overlay to unify background and banner image */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#0f172a]/40 via-[#1e1b4b]/30 to-[#312e81]/20" />
        </div>
    );
};
