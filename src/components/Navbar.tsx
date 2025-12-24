'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
    MessageSquare,
    ChevronDown,
    Paperclip,
    BarChart3,
    Search,
    BarChart2,
    BookOpen,
    Link as LinkIcon,
    MonitorPlay,
    PanelRightOpen,
    PanelRightClose,
    Plus,
    AtSign,
    Briefcase,
    Copy,
    File,
    ScrollText,
    FileText,
    FileSpreadsheet,
    Presentation,
    Download,
    Pencil,
    Trash2,
    Loader2,
} from 'lucide-react';

// Chat history items
const chatHistory = [
    { id: '1', title: 'Chat History 1' },
    { id: '2', title: 'Chat History 2' },
    { id: '3', title: 'Chat History 3' },
    { id: '4', title: 'Chat History 4' },
];

// Chat mode options
const chatModes = [
    { id: 'general', label: 'General chat', icon: MessageSquare },
    { id: 'buyer', label: 'Buyer List', icon: ScrollText },
    { id: 'industry', label: 'Industry Research', icon: BarChart2 },
    { id: 'discussion', label: 'Discussion Material', icon: BookOpen },
];

// Generated files
const generatedFiles = [
    { id: '1', name: 'Datio_Profile (1).pptx', type: 'pptx', isProcessing: true },
    { id: '2', name: 'Table.xlsx', type: 'xlsx', isProcessing: true },
    { id: '3', name: 'Datio_Management Slide (1).pptx', type: 'pptx', isProcessing: true },
    { id: '4', name: 'Datio_Strip Profile (1).pptx', type: 'pptx', isProcessing: true },
    { id: '5', name: 'Datio_Profile.pptx', type: 'pptx', isProcessing: false },
    { id: '6', name: 'Table (1).xlsx', type: 'xlsx', isProcessing: false },
    { id: '7', name: 'Datio_Strip Profile.pptx', type: 'pptx', isProcessing: false },
    { id: '8', name: 'Company_Overview.pptx', type: 'pptx', isProcessing: false },
    { id: '9', name: 'Financial_Report.xlsx', type: 'xlsx', isProcessing: false },
    { id: '10', name: 'Market_Analysis.pptx', type: 'pptx', isProcessing: true },
    { id: '11', name: 'Quarterly_Data.xlsx', type: 'xlsx', isProcessing: false },
    { id: '12', name: 'Industry_Trends.pptx', type: 'pptx', isProcessing: false },
    { id: '13', name: 'Competitor_Analysis.pptx', type: 'pptx', isProcessing: true },
    { id: '14', name: 'Sales_Forecast.xlsx', type: 'xlsx', isProcessing: false },
];

function FileIcon({ type, isProcessing }: { type: string; isProcessing?: boolean }) {
    if (isProcessing) {
        return <Loader2 size={16} className="text-muted-foreground animate-spin" />;
    }

    switch (type) {
        case 'xlsx':
            return <FileSpreadsheet size={16} className="text-green-600" />;
        case 'pptx':
            return <Presentation size={16} className="text-orange-500" />;
        default:
            return <FileText size={16} className="text-muted-foreground" />;
    }
}

export default function Navbar() {
    const [chatOpen, setChatOpen] = useState(false);
    const [chatPinned, setChatPinned] = useState(false);
    const [filesOpen, setFilesOpen] = useState(false);

    return (
        <>
            <nav className="h-12 bg-white border-b border-border flex items-center px-3 gap-2 flex-shrink-0">
                {/* Logo */}
                <div className="flex items-center">
                    <Image
                        src="/logo.png"
                        alt="Brae"
                        width={28}
                        height={28}
                        className="w-7 h-7"
                    />
                </div>

                {/* Right side buttons */}
                <div className="flex items-center gap-1 ml-auto">
                    {/* Generated Files Button */}
                    <div className="relative">
                        <button
                            onClick={() => setFilesOpen(!filesOpen)}
                            className={`h-8 px-3 flex items-center gap-2 rounded-lg text-sm transition-colors ${filesOpen
                                ? 'text-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                        >
                            <LinkIcon size={16} strokeWidth={1.5} />
                        </button>

                        {/* Generated Files Dropdown */}
                        {filesOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setFilesOpen(false)}
                                />
                                <div className="absolute right-0 top-full mt-1 w-80 bg-white border border-border rounded-lg shadow-lg py-2 z-50">
                                    <div className="px-4 py-2 font-medium text-sm">Generated files</div>
                                    <div className="px-4 pb-2">
                                        <div className="relative">
                                            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                            <input
                                                type="text"
                                                placeholder="Search files..."
                                                className="w-full pl-8 pr-3 py-1.5 text-xs border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/30"
                                            />
                                        </div>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {generatedFiles.map((file) => (
                                            <div
                                                key={file.id}
                                                className="group flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors"
                                            >
                                                <FileIcon type={file.type} isProcessing={file.isProcessing} />
                                                <span className="text-sm flex-1 truncate">{file.name}</span>
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1 hover:bg-border rounded">
                                                        <Download size={14} className="text-muted-foreground" />
                                                    </button>
                                                    <button className="p-1 hover:bg-border rounded">
                                                        <Pencil size={14} className="text-muted-foreground" />
                                                    </button>
                                                    <button className="p-1 hover:bg-border rounded">
                                                        <Trash2 size={14} className="text-muted-foreground" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Chat Button */}
                    <button
                        onClick={() => setChatOpen(!chatOpen)}
                        className="h-8 px-3 flex items-center gap-2 rounded-lg text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    >
                        {chatOpen ? (
                            <MessageSquare size={16} strokeWidth={1.5} fill="currentColor" className="text-foreground" />
                        ) : (
                            <MessageSquare size={16} strokeWidth={1.5} />
                        )}
                    </button>
                </div>
            </nav>

            {/* Floating Chat */}
            {chatOpen && !chatPinned && (
                <div className="fixed bottom-4 right-4 w-[420px] bg-white border border-border rounded-xl shadow-2xl flex flex-col z-50 max-h-[600px]">
                    <ChatContent
                        onPin={() => setChatPinned(true)}
                        isPinned={false}
                    />
                </div>
            )}

            {/* Pinned Chat Sidebar */}
            {chatOpen && chatPinned && (
                <div className="fixed top-12 right-0 w-[420px] h-[calc(100vh-48px)] bg-white border-l border-border flex flex-col z-40">
                    <ChatContent
                        onUnpin={() => setChatPinned(false)}
                        isPinned={true}
                    />
                </div>
            )}
        </>
    );
}

interface ChatContentProps {
    onPin?: () => void;
    onUnpin?: () => void;
    isPinned: boolean;
}

function ChatContent({ onPin, onUnpin, isPinned }: ChatContentProps) {
    const [message, setMessage] = useState('');
    const [historyOpen, setHistoryOpen] = useState(false);
    const [modeOpen, setModeOpen] = useState(false);
    const [selectedMode, setSelectedMode] = useState(chatModes[0]);
    const [currentChat, setCurrentChat] = useState<string>('New chat');

    const suggestions = [
        { icon: ScrollText, label: 'Generate a buyer list' },
        { icon: Search, label: 'Do a company research' },
        { icon: BarChart2, label: 'Do an industry research' },
        { icon: BookOpen, label: 'Draft discussion material' },
    ];

    return (
        <>
            {/* Header */}
            <div className="px-4 py-3 flex items-center justify-between flex-shrink-0">
                <div className="relative">
                    <button
                        onClick={() => setHistoryOpen(!historyOpen)}
                        className="flex items-center gap-1 hover:bg-muted px-2 py-1 rounded-lg transition-colors"
                    >
                        <span className="text-sm font-medium">{currentChat}</span>
                        <ChevronDown size={14} className="text-muted-foreground" />
                    </button>

                    {/* Chat History Popover */}
                    {historyOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setHistoryOpen(false)}
                            />
                            <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                <button
                                    onClick={() => {
                                        setCurrentChat('New chat');
                                        setHistoryOpen(false);
                                    }}
                                    className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-muted transition-colors"
                                >
                                    <Plus size={14} className="text-muted-foreground" />
                                    <span>New chat</span>
                                </button>
                                {chatHistory.map((chat) => (
                                    <button
                                        key={chat.id}
                                        onClick={() => {
                                            setCurrentChat(chat.title);
                                            setHistoryOpen(false);
                                        }}
                                        className="w-full flex items-center px-3 py-2 text-sm hover:bg-muted transition-colors"
                                    >
                                        <span>{chat.title}</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="flex items-center gap-1">
                    <button
                        className="p-1.5 hover:bg-muted rounded transition-colors"
                        title="New chat"
                    >
                        <Plus size={16} className="text-muted-foreground" />
                    </button>
                    <button
                        onClick={isPinned ? onUnpin : onPin}
                        className="p-1.5 hover:bg-muted rounded transition-colors"
                        title={isPinned ? 'Unpin' : 'Pin to side'}
                    >
                        {isPinned ? (
                            <PanelRightClose size={16} className="text-muted-foreground" />
                        ) : (
                            <PanelRightOpen size={16} className="text-muted-foreground" />
                        )}
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-4">
                <h3 className="font-semibold text-xl mb-6">Where shall we start?</h3>

                {/* Suggestions */}
                <div className="space-y-1">
                    {suggestions.map((item, i) => (
                        <button
                            key={i}
                            className="w-full flex items-center gap-3 px-1 py-2.5 text-left text-sm hover:bg-muted rounded-lg transition-colors"
                        >
                            <item.icon size={18} className="text-muted-foreground" strokeWidth={1.5} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Input Area */}
            <div className="p-4 flex-shrink-0">
                <div className="border border-border rounded-xl p-3 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20 transition-all">
                    {/* Context tag row */}
                    <div className="flex items-center gap-2 mb-2">
                        <button className="w-8 h-8 flex items-center justify-center rounded-full border border-border hover:bg-muted transition-colors">
                            <AtSign size={14} className="text-muted-foreground" />
                        </button>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-muted rounded-lg text-sm">
                            <Briefcase size={12} className="text-muted-foreground" />
                            <span>IELTS with Datio</span>
                        </div>
                    </div>

                    {/* Input */}
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask anything..."
                        className="w-full text-sm bg-transparent focus:outline-none placeholder:text-muted-foreground"
                    />

                    {/* Bottom row */}
                    <div className="flex items-center gap-2 mt-3 relative">
                        <button className="p-1.5 hover:bg-muted rounded transition-colors">
                            <Paperclip size={16} className="text-muted-foreground" />
                        </button>
                        <button
                            onClick={() => setModeOpen(!modeOpen)}
                            className="p-1.5 hover:bg-muted rounded transition-colors"
                        >
                            <MessageSquare size={16} className="text-muted-foreground" />
                        </button>

                        {/* Chat Mode Popover */}
                        {modeOpen && (
                            <>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setModeOpen(false)}
                                />
                                <div className="absolute left-0 bottom-full mb-2 w-52 bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                    {chatModes.map((mode) => (
                                        <button
                                            key={mode.id}
                                            onClick={() => {
                                                setSelectedMode(mode);
                                                setModeOpen(false);
                                            }}
                                            className={`w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-muted transition-colors ${selectedMode.id === mode.id ? 'bg-muted' : ''
                                                }`}
                                        >
                                            <mode.icon size={14} className="text-muted-foreground" />
                                            <span>{mode.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
