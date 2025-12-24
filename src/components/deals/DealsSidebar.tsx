'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Plus, ChevronDown, Circle, CheckCircle2, Ban, CircleDashed, Check } from 'lucide-react';

interface Deal {
    id: string;
    name: string;
    status: 'Opportunity' | 'Live' | 'Closed' | 'Dropped';
    isActive?: boolean;
}

const deals: Deal[] = [
    { id: '1', name: 'Masan Group', status: 'Opportunity' },
    { id: '2', name: 'IELTS with Datio', status: 'Live', isActive: true },
    { id: '3', name: 'XO Tours', status: 'Closed' },
    { id: '4', name: 'Kem bo Cham', status: 'Dropped' },
    { id: '5', name: 'Hoa Sen Uni', status: 'Dropped' },
    { id: '6', name: 'Hadilao', status: 'Dropped' },
];

const statusOptions: Deal['status'][] = ['Opportunity', 'Live', 'Closed', 'Dropped'];

function getStatusIcon(status: Deal['status'], size: number = 14) {
    switch (status) {
        case 'Opportunity':
            return <CircleDashed size={size} className="text-muted-foreground" />;
        case 'Live':
            return <Circle size={size} className="text-muted-foreground" />;
        case 'Closed':
            return <CheckCircle2 size={size} className="text-muted-foreground" />;
        case 'Dropped':
            return <Ban size={size} className="text-muted-foreground" />;
    }
}

export default function DealsSidebar() {
    const [search, setSearch] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const [newDealName, setNewDealName] = useState('');
    const [newDealStatus, setNewDealStatus] = useState<Deal['status']>('Opportunity');
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const createDealRef = useRef<HTMLDivElement>(null);

    const filteredDeals = deals.filter((deal) =>
        deal.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleCreateDeal = () => {
        setIsCreating(true);
        setNewDealName('');
        setNewDealStatus('Opportunity');
    };

    const handleSaveDeal = () => {
        if (newDealName.trim()) {
            // In a real app, save the new deal here
            console.log('Creating deal:', { name: newDealName, status: newDealStatus });
        }
        setIsCreating(false);
        setNewDealName('');
    };

    const handleCancelCreate = () => {
        setIsCreating(false);
        setNewDealName('');
    };

    useEffect(() => {
        if (isCreating && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isCreating]);

    // Click outside to cancel deal creation
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (isCreating && createDealRef.current && !createDealRef.current.contains(event.target as Node)) {
                setIsCreating(false);
                setNewDealName('');
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isCreating]);

    return (
        <div className="w-52 h-full border-r border-border flex flex-col bg-white">
            {/* Header */}
            <div className="px-3 py-3 flex items-center justify-between">
                <h2 className="font-medium text-sm">Deals</h2>
                <button
                    onClick={handleCreateDeal}
                    className="p-1 hover:bg-muted rounded transition-colors"
                >
                    <Plus size={16} className="text-muted-foreground" />
                </button>
            </div>

            {/* Search */}
            <div className="px-3 pb-3">
                <div className="relative">
                    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search for deal..."
                        className="w-full pl-8 pr-3 py-1.5 text-xs border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                </div>
            </div>

            {/* New Deal Input */}
            {isCreating && (
                <div ref={createDealRef} className="px-2 pb-2">
                    <div className="flex items-center gap-1 px-2 py-1.5 border-b border-foreground">
                        {/* Status dropdown trigger */}
                        <div className="relative">
                            <button
                                onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                                className="flex items-center gap-1 hover:bg-muted rounded p-0.5 transition-colors"
                            >
                                {getStatusIcon(newDealStatus)}
                                <ChevronDown size={10} className="text-muted-foreground" />
                            </button>

                            {statusDropdownOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setStatusDropdownOpen(false)}
                                    />
                                    <div className="absolute left-0 top-full mt-1 w-32 bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                        {statusOptions.map((status) => (
                                            <button
                                                key={status}
                                                onClick={() => {
                                                    setNewDealStatus(status);
                                                    setStatusDropdownOpen(false);
                                                }}
                                                className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-muted transition-colors text-left"
                                            >
                                                {getStatusIcon(status)}
                                                <span>{status}</span>
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Deal name input */}
                        <input
                            ref={inputRef}
                            type="text"
                            value={newDealName}
                            onChange={(e) => setNewDealName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveDeal();
                                if (e.key === 'Escape') handleCancelCreate();
                            }}
                            placeholder="Deal name"
                            className="flex-1 text-sm bg-transparent focus:outline-none min-w-0"
                        />

                        {/* Save button */}
                        <button
                            onClick={handleSaveDeal}
                            className="p-1 hover:bg-muted rounded transition-colors"
                        >
                            <Check size={14} className="text-muted-foreground" />
                        </button>
                    </div>
                </div>
            )}

            {/* Deals list */}
            <div className="flex-1 overflow-y-auto px-2">
                {filteredDeals.map((deal) => (
                    <button
                        key={deal.id}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 text-left text-sm rounded-md transition-colors ${deal.isActive
                            ? 'bg-muted font-medium'
                            : 'hover:bg-muted/50'
                            }`}
                    >
                        {getStatusIcon(deal.status)}
                        <span className="truncate">{deal.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
