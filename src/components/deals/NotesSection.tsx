'use client';

import { useState, useRef, useEffect } from 'react';
import { Plus, Search, Pin, Trash2 } from 'lucide-react';

interface Note {
    id: string;
    title?: string;
    content: string;
    date: string;
    time: string;
    isPinned?: boolean;
}

const initialNotes: Note[] = [
    {
        id: '1',
        content: 'Đây là cái notes mà ku Vũ muốn pin lên lưu situation với cái next step khỉ gió hà bá gì đấy',
        date: '10-10-2025',
        time: '15:30',
        isPinned: true,
    },
    {
        id: '2',
        content: 'Đây là cái notes mà ku Vũ muốn pin lên lưu situation với cái next step khỉ gió hả bà gì đây. Them may cai nua mo phong mot cai not dai thiet la dai. Dai vai ca dai...',
        date: '10-01-2025',
        time: '15:30',
    },
    {
        id: '3',
        title: 'Note with Title',
        content: 'Đây là cái notes mà ku Vũ muốn pin lên lưu situation với cái next step khỉ gió hả bà gì đây. Them may cai nua mo phong mot cai not dai thiet la dai. Dai vai ca dai...',
        date: '10-01-2025',
        time: '15:30',
    },
];

interface NoteCardProps {
    note: Note;
    onTogglePin: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, title: string | undefined, content: string) => void;
}

function NoteCard({ note, onTogglePin, onDelete, onUpdate }: NoteCardProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(note.title || '');
    const [editContent, setEditContent] = useState(note.content);
    const [cardRect, setCardRect] = useState<DOMRect | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);
    const editCardRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleCardClick = () => {
        if (!isEditing && cardRef.current) {
            setCardRect(cardRef.current.getBoundingClientRect());
            setEditTitle(note.title || '');
            setEditContent(note.content);
            setIsEditing(true);
        }
    };

    const handleSave = () => {
        onUpdate(note.id, editTitle.trim() || undefined, editContent);
        setIsEditing(false);
    };

    useEffect(() => {
        if (isEditing && textareaRef.current) {
            textareaRef.current.focus();
            textareaRef.current.selectionStart = textareaRef.current.value.length;
        }
    }, [isEditing]);

    useEffect(() => {
        if (isEditing) {
            const handleClickOutside = (e: MouseEvent) => {
                if (editCardRef.current && !editCardRef.current.contains(e.target as Node)) {
                    handleSave();
                }
            };

            document.addEventListener('mousedown', handleClickOutside);
            return () => {
                document.removeEventListener('mousedown', handleClickOutside);
            };
        }
    }, [isEditing, editContent, editTitle]);

    return (
        <>
            {/* Regular card */}
            <div
                ref={cardRef}
                onClick={handleCardClick}
                className={`flex-shrink-0 w-64 p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-colors cursor-pointer ${isEditing ? 'invisible' : ''}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onTogglePin(note.id);
                            }}
                            className="hover:text-foreground transition-colors"
                        >
                            <Pin
                                size={14}
                                className={note.isPinned ? 'fill-foreground text-foreground' : ''}
                            />
                        </button>
                        <span>{note.date}</span>
                        <span>{note.time}</span>
                    </div>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(note.id);
                        }}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <Trash2 size={14} />
                    </button>
                </div>

                {/* Content */}
                {note.title && (
                    <h3 className="font-medium text-xs mb-1">{note.title}</h3>
                )}
                <p className="text-xs leading-relaxed line-clamp-4">
                    {note.content}
                </p>
            </div>

            {/* Floating edit card */}
            {isEditing && cardRect && (
                <>
                    <div className="fixed inset-0 bg-black/10 z-40" onClick={handleSave} />
                    <div
                        ref={editCardRef}
                        className="fixed z-50 bg-white border border-border rounded-lg shadow-xl p-4"
                        style={{
                            left: cardRect.left,
                            top: cardRect.top,
                            width: cardRect.width,
                            minHeight: cardRect.height + 100,
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <button
                                    onClick={() => onTogglePin(note.id)}
                                    className="hover:text-foreground transition-colors"
                                >
                                    <Pin
                                        size={14}
                                        className={note.isPinned ? 'fill-foreground text-foreground' : ''}
                                    />
                                </button>
                                <span>{note.date}</span>
                                <span>{note.time}</span>
                            </div>
                            <button
                                onClick={() => onDelete(note.id)}
                                className="text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>

                        {/* Editable title */}
                        <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            placeholder="Add title (optional)"
                            className="w-full text-xs font-medium mb-2 focus:outline-none border-b border-transparent focus:border-border pb-1"
                        />

                        {/* Editable content */}
                        <textarea
                            ref={textareaRef}
                            value={editContent}
                            onChange={(e) => setEditContent(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') {
                                    setEditTitle(note.title || '');
                                    setEditContent(note.content);
                                    setIsEditing(false);
                                }
                            }}
                            className="w-full text-xs leading-relaxed resize-none focus:outline-none min-h-[150px]"
                            placeholder="Write your note..."
                        />
                    </div>
                </>
            )}
        </>
    );
}

export default function NotesSection() {
    const [notes, setNotes] = useState(initialNotes);

    const handleTogglePin = (id: string) => {
        setNotes(prev => prev.map(note =>
            note.id === id ? { ...note, isPinned: !note.isPinned } : note
        ));
    };

    const handleDelete = (id: string) => {
        setNotes(prev => prev.filter(note => note.id !== id));
    };

    const handleUpdate = (id: string, title: string | undefined, content: string) => {
        setNotes(prev => prev.map(note =>
            note.id === id ? { ...note, title, content } : note
        ));
    };

    // Sort notes: pinned first, then by id
    const sortedNotes = [...notes].sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return 0;
    });

    return (
        <div className="px-6 py-4">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
                <h2 className="font-medium text-sm">Notes</h2>
                <button className="p-1 hover:bg-muted rounded transition-colors">
                    <Plus size={14} className="text-muted-foreground" />
                </button>
                <div className="relative flex-1 max-w-xs">
                    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search for note..."
                        className="w-full pl-8 pr-3 py-1 text-xs border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                </div>
            </div>

            {/* Notes grid */}
            <div className="flex gap-3 overflow-x-auto pb-2">
                {sortedNotes.map((note) => (
                    <NoteCard
                        key={note.id}
                        note={note}
                        onTogglePin={handleTogglePin}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                    />
                ))}
            </div>
        </div>
    );
}
