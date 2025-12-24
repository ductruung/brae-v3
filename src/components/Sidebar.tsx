'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Briefcase,
    LayoutGrid,
    Presentation,
    Table2,
    Building2,
    Files,
    LayoutList,
} from 'lucide-react';

const navItems = [
    { icon: Briefcase, href: '/', label: 'Deals' },
    { icon: LayoutList, href: '/strip-profile', label: 'Strip Profile' },
    { icon: Presentation, href: '/slides', label: 'Slides' },
    { icon: Table2, href: '/extract-tables', label: 'Extract Tables' },
    { icon: Building2, href: '/company-profile', label: 'Company Profile' },
    { icon: Files, href: '/files', label: 'Files' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-12 h-full bg-white border-r border-border flex flex-col items-center py-3 flex-shrink-0">
            {/* Navigation */}
            <nav className="flex flex-col items-center gap-1 flex-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href ||
                        (item.href !== '/' && pathname.startsWith(item.href));
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`w-9 h-9 flex items-center justify-center rounded-lg transition-colors ${isActive
                                ? 'bg-muted text-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                            title={item.label}
                        >
                            <Icon size={18} strokeWidth={1.5} />
                        </Link>
                    );
                })}
            </nav>

            {/* User avatar at bottom */}
            <div className="mt-auto">
                <div className="w-7 h-7 rounded-full bg-green-600 flex items-center justify-center text-white text-xs font-medium">
                    VT
                </div>
            </div>
        </aside>
    );
}
