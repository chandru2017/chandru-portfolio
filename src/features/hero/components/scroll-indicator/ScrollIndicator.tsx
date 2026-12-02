'use client';

import { ArrowDown } from 'lucide-react';

export const ScrollIndicator = () => {
    return (
        <div className="mt-10 flex justify-center">
            <a
                href="#about"
                className="inline-flex flex-col items-center gap-1 text-xs font-medium tracking-widest text-white/80 uppercase transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none"
                aria-label="Scroll to About section"
            >
                Scroll
                <ArrowDown aria-hidden="true" className="size-4 animate-bounce" />
            </a>
        </div>
    );
};
