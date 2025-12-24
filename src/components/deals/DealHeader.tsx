'use client';

import { useState } from 'react';
import { ChevronDown, Calendar, FolderOpen, FileText, Send, PenTool, Link2, Link2Off, Circle, CheckCircle2, Ban, CircleDashed } from 'lucide-react';

type DealStatus = 'Opportunity' | 'Live' | 'Closed' | 'Dropped';

interface DealHeaderProps {
    title: string;
    status: DealStatus;
    date: string;
    folder: string;
}

const linkedFolders = [
    { id: '1', name: 'IELTS with Datio', isLinked: true },
    { id: '2', name: 'Another folder', isLinked: false },
    { id: '3', name: 'Another folder', isLinked: false },
];

const statusOptions: DealStatus[] = ['Opportunity', 'Live', 'Closed', 'Dropped'];

function getStatusIcon(status: DealStatus, size: number = 14) {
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

export default function DealHeader({ title, status: initialStatus, date, folder }: DealHeaderProps) {
    const [folderDropdownOpen, setFolderDropdownOpen] = useState(false);
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const [currentStatus, setCurrentStatus] = useState<DealStatus>(initialStatus);

    return (
        <div className="sticky top-0 z-20 bg-white border-b border-border relative">
            {/* Gradient Banner Background */}
            <div
                className="absolute top-0 right-0 h-full w-2/3 opacity-40 pointer-events-none"
                style={{
                    background: 'linear-gradient(135deg, rgba(134, 239, 172, 0.5) 0%, rgba(253, 224, 71, 0.4) 25%, rgba(251, 191, 36, 0.4) 50%, rgba(147, 197, 253, 0.5) 75%, rgba(196, 181, 253, 0.4) 100%)',
                    filter: 'blur(40px)',
                }}
            />

            <div className="relative px-6 py-4">
                <h1 className="text-xl font-semibold mb-3">{title}</h1>

                <div className="flex items-center gap-6 text-sm">
                    {/* Status with dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setStatusDropdownOpen(!statusDropdownOpen)}
                            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {getStatusIcon(currentStatus)}
                            <span>{currentStatus}</span>
                            <ChevronDown size={14} />
                        </button>

                        {statusDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setStatusDropdownOpen(false)}
                                />
                                <div className="absolute left-0 top-full mt-1 w-36 bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                    {statusOptions.map((statusOption) => (
                                        <button
                                            key={statusOption}
                                            onClick={() => {
                                                setCurrentStatus(statusOption);
                                                setStatusDropdownOpen(false);
                                            }}
                                            className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted transition-colors text-left"
                                        >
                                            {getStatusIcon(statusOption)}
                                            <span>{statusOption}</span>
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Date */}
                    <button className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors">
                        <Calendar size={14} />
                        <span>{date}</span>
                    </button>

                    {/* Folder with dropdown */}
                    <div className="relative">
                        <button
                            onClick={() => setFolderDropdownOpen(!folderDropdownOpen)}
                            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <FolderOpen size={14} />
                            <span>{folder}</span>
                            <ChevronDown size={14} />
                        </button>

                        {folderDropdownOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setFolderDropdownOpen(false)}
                                />
                                <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                    {linkedFolders.map((f) => (
                                        <button
                                            key={f.id}
                                            onClick={() => setFolderDropdownOpen(false)}
                                            className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors text-left"
                                        >
                                            <div className="flex items-center gap-2">
                                                <FolderOpen size={14} className="text-muted-foreground" />
                                                <span>{f.name}</span>
                                            </div>
                                            {f.isLinked && (
                                                <Link2 size={14} className="text-muted-foreground" />
                                            )}
                                        </button>
                                    ))}
                                    <div className="border-t border-border my-1" />
                                    <button
                                        onClick={() => setFolderDropdownOpen(false)}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors text-left text-muted-foreground"
                                    >
                                        <Link2Off size={14} />
                                        <span>Unlink</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Stats - moved next to folder */}
                    <div className="flex items-center gap-3 text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <FileText size={14} />
                            <span>3</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Send size={14} />
                            <span>12</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <PenTool size={14} />
                            <span>3</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
