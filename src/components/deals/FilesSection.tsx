'use client';

import { useState } from 'react';
import {
    Search,
    Grid3X3,
    List,
    FolderOpen,
    ChevronRight,
    Upload,
    FolderPlus,
    Pencil,
    Move,
    Download,
    Trash2,
    MoreVertical,
    FileText,
} from 'lucide-react';

interface FileItem {
    id: string;
    name: string;
    type: 'folder' | 'pdf' | 'doc' | 'other';
    modified?: string;
    added?: string;
    size?: string;
}

const files: FileItem[] = [
    { id: '1', name: 'Miscellaneous', type: 'folder', modified: '18-12-2025 17:00', added: '18-12-2025 19:00' },
    { id: '2', name: 'Datio_Company_Overview.pdf', type: 'pdf', modified: '18-12-2025 17:00', added: '18-12-2025 19:00', size: '2.4 MB' },
    { id: '3', name: 'Datio_Financial_Statements_2024.pdf', type: 'pdf', modified: '18-12-2025 17:00', added: '18-12-2025 19:00', size: '4.8 MB' },
    { id: '4', name: 'Datio_Legal_Disputes_Summary.pdf', type: 'pdf', modified: '18-12-2025 17:00', added: '18-12-2025 19:00', size: '4.8 MB' },
    { id: '5', name: 'Datio_Forecast_and_Business_Plan.pdf', type: 'pdf', modified: '18-12-2025 17:00', added: '18-12-2025 19:00', size: '5.2 MB' },
];

export default function FilesSection() {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <div className="px-6 py-4">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
                <h2 className="font-medium text-sm">Files</h2>
                <div className="relative flex-1 max-w-xs">
                    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search for file or folder..."
                        className="w-full pl-8 pr-3 py-1 text-xs border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                </div>
            </div>

            {/* Breadcrumb and actions */}
            <div className="flex items-center mb-3">
                <div className="flex items-center gap-1 text-sm">
                    <FolderOpen size={14} className="text-muted-foreground" />
                    <span>IELTS with Datio</span>
                    <ChevronRight size={14} className="text-muted-foreground" />
                    <span>Datio Docs</span>
                    <div className="relative">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="p-1 hover:bg-muted rounded ml-1"
                        >
                            <MoreVertical size={14} className="text-muted-foreground" />
                        </button>

                        {showMenu && (
                            <div className="absolute left-0 top-full mt-1 w-40 bg-white border border-border rounded-lg shadow-lg py-1 z-10">
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted">
                                    <Upload size={14} /> Upload file
                                </button>
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted">
                                    <FolderPlus size={14} /> Upload folder
                                </button>
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted">
                                    <FolderPlus size={14} /> Create folder
                                </button>
                                <div className="border-t border-border my-1" />
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted">
                                    <Pencil size={14} /> Rename
                                </button>
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted">
                                    <Move size={14} /> Move
                                </button>
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted">
                                    <Download size={14} /> Download
                                </button>
                                <div className="border-t border-border my-1" />
                                <button className="w-full flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-muted text-red-600">
                                    <Trash2 size={14} /> Delete
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Files table */}
            <div className="overflow-x-auto">
                <table className="w-full text-xs">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Name</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Date modified</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Date added</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">File size</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {files.map((file) => (
                            <tr key={file.id} className="hover:bg-muted/30 group">
                                <td className="py-2 px-2">
                                    <div className="flex items-center gap-2">
                                        {file.type === 'folder' ? (
                                            <FolderOpen size={14} className="text-muted-foreground" />
                                        ) : (
                                            <FileText size={14} className="text-red-500" />
                                        )}
                                        <span>{file.name}</span>
                                    </div>
                                </td>
                                <td className="py-2 px-2 text-muted-foreground">{file.modified}</td>
                                <td className="py-2 px-2 text-muted-foreground">{file.added}</td>
                                <td className="py-2 px-2 text-muted-foreground">{file.size || '-'}</td>
                                <td className="py-2 px-2">
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1 hover:bg-border rounded">
                                            <Move size={12} className="text-muted-foreground" />
                                        </button>
                                        <button className="p-1 hover:bg-border rounded">
                                            <Download size={12} className="text-muted-foreground" />
                                        </button>
                                        <button className="p-1 hover:bg-border rounded">
                                            <Pencil size={12} className="text-muted-foreground" />
                                        </button>
                                        <button className="p-1 hover:bg-border rounded">
                                            <Trash2 size={12} className="text-muted-foreground" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
