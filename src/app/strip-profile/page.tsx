'use client';

import { Download } from 'lucide-react';
import FileUpload from '@/components/FileUpload';
import GeneratedFiles from '@/components/GeneratedFiles';
import GradientBanner from '@/components/GradientBanner';

const generatedFiles = {
    today: [
        { id: '1', name: 'Datio_Strip Profile (1).pptx', type: 'pptx' as const, isProcessing: true },
        { id: '2', name: 'Datio_Strip Profile.pptx', type: 'pptx' as const },
    ],
    last7Days: [],
    last30Days: [],
};

export default function StripProfilePage() {
    return (
        <div className="h-full overflow-y-auto relative">
            <GradientBanner />

            <div className="max-w-5xl mx-auto p-8">
                <h1 className="text-2xl font-semibold mb-8">Strip Profile</h1>

                <div className="flex gap-12">
                    {/* Workspace */}
                    <div className="flex-1 max-w-md">

                        {/* Selling company */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-2">
                                <label className="text-sm font-medium">Selling company</label>
                            </div>
                            <input
                                type="text"
                                placeholder="Enter company name"
                                className="w-full px-3 py-2 text-sm border-b border-border focus:outline-none focus:border-primary bg-transparent"
                            />
                        </div>

                        {/* Download template */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm font-medium">Download template</span>
                                <Download size={14} className="text-muted-foreground" />
                                <span className="text-sm">and fill in company names</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Only change the company name&apos;s values.<br />
                                Maximum 50 rows.
                            </p>
                        </div>

                        {/* Upload template */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-sm font-medium">Upload populated template</span>
                            </div>
                            <FileUpload />
                        </div>

                        {/* Enrich checkbox */}
                        <div className="mb-6 flex items-center gap-2">
                            <input type="checkbox" id="enrich" className="rounded border-border" />
                            <label htmlFor="enrich" className="text-sm">
                                Enrich company data with AI
                            </label>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between">
                            <button className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                                Generate strip profile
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
