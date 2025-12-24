'use client';

import { useState } from 'react';
import {
    MessageSquare,
    ChevronDown,
    FileText,
    Search,
    BarChart3,
    FileEdit,
    Send,
    Paperclip,
    ScrollText
} from 'lucide-react';

interface ChatMessage {
    id: string;
    type: 'user' | 'assistant';
    content: string;
}

const suggestions = [
    { icon: ScrollText, label: 'Generate a buyer list' },
    { icon: Search, label: 'Do a company research' },
    { icon: FileText, label: 'Do an industry research' },
    { icon: FileEdit, label: 'Draft discussion material' },
];

export default function ChatPanel() {
    const [message, setMessage] = useState('');
    const [selectedDeal, setSelectedDeal] = useState('IELTS with Datio');

    return (
        <div className="w-80 h-full border-l border-border flex flex-col bg-white">
            {/* Header */}
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">New chat</span>
                    <ChevronDown size={14} className="text-muted-foreground" />
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-muted rounded">
                        <Paperclip size={16} className="text-muted-foreground" />
                    </button>
                    <button className="p-1 hover:bg-muted rounded">
                        <MessageSquare size={16} className="text-muted-foreground" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
                <h3 className="font-medium text-base mb-4">Where shall we start?</h3>

                {/* Suggestions */}
                <div className="space-y-2 mb-6">
                    {suggestions.map((item, i) => (
                        <button
                            key={i}
                            className="w-full flex items-center gap-3 px-3 py-2 text-left text-sm hover:bg-muted rounded-lg transition-colors"
                        >
                            <item.icon size={16} className="text-muted-foreground" strokeWidth={1.5} />
                            <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Deal context */}
            <div className="px-4 pb-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <FileText size={12} />
                    <span>{selectedDeal}</span>
                </div>
            </div>

            {/* Input */}
            <div className="p-4 pt-2">
                <div className="relative">
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask anything..."
                        className="w-full px-3 py-2.5 pr-16 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <button className="p-1.5 hover:bg-muted rounded">
                            <Paperclip size={16} className="text-muted-foreground" />
                        </button>
                        <button className="p-1.5 hover:bg-muted rounded">
                            <Send size={16} className="text-muted-foreground" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
