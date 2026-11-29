import { useEffect } from 'react';
import type { FacilityClub } from '../data/schoolData';

interface FacilityDetailModalProps {
  facility: FacilityClub | null;
  onClose: () => void;
}

export function FacilityDetailModal({
  facility,
  onClose,
}: FacilityDetailModalProps) {
  useEffect(() => {
    if (!facility) return;
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [facility, onClose]);

  if (!facility) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="facility-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-charcoal-deep/65 backdrop-blur-md"
    >
      <div className="w-full max-w-md rounded-2xl bg-crisp-white/95 backdrop-blur-2xl border border-crisp-white shadow-2xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 rounded-full bg-sky-tint text-light-primary border border-crisp-white flex items-center justify-center shadow-sm shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {facility.icon}
              </span>
            </div>
            <div>
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                CAMPUS LIFE &amp; CO-CURRICULAR
              </span>
              <h3
                id="facility-modal-title"
                className="font-headline text-headline-md text-charcoal-deep"
              >
                {facility.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="w-9 h-9 rounded-full bg-sky-tint text-charcoal-deep hover:bg-sky-accent/30 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-md text-charcoal-slate text-pretty">
          {facility.description}
        </p>

        <div className="rounded-xl bg-sky-tint/45 border border-sky-accent/30 p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm font-body text-body-sm text-charcoal-deep">
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              schedule
            </span>
            <span>{facility.schedule}</span>
          </div>
          <div className="flex items-center gap-gutter-sm font-body text-body-sm text-charcoal-deep">
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              location_on
            </span>
            <span>{facility.location}</span>
          </div>
          <div className="flex items-center gap-gutter-sm font-body text-body-sm text-charcoal-deep">
            <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              supervisor_account
            </span>
            <span>{facility.coordinator}</span>
          </div>
        </div>

        <div className="flex justify-end pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-2.5 rounded-full bg-charcoal-deep text-crisp-white font-label text-label-md hover:bg-charcoal-slate transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
