'use client';

import Image from 'next/image';
import { profile } from '@/content';
import { TECH_ICONS } from '@/features/hero/constants/tech-icons';
import { OrbitingIcon } from '@/features/hero/components/orbiting-icon/OrbitingIcon';

interface BannerWithOrbitingIconsProps {
    reduceMotion: boolean | null;
}

export const BannerWithOrbitingIcons = ({ reduceMotion }: BannerWithOrbitingIconsProps) => {
    return (
        <div className="absolute -right-8 -bottom-8 w-full max-w-sm sm:max-w-md lg:max-w-lg">
            <div className="relative aspect-[740/940] max-h-[52vh] w-full sm:max-h-[58vh] lg:max-h-[82vh]">
                <Image
                    src="/person/chandru-banner-img-2.png"
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 80vw, 40vw"
                    className="object-contain drop-shadow-2xl drop-shadow-cyan-500/20"
                />

                {/* Orbiting tech icons - evenly spaced entrance to orbit positions */}
                <div className="pointer-events-none absolute inset-0">
                    {TECH_ICONS.map(({ name, icon, className, orbitSize }, index) => (
                        <OrbitingIcon
                            key={name}
                            name={name}
                            icon={icon}
                            className={className}
                            orbitSize={orbitSize}
                            index={index}
                            reduceMotion={reduceMotion}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};
