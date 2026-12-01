'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { GlassCard } from '@/components/ui-custom/glass-card';
import { Stagger } from '@/components/motion';
import { navigationLinks, profile } from '@/content';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setActiveSection, setMobileNavOpen } from '@/store/ui-slice';

interface MobileNavSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export const MobileNavSheet = ({ open, onOpenChange }: MobileNavSheetProps) => {
    const dispatch = useAppDispatch();
    const activeSection = useAppSelector((state) => state.ui.activeSection);

    const selectSection = (id: string) => {
        dispatch(setActiveSection(id));
        dispatch(setMobileNavOpen(false));
        onOpenChange(false);
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <Button
                type="button"
                variant="outline"
                size="icon-lg"
                aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={open}
                className="lg:hidden"
                onClick={() => onOpenChange(!open)}
            >
                {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
            <SheetContent side="right" className="w-[min(22rem,88vw)] border-0 bg-transparent p-0 shadow-none">
                <GlassCard className="bg-background/90 supports-[backdrop-filter]:bg-background/70 dark:bg-background/90 h-full rounded-none border-0 p-6 pt-16 shadow-none dark:shadow-none">
                    <SheetHeader className="px-0">
                        <SheetTitle className="text-xl">{profile.fullName}</SheetTitle>
                        <SheetDescription>{profile.role}</SheetDescription>
                    </SheetHeader>
                    <Stagger className="flex flex-col gap-1" itemClassName="w-full">
                        {navigationLinks.map((link) => (
                            <Link
                                key={link.id}
                                href={link.href}
                                onClick={() => selectSection(link.id)}
                                aria-current={activeSection === link.id ? 'location' : undefined}
                                className={cn(
                                    'focus-visible:ring-ring flex min-h-12 items-center rounded-lg px-4 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none',
                                    activeSection === link.id
                                        ? 'bg-primary/10 text-primary'
                                        : 'text-foreground hover:bg-muted',
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </Stagger>
                </GlassCard>
            </SheetContent>
        </Sheet>
    );
};
