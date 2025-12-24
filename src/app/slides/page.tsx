'use client';

import { useState } from 'react';
import { Search, Filter, Download, ChevronDown, Upload } from 'lucide-react';
import FileUpload from '@/components/FileUpload';
import GeneratedFiles from '@/components/GeneratedFiles';
import GradientBanner from '@/components/GradientBanner';

const generatedFiles = {
    today: [
        { id: '1', name: 'Datio_Management Slide (1).pptx', type: 'pptx' as const, isProcessing: true },
        { id: '2', name: 'Datio_DM.pptx', type: 'pptx' as const },
    ],
    last7Days: [],
    last30Days: [],
};

const libraryItems = [
    { id: '1', name: 'Slide 1', type: 'slide' },
    { id: '2', name: 'Slide 2', type: 'slide' },
    { id: '3', name: 'Deck 1', type: 'deck' },
];

const existingDecks = [
    { id: '1', name: 'Deck 1' },
    { id: '2', name: 'Deck 2' },
    { id: '3', name: 'Management Presentation' },
    { id: '4', name: 'Sales Pitch Deck' },
];

export default function SlidesPage() {
    const [activeTab, setActiveTab] = useState<'template' | 'content' | 'library'>('template');
    const [deckDropdownOpen, setDeckDropdownOpen] = useState(false);
    const [selectedDeck, setSelectedDeck] = useState<string | null>(null);

    return (
        <div className="h-full overflow-y-auto relative">
            <GradientBanner />

            <div className="max-w-5xl mx-auto p-8">
                <h1 className="text-2xl font-semibold mb-6">Slides</h1>

                {/* Tabs */}
                <div className="flex gap-6 mb-8 border-b border-border">
                    <button
                        onClick={() => setActiveTab('template')}
                        className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'template'
                            ? 'text-foreground border-b-2 border-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        Deck template creation
                    </button>
                    <button
                        onClick={() => setActiveTab('content')}
                        className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'content'
                            ? 'text-foreground border-b-2 border-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        Fill deck with content
                    </button>
                    <button
                        onClick={() => setActiveTab('library')}
                        className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'library'
                            ? 'text-foreground border-b-2 border-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        Library
                    </button>
                </div>

                <div className="flex gap-12">
                    {/* Workspace */}
                    <div className="flex-1 max-w-md">
                        {activeTab === 'template' ? (
                            <>
                                {/* Prompt */}
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium mb-2">Prompt</h3>
                                    <textarea
                                        placeholder="List the key sections that you want"
                                        className="w-full h-32 px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30 resize-none"
                                    />
                                </div>

                                {/* Context */}
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium mb-2">Context</h3>
                                    <FileUpload />
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-between mb-8">
                                    <button className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                                        Generate deck template
                                    </button>
                                    <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                        Clear all
                                    </button>
                                </div>
                            </>
                        ) : activeTab === 'content' ? (
                            <>
                                {/* Deck Selection */}
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium mb-2">Select deck</h3>
                                    <div className="relative">
                                        <button
                                            onClick={() => setDeckDropdownOpen(!deckDropdownOpen)}
                                            className="w-full flex items-center justify-between px-3 py-2 text-sm border border-border rounded-lg hover:border-muted-foreground transition-colors"
                                        >
                                            <span className={selectedDeck ? 'text-foreground' : 'text-muted-foreground'}>
                                                {selectedDeck || 'Select a deck...'}
                                            </span>
                                            <ChevronDown size={14} className="text-muted-foreground" />
                                        </button>

                                        {deckDropdownOpen && (
                                            <>
                                                <div
                                                    className="fixed inset-0 z-40"
                                                    onClick={() => setDeckDropdownOpen(false)}
                                                />
                                                <div className="absolute left-0 top-full mt-1 w-full bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                                    {existingDecks.map((deck) => (
                                                        <button
                                                            key={deck.id}
                                                            onClick={() => {
                                                                setSelectedDeck(deck.name);
                                                                setDeckDropdownOpen(false);
                                                            }}
                                                            className="w-full flex items-center px-3 py-2 text-sm hover:bg-muted transition-colors text-left"
                                                        >
                                                            {deck.name}
                                                        </button>
                                                    ))}
                                                    <div className="border-t border-border my-1" />
                                                    <button
                                                        onClick={() => {
                                                            setSelectedDeck(null);
                                                            setDeckDropdownOpen(false);
                                                        }}
                                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors text-left text-muted-foreground"
                                                    >
                                                        <Upload size={14} />
                                                        Upload a deck
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Prompt */}
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium mb-2">Content prompt</h3>
                                    <textarea
                                        placeholder="Describe the content you want to add"
                                        className="w-full h-32 px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30 resize-none"
                                    />
                                </div>

                                {/* Context */}
                                <div className="mb-6">
                                    <h3 className="text-sm font-medium mb-2">Context</h3>
                                    <FileUpload />
                                </div>

                                {/* Actions */}
                                <div className="flex items-center justify-between mb-8">
                                    <button className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                                        Fill deck with content
                                    </button>
                                    <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                        Clear all
                                    </button>
                                </div>
                            </>
                        ) : (
                            /* Library Tab Content */
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="relative flex-1">
                                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                        <input
                                            type="text"
                                            placeholder="Search for slides or decks..."
                                            className="w-full pl-10 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30"
                                        />
                                    </div>
                                    <button className="p-2 border border-border rounded-lg hover:bg-muted transition-colors">
                                        <Upload size={16} className="text-muted-foreground" />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-4">
                                    {libraryItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="w-28 flex-shrink-0"
                                        >
                                            <div className="aspect-[4/3] border border-border rounded-lg mb-1 hover:border-muted-foreground transition-colors cursor-pointer" />
                                            <span className="text-xs">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Generated Files - only show for template and content tabs */}
                    {activeTab !== 'library' && <GeneratedFiles files={generatedFiles} />}
                </div>
            </div>
        </div>
    );
}
