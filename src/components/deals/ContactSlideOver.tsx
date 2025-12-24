'use client';

import { useState } from 'react';
import {
    X,
    Mail,
    CheckCircle,
    XCircle,
    ChevronRight,
    ChevronUp,
    ChevronDown,
    Calendar,
    Clock,
    Send,
    Bold,
    Italic,
    Underline,
    List,
    Paperclip,
} from 'lucide-react';

interface Contact {
    id: string;
    company: string;
    name: string;
    email: string;
    status: 'Live' | 'Follow Up' | 'Drafted' | 'Cold Mail' | 'Dropped' | 'Not Created';
    coldMail?: string;
    followUp1?: string;
    followUp2?: string;
    followUp3?: string;
    followUp4?: string;
}

interface MailItem {
    id: string;
    type: 'Cold Mail' | 'Follow Up 1' | 'Follow Up 2' | 'Follow Up 3' | 'Follow Up 4';
    subject: string;
    status: 'Sent' | 'Scheduled' | 'Draft' | 'Not Created';
    scheduledDate?: string;
    sentDate?: string;
    body?: string;
}

interface ContactSlideOverProps {
    contact: Contact | null;
    isOpen: boolean;
    onClose: () => void;
    onPrevious?: () => void;
    onNext?: () => void;
    hasPrevious?: boolean;
    hasNext?: boolean;
}

// Mock mail data based on contact
function getMailsForContact(contact: Contact): MailItem[] {
    const mails: MailItem[] = [];

    if (contact.coldMail) {
        mails.push({
            id: '1',
            type: 'Cold Mail',
            subject: `Introduction to ${contact.company} - Partnership Opportunity`,
            status: 'Sent',
            sentDate: contact.coldMail,
            body: 'Dear Team,\n\nI hope this email finds you well. I wanted to reach out regarding a potential partnership opportunity...',
        });
    }

    if (contact.followUp1) {
        mails.push({
            id: '2',
            type: 'Follow Up 1',
            subject: `Following up on our previous email`,
            status: 'Scheduled',
            scheduledDate: contact.followUp1,
            body: 'Hi,\n\nI wanted to follow up on my previous email regarding...',
        });
    }

    if (contact.followUp2) {
        mails.push({
            id: '3',
            type: 'Follow Up 2',
            subject: `Quick check-in regarding ${contact.company}`,
            status: 'Draft',
            scheduledDate: contact.followUp2,
            body: '',
        });
    }

    if (contact.followUp3) {
        mails.push({
            id: '4',
            type: 'Follow Up 3',
            subject: `Last follow up - ${contact.company} partnership`,
            status: 'Not Created',
            scheduledDate: contact.followUp3,
            body: '',
        });
    }

    if (contact.followUp4) {
        mails.push({
            id: '5',
            type: 'Follow Up 4',
            subject: `Final outreach attempt`,
            status: 'Not Created',
            scheduledDate: contact.followUp4,
            body: '',
        });
    }

    return mails;
}

function MailStatusBadge({ status }: { status: MailItem['status'] }) {
    const statusConfig: Record<MailItem['status'], { className: string; label: string }> = {
        'Sent': { className: 'bg-green-100 text-green-700', label: 'Sent' },
        'Scheduled': { className: 'bg-blue-100 text-blue-700', label: 'Scheduled' },
        'Draft': { className: 'bg-gray-100 text-gray-700', label: 'Draft' },
        'Not Created': { className: 'bg-orange-100 text-orange-700', label: 'Not Created' },
    };

    const config = statusConfig[status];

    return (
        <span className={`text-xs px-2 py-0.5 rounded-full ${config.className}`}>
            {config.label}
        </span>
    );
}

function ContactStatusBadge({ status }: { status: Contact['status'] }) {
    const statusClasses: Record<Contact['status'], string> = {
        'Live': 'badge-live',
        'Follow Up': 'badge-follow-up',
        'Drafted': 'badge-drafted',
        'Cold Mail': 'badge-cold-mail',
        'Dropped': 'badge-dropped',
        'Not Created': 'text-muted-foreground text-xs',
    };

    if (status === 'Not Created') {
        return <span className={statusClasses[status]}>{status}</span>;
    }

    return <span className={`badge ${statusClasses[status]}`}>{status}</span>;
}

// Mail Editor Overlay Component
function MailEditorOverlay({
    mail,
    isOpen,
    onClose,
    onPrevious,
    onNext,
    hasPrevious,
    hasNext,
}: {
    mail: MailItem | null;
    isOpen: boolean;
    onClose: () => void;
    onPrevious: () => void;
    onNext: () => void;
    hasPrevious: boolean;
    hasNext: boolean;
}) {
    const [subject, setSubject] = useState(mail?.subject || '');
    const [body, setBody] = useState(mail?.body || '');
    const [scheduleDate, setScheduleDate] = useState('');
    const [scheduleTime, setScheduleTime] = useState('');
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, 200);
    };

    if (!isOpen || !mail) return null;

    return (
        <div
            className={`absolute bottom-0 left-0 right-0 bg-white border-t border-border shadow-2xl z-40 ${isClosing ? 'animate-slide-down' : 'animate-slide-up'}`}
            style={{ top: '0' }}
        >
            {/* Header */}
            <div className="px-6 py-3 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold">{mail.type}</h3>
                    <MailStatusBadge status={mail.status} />
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={onPrevious}
                        disabled={!hasPrevious}
                        className="p-1 hover:bg-muted rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <ChevronUp size={16} className="text-muted-foreground" />
                    </button>
                    <button
                        onClick={onNext}
                        disabled={!hasNext}
                        className="p-1 hover:bg-muted rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                        <ChevronDown size={16} className="text-muted-foreground" />
                    </button>
                    <button
                        onClick={handleClose}
                        className="p-1 hover:bg-muted rounded-lg transition-colors ml-2"
                    >
                        <X size={16} className="text-muted-foreground" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6" style={{ height: 'calc(100% - 52px)' }}>
                {/* Subject */}
                <div className="mb-4">
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Subject</label>
                    <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30"
                        placeholder="Enter email subject..."
                    />
                </div>

                {/* Body */}
                <div className="mb-4">
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Body</label>
                    {/* Formatting toolbar */}
                    <div className="flex items-center gap-1 mb-2 p-1 border border-border rounded-t-lg border-b-0 bg-muted/30">
                        <button className="p-1.5 hover:bg-muted rounded transition-colors">
                            <Bold size={14} className="text-muted-foreground" />
                        </button>
                        <button className="p-1.5 hover:bg-muted rounded transition-colors">
                            <Italic size={14} className="text-muted-foreground" />
                        </button>
                        <button className="p-1.5 hover:bg-muted rounded transition-colors">
                            <Underline size={14} className="text-muted-foreground" />
                        </button>
                        <div className="w-px h-4 bg-border mx-1" />
                        <button className="p-1.5 hover:bg-muted rounded transition-colors">
                            <List size={14} className="text-muted-foreground" />
                        </button>
                    </div>
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        className="w-full h-32 px-3 py-2 text-sm border border-border rounded-b-lg focus:outline-none focus:ring-1 focus:ring-primary/30 resize-none"
                        placeholder="Write your email content..."
                    />
                </div>

                {/* Attachments */}
                <div className="mb-4">
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Attachments</label>
                    <button className="flex items-center gap-2 px-3 py-2 text-sm border border-dashed border-border rounded-lg hover:bg-muted/30 transition-colors text-muted-foreground w-full">
                        <Paperclip size={14} />
                        Add files...
                    </button>
                </div>

                {/* Schedule */}
                <div className="mb-6">
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Schedule</label>
                    <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                            <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="date"
                                value={scheduleDate}
                                onChange={(e) => setScheduleDate(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30"
                            />
                        </div>
                        <div className="relative flex-1">
                            <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="time"
                                value={scheduleTime}
                                onChange={(e) => setScheduleTime(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/30"
                            />
                        </div>
                    </div>
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-2">
                    <button className="flex-1 px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                        Save
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                        <Send size={14} />
                        Send Now
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function ContactSlideOver({ contact, isOpen, onClose, onPrevious, onNext, hasPrevious, hasNext }: ContactSlideOverProps) {
    const [selectedMailType, setSelectedMailType] = useState<MailItem['type'] | null>(null);
    const [mailEditorOpen, setMailEditorOpen] = useState(false);

    if (!isOpen || !contact) return null;

    const mails = getMailsForContact(contact);

    // Find the mail by type (for when switching contacts)
    const selectedMail = selectedMailType
        ? mails.find(m => m.type === selectedMailType) || null
        : null;

    const handleMailClick = (mail: MailItem) => {
        setSelectedMailType(mail.type);
        setMailEditorOpen(true);
    };

    const handleCloseMailEditor = () => {
        setMailEditorOpen(false);
        setSelectedMailType(null);
    };

    const currentMailIndex = selectedMail
        ? mails.findIndex(m => m.type === selectedMail.type)
        : -1;

    const handlePreviousMail = () => {
        if (currentMailIndex > 0) {
            setSelectedMailType(mails[currentMailIndex - 1].type);
        }
    };

    const handleNextMail = () => {
        if (currentMailIndex < mails.length - 1) {
            setSelectedMailType(mails[currentMailIndex + 1].type);
        }
    };

    return (
        <>
            {/* Slide Over Panel - positioned below navbar, no backdrop */}
            <div className="fixed top-12 right-0 h-[calc(100vh-48px)] w-[480px] bg-white border-l border-border shadow-xl z-30 flex flex-col animate-slide-in">
                {/* Header */}
                <div className="px-6 py-4 border-b border-border flex items-start justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h2 className="text-lg font-semibold">{contact.name}</h2>
                            <ContactStatusBadge status={contact.status} />
                        </div>
                        <p className="text-sm text-muted-foreground">{contact.email}</p>
                        <p className="text-sm text-muted-foreground">{contact.company}</p>
                    </div>
                    <div className="flex items-center gap-1">
                        <button
                            onClick={onPrevious}
                            disabled={!hasPrevious}
                            className="p-1 hover:bg-muted rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronUp size={16} className="text-muted-foreground" />
                        </button>
                        <button
                            onClick={onNext}
                            disabled={!hasNext}
                            className="p-1 hover:bg-muted rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronDown size={16} className="text-muted-foreground" />
                        </button>
                        <button
                            onClick={onClose}
                            className="p-1.5 hover:bg-muted rounded-lg transition-colors ml-1"
                        >
                            <X size={18} className="text-muted-foreground" />
                        </button>
                    </div>
                </div>

                {/* CTAs */}
                <div className="px-6 py-4 border-b border-border flex items-center gap-2">
                    <button className="px-4 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                        Generate Mails
                    </button>
                    <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                        Mark as Responded
                    </button>
                    <button className="px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                        Mark as Dropped
                    </button>
                </div>

                {/* Mails List */}
                <div className={`flex-1 relative ${mailEditorOpen ? 'overflow-hidden' : 'overflow-y-auto'}`}>
                    <div className="px-6 py-4">
                        <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
                            <Mail size={14} />
                            Mails ({mails.length})
                        </h3>

                        {mails.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground text-sm">
                                No mails created yet. Click &quot;Generate Mails&quot; to get started.
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {mails.map((mail) => (
                                    <div
                                        key={mail.id}
                                        onClick={() => handleMailClick(mail)}
                                        className="p-4 border border-border rounded-lg hover:border-muted-foreground/50 transition-colors cursor-pointer group"
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-medium text-muted-foreground">{mail.type}</span>
                                                <MailStatusBadge status={mail.status} />
                                            </div>
                                            <ChevronRight size={14} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                        <h4 className="text-sm font-medium mb-2 line-clamp-1">{mail.subject}</h4>
                                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                            {mail.sentDate && (
                                                <div className="flex items-center gap-1">
                                                    <Send size={10} />
                                                    <span>Sent {mail.sentDate}</span>
                                                </div>
                                            )}
                                            {mail.scheduledDate && mail.status !== 'Sent' && (
                                                <div className="flex items-center gap-1">
                                                    <Calendar size={10} />
                                                    <span>Scheduled {mail.scheduledDate}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Mail Editor Overlay */}
                    <MailEditorOverlay
                        mail={selectedMail}
                        isOpen={mailEditorOpen}
                        onClose={handleCloseMailEditor}
                        onPrevious={handlePreviousMail}
                        onNext={handleNextMail}
                        hasPrevious={currentMailIndex > 0}
                        hasNext={currentMailIndex < mails.length - 1}
                    />
                </div>
            </div>
        </>
    );
}
