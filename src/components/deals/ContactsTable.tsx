'use client';

import { useState } from 'react';
import { Plus, Download, Search, Filter, Square, Check, Trash2 } from 'lucide-react';
import ContactSlideOver from './ContactSlideOver';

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

const allStatuses: Contact['status'][] = ['Live', 'Follow Up', 'Drafted', 'Cold Mail', 'Dropped', 'Not Created'];

const contacts: Contact[] = [
    {
        id: '1',
        company: 'Brae',
        name: 'Tuan',
        email: 'tuan@withbrae.com',
        status: 'Live',
        coldMail: '18-12-2025',
        followUp1: '19-12-2025',
        followUp2: '20-12-2025',
        followUp3: '23-12-2025',
        followUp4: '26-12-2025',
    },
    {
        id: '2',
        company: 'Brae',
        name: 'Trung',
        email: 'trung@withbrae.com',
        status: 'Follow Up',
        coldMail: '18-12-2025',
        followUp1: '19-12-2025',
        followUp3: '23-12-2025',
    },
    {
        id: '3',
        company: 'Brae',
        name: 'Khoi',
        email: 'khoi@withbrae.com',
        status: 'Not Created',
    },
    {
        id: '4',
        company: 'Brae',
        name: 'Tuan',
        email: 'tuan@withbrae.com',
        status: 'Drafted',
        coldMail: '18-12-2025',
        followUp1: '19-12-2025',
        followUp3: '23-12-2025',
    },
    {
        id: '5',
        company: 'Brae',
        name: 'Trung',
        email: 'trung@withbrae.com',
        status: 'Cold Mail',
        coldMail: '18-12-2025',
        followUp1: '19-12-2025',
        followUp2: '20-12-2025',
        followUp3: '23-12-2025',
    },
    {
        id: '6',
        company: 'Brae',
        name: 'Khoi',
        email: 'khoi@withbrae.com',
        status: 'Dropped',
        coldMail: '18-12-2025',
        followUp1: '19-12-2025',
        followUp2: '20-12-2025',
        followUp3: '23-12-2025',
        followUp4: '26-12-2025',
    },
];

function StatusBadge({ status }: { status: Contact['status'] }) {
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

export default function ContactsTable() {
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
    const [slideOverOpen, setSlideOverOpen] = useState(false);
    const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
    const [selectedStatuses, setSelectedStatuses] = useState<Contact['status'][]>([]);

    const handleContactClick = (contact: Contact) => {
        setSelectedContact(contact);
        setSlideOverOpen(true);
    };

    const handleCloseSlideOver = () => {
        setSlideOverOpen(false);
        setSelectedContact(null);
    };

    const toggleStatus = (status: Contact['status']) => {
        setSelectedStatuses(prev =>
            prev.includes(status)
                ? prev.filter(s => s !== status)
                : [...prev, status]
        );
    };

    const filteredContacts = selectedStatuses.length === 0
        ? contacts
        : contacts.filter(contact => selectedStatuses.includes(contact.status));

    const currentIndex = selectedContact
        ? filteredContacts.findIndex(c => c.id === selectedContact.id)
        : -1;

    const handlePreviousContact = () => {
        if (currentIndex > 0) {
            setSelectedContact(filteredContacts[currentIndex - 1]);
        }
    };

    const handleNextContact = () => {
        if (currentIndex < filteredContacts.length - 1) {
            setSelectedContact(filteredContacts[currentIndex + 1]);
        }
    };

    return (
        <div className="px-6 py-4">
            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
                <h2 className="font-medium text-sm">Contacts</h2>
                <button className="p-1 hover:bg-muted rounded transition-colors">
                    <Plus size={14} className="text-muted-foreground" />
                </button>
                <button className="p-1 hover:bg-muted rounded transition-colors">
                    <Download size={14} className="text-muted-foreground" />
                </button>
                <div className="relative flex-1 max-w-xs">
                    <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search for contact..."
                        className="w-full pl-8 pr-3 py-1 text-xs border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/30"
                    />
                </div>
                {/* Filter button with dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setFilterDropdownOpen(!filterDropdownOpen)}
                        className={`p-1 hover:bg-muted rounded transition-colors ${selectedStatuses.length > 0 ? 'bg-muted' : ''}`}
                    >
                        <Filter size={14} className={selectedStatuses.length > 0 ? 'text-foreground' : 'text-muted-foreground'} />
                    </button>

                    {filterDropdownOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-40"
                                onClick={() => setFilterDropdownOpen(false)}
                            />
                            <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-border rounded-lg shadow-lg py-1 z-50">
                                <div className="px-3 py-1.5 text-xs font-medium text-muted-foreground border-b border-border">
                                    Filter by Status
                                </div>
                                {allStatuses.map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => toggleStatus(status)}
                                        className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-muted transition-colors text-left"
                                    >
                                        <div className={`w-4 h-4 border rounded flex items-center justify-center ${selectedStatuses.includes(status) ? 'bg-foreground border-foreground' : 'border-border'}`}>
                                            {selectedStatuses.includes(status) && (
                                                <Check size={10} className="text-background" />
                                            )}
                                        </div>
                                        {status}
                                    </button>
                                ))}
                                {selectedStatuses.length > 0 && (
                                    <>
                                        <div className="border-t border-border my-1" />
                                        <button
                                            onClick={() => setSelectedStatuses([])}
                                            className="w-full px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted transition-colors text-left"
                                        >
                                            Clear all
                                        </button>
                                    </>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-xs">
                    <thead>
                        <tr className="border-b border-border">
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Company</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Name</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Email</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Status</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Cold Mail</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Follow Up 1</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Follow Up 2</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Follow Up 3</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">Follow Up 4</th>
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredContacts.map((contact) => (
                            <tr
                                key={contact.id}
                                className={`hover:bg-muted/30 cursor-pointer group ${selectedContact?.id === contact.id && slideOverOpen ? '' : ''}`}
                                style={selectedContact?.id === contact.id && slideOverOpen ? { backgroundColor: '#F2F7FF' } : undefined}
                                onClick={() => handleContactClick(contact)}
                            >
                                <td className="py-2 px-2">{contact.company}</td>
                                <td className="py-2 px-2">{contact.name}</td>
                                <td className="py-2 px-2 text-muted-foreground">{contact.email}</td>
                                <td className="py-2 px-2">
                                    <StatusBadge status={contact.status} />
                                </td>
                                <td className="py-2 px-2">
                                    {contact.coldMail && (
                                        <div className="flex items-center gap-1">
                                            <Square size={10} className="text-muted-foreground" />
                                            <span>{contact.coldMail}</span>
                                        </div>
                                    )}
                                </td>
                                <td className="py-2 px-2">
                                    {contact.followUp1 && (
                                        <div className="flex items-center gap-1">
                                            <Square size={10} className="text-muted-foreground" />
                                            <span>{contact.followUp1}</span>
                                        </div>
                                    )}
                                </td>
                                <td className="py-2 px-2">
                                    {contact.followUp2 && (
                                        <div className="flex items-center gap-1">
                                            <Square size={10} className="text-muted-foreground" />
                                            <span>{contact.followUp2}</span>
                                        </div>
                                    )}
                                </td>
                                <td className="py-2 px-2">
                                    {contact.followUp3 && (
                                        <div className="flex items-center gap-1">
                                            <Square size={10} className="text-muted-foreground" />
                                            <span>{contact.followUp3}</span>
                                        </div>
                                    )}
                                </td>
                                <td className="py-2 px-2">
                                    {contact.followUp4 && (
                                        <div className="flex items-center gap-1">
                                            <Square size={10} className="text-muted-foreground" />
                                            <span>{contact.followUp4}</span>
                                        </div>
                                    )}
                                </td>
                                <td className="py-2 px-2">
                                    <button
                                        className="p-1 hover:bg-border rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Trash2 size={12} className="text-muted-foreground" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Slide Over */}
            <ContactSlideOver
                contact={selectedContact}
                isOpen={slideOverOpen}
                onClose={handleCloseSlideOver}
                onPrevious={handlePreviousContact}
                onNext={handleNextContact}
                hasPrevious={currentIndex > 0}
                hasNext={currentIndex < filteredContacts.length - 1}
            />
        </div>
    );
}
