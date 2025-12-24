'use client';

import { Upload } from 'lucide-react';

interface FileUploadProps {
    onFilesSelected?: (files: FileList) => void;
    className?: string;
}

export default function FileUpload({ onFilesSelected, className = '' }: FileUploadProps) {
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && onFilesSelected) {
            onFilesSelected(e.dataTransfer.files);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && onFilesSelected) {
            onFilesSelected(e.target.files);
        }
    };

    return (
        <div
            className={`border border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center gap-2 hover:border-muted-foreground transition-colors cursor-pointer ${className}`}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
        >
            <Upload size={20} className="text-muted-foreground" strokeWidth={1.5} />
            <p className="text-sm text-muted-foreground">
                Drag and drop or{' '}
                <label className="text-foreground font-medium cursor-pointer hover:underline">
                    Choose file
                    <input
                        type="file"
                        className="hidden"
                        multiple
                        onChange={handleChange}
                    />
                </label>
            </p>
        </div>
    );
}
