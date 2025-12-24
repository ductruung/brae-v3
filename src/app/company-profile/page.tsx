'use client';

import FileUpload from '@/components/FileUpload';
import GeneratedFiles from '@/components/GeneratedFiles';
import GradientBanner from '@/components/GradientBanner';

const generatedFiles = {
    today: [
        { id: '1', name: 'Datio_Profile (1).pptx', type: 'pptx' as const, isProcessing: true },
        { id: '2', name: 'Datio_Profile.pptx', type: 'pptx' as const },
    ],
    last7Days: [],
    last30Days: [],
};

export default function CompanyProfilePage() {
    return (
        <div className="h-full overflow-y-auto relative">
            <GradientBanner />

            <div className="max-w-5xl mx-auto p-8">
                <h1 className="text-2xl font-semibold mb-8">Company Profile</h1>

                <div className="flex gap-12">
                    {/* Workspace */}
                    <div className="flex-1 max-w-md">
                        <h2 className="font-medium mb-4">Workspace</h2>

                        {/* Company name */}
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                                <label className="text-sm font-medium">Company name</label>
                            </div>
                            <input
                                type="text"
                                placeholder="Enter company name"
                                className="w-full px-3 py-2 text-sm border-b border-border focus:outline-none focus:border-primary bg-transparent"
                            />
                        </div>

                        {/* Company website */}
                        <div className="mb-4">
                            <div className="flex items-center gap-2 mb-2">
                                <label className="text-sm font-medium">Company website</label>
                            </div>
                            <input
                                type="text"
                                placeholder="Enter company website"
                                className="w-full px-3 py-2 text-sm border-b border-border focus:outline-none focus:border-primary bg-transparent"
                            />
                        </div>

                        {/* Company headquarter */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-2">
                                <label className="text-sm font-medium">Company headquarter</label>
                            </div>
                            <input
                                type="text"
                                placeholder="Enter company website"
                                className="w-full px-3 py-2 text-sm border-b border-border focus:outline-none focus:border-primary bg-transparent"
                            />
                        </div>

                        {/* Additional instruction */}
                        <div className="mb-6">
                            <div className="flex items-center gap-2 mb-2">
                                <label className="text-sm font-medium">Additional instruction</label>
                            </div>
                            <textarea
                                placeholder="List the key sections that you want"
                                className="w-full h-24 px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30 resize-none"
                            />
                        </div>

                        {/* Context */}
                        <div className="mb-6">
                            <h3 className="text-sm font-medium mb-2">Context</h3>
                            <FileUpload />
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between">
                            <button className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                                Generate Company Profile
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
