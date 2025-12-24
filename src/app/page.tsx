import DealsSidebar from '@/components/deals/DealsSidebar';
import DealHeader from '@/components/deals/DealHeader';
import NotesSection from '@/components/deals/NotesSection';
import ContactsTable from '@/components/deals/ContactsTable';
import FilesSection from '@/components/deals/FilesSection';

export default function DealsPage() {
  return (
    <div className="flex h-full">
      {/* Deals Sidebar */}
      <DealsSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <DealHeader
            title="IELTS with Datio"
            status="Live"
            date="02-10-2025"
            folder="IELTS with Datio"
          />
          <NotesSection />
          <ContactsTable />
          <FilesSection />
        </div>
      </div>
    </div>
  );
}
