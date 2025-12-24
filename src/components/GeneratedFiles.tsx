'use client';

import { Download, Pencil, Trash2, FileSpreadsheet, FileText } from 'lucide-react';

interface GeneratedFile {
    id: string;
    name: string;
    type: 'pptx' | 'xlsx' | 'pdf' | 'doc';
    isProcessing?: boolean;
}

interface GeneratedFilesProps {
    files: {
        today: GeneratedFile[];
        last7Days: GeneratedFile[];
        last30Days: GeneratedFile[];
    };
}

function FileIcon({ type }: { type: string }) {
    switch (type) {
        case 'xlsx':
            return <FileSpreadsheet size={16} className="text-green-600" />;
        case 'pptx':
            return <FileText size={16} className="text-orange-500" />;
        default:
            return <FileText size={16} className="text-muted-foreground" />;
    }
}

function FileItem({ file }: { file: GeneratedFile }) {
    return (
        <div className="group flex items-center justify-between py-1.5 px-2 hover:bg-muted rounded-md -mx-2">
            <div className="flex items-center gap-2">
                {file.isProcessing ? (
                    <div className="w-4 h-4 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
                ) : (
                    <FileIcon type={file.type} />
                )}
                <span className="text-sm">{file.name}</span>
            </div>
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
    );
}

function FileGroup({ title, files }: { title: string; files: GeneratedFile[] }) {
    if (files.length === 0) return null;

    return (
        <div className="mb-4">
            <h4 className="text-xs text-muted-foreground mb-2">{title}</h4>
            <div className="space-y-0.5">
                {files.map((file) => (
                    <FileItem key={file.id} file={file} />
                ))}
            </div>
        </div>
    );
}

export default function GeneratedFiles({ files }: GeneratedFilesProps) {
    return (
        <div className="w-72">
            <h3 className="font-medium mb-4">Generated Files</h3>
            <FileGroup title="Today" files={files.today} />
            <FileGroup title="Last 7 days" files={files.last7Days} />
            <FileGroup title="Last 30 days" files={files.last30Days} />
        </div>
    );
}
