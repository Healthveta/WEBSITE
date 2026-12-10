import { ArrowRight, MessageSquare } from 'lucide-react';
import { getPageHref, PageId } from '../data/healthvetaData';

interface FloatingQuickActionProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function FloatingQuickAction({ activePage, onNavigate }: FloatingQuickActionProps) {
  if (activePage === 'contact') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href={getPageHref('contact')}
        onClick={(e) => {
          e.preventDefault();
          onNavigate('contact');
        }}
        aria-label="Quick Contact — Go to Contact Us page"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1D63ED] hover:bg-[#154BB8] text-white text-xs sm:text-sm font-semibold shadow-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer border border-white/20"
      >
        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">Quick Contact</span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
