import { ArrowRight, MessageSquare } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { getPageHref, PageId } from '../data/healthvetaData';

interface FloatingQuickActionProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function FloatingQuickAction({ activePage, onNavigate }: FloatingQuickActionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hideOnMobile, setHideOnMobile] = useState(false);

  useEffect(() => {
    if (activePage === 'contact') {
      setHideOnMobile(false);
      return;
    }

    let rafId = 0;

    const evaluateOverlap = () => {
      rafId = 0;
      if (window.innerWidth >= 640) {
        setHideOnMobile(false);
        return;
      }

      const pillEl = containerRef.current;
      if (!pillEl) return;
      const pillRect = pillEl.getBoundingClientRect();

      // Hide when the footer enters the viewport on mobile so footer text/links are never covered
      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        if (footerRect.top <= window.innerHeight) {
          setHideOnMobile(true);
          return;
        }
      }

      // Hide when any CTA button or interactive control inside <main> sits behind the floating button
      const padding = 8;
      const controls = document.querySelectorAll<HTMLElement>('main a, main button');
      for (const el of controls) {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        const overlaps =
          rect.right >= pillRect.left - padding &&
          rect.left <= pillRect.right + padding &&
          rect.bottom >= pillRect.top - padding &&
          rect.top <= pillRect.bottom + padding;
        if (overlaps) {
          setHideOnMobile(true);
          return;
        }
      }

      setHideOnMobile(false);
    };

    const scheduleEvaluate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluateOverlap);
    };

    scheduleEvaluate();
    const settleTimer = window.setTimeout(scheduleEvaluate, 220);
    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate);

    return () => {
      window.clearTimeout(settleTimer);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, [activePage]);

  if (activePage === 'contact') {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-150 ${
        hideOnMobile
          ? 'opacity-0 pointer-events-none translate-y-2 sm:opacity-100 sm:pointer-events-auto sm:translate-y-0'
          : 'opacity-100 pointer-events-auto translate-y-0'
      }`}
    >
      <a
        href={getPageHref('contact')}
        onClick={(e) => {
          e.preventDefault();
          onNavigate('contact');
        }}
        tabIndex={hideOnMobile ? -1 : undefined}
        aria-hidden={hideOnMobile || undefined}
        aria-label="Quick Contact — Go to Contact Us page"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#1D6FD6] hover:bg-[#1557B0] text-white text-xs sm:text-sm font-semibold shadow-lg transition-all duration-150 hover:-translate-y-0.5 cursor-pointer border border-[#DBEAFE]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D6FD6]"
      >
        <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">Quick Contact</span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
