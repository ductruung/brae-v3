'use client';

import { FileText, X } from 'lucide-react';
import FileUpload from '@/components/FileUpload';
import GeneratedFiles from '@/components/GeneratedFiles';
import GradientBanner from '@/components/GradientBanner';

const generatedFiles = {
    today: [
        { id: '1', name: 'Table.xlsx', type: 'xlsx' as const, isProcessing: true },
        { id: '2', name: 'Table (1).xlsx', type: 'xlsx' as const },
    ],
    last7Days: [],
    last30Days: [],
};

const uploadedFiles = [
    { id: '1', name: 'Datio_Company_Overview.pdf' },
    { id: '2', name: 'Datio_Industry.pdf' },
    { id: '3', name: 'Datio_Industry (1).pdf' },
];

export default function ExtractTablesPage() {
    return (
        <div className="h-full overflow-y-auto relative">
            <GradientBanner />

            <div className="max-w-5xl mx-auto p-8">
                <h1 className="text-2xl font-semibold mb-8">Extract Tables from PDFs</h1>

                <div className="flex gap-12">
                    {/* Workspace */}
                    <div className="flex-1 max-w-md">
                        <h2 className="font-medium mb-1">Workspace</h2>
                        <p className="text-sm text-muted-foreground mb-4">Files (3)</p>

                        {/* File upload */}
                        <div className="mb-4">
                            <FileUpload />
                        </div>

                        {/* Uploaded files list */}
                        <div className="space-y-2 mb-6">
                            {uploadedFiles.map((file) => (
                                <div
                                    key={file.id}
                                    className="flex items-center gap-2 py-1"
                                >
                                    <FileText size={14} className="text-red-500 flex-shrink-0" />
                                    <span className="text-sm truncate">{file.name}</span>
                                    <button className="ml-auto p-1 hover:bg-muted rounded">
                                        <X size={12} className="text-muted-foreground" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                                <span className="text-xs">⊞</span>
                                Extract Tables
                            </button>
                            <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                                Clear all
                            </button>
                        </div>
                    </div>

                    {/* Generated Files */}
                    <GeneratedFiles files={generatedFiles} />
                </div>
            </div>
        </div>
    );
}
