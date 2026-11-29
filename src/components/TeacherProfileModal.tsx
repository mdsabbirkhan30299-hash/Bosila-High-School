import { useEffect, useState } from 'react';
import { buildTeacherSchedule, type Teacher } from '../data/schoolData';
import { SafeImage } from './SafeImage';

interface TeacherProfileModalProps {
  teacher: Teacher | null;
  onClose: () => void;
}

export function TeacherProfileModal({
  teacher,
  onClose,
}: TeacherProfileModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'schedule'>('profile');

  useEffect(() => {
    setActiveTab('profile');
  }, [teacher]);

  useEffect(() => {
    if (!teacher) return;
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [teacher, onClose]);

  if (!teacher) return null;

  const scheduleSlots = buildTeacherSchedule(teacher.subject);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-teacher-name"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-charcoal-deep/65 backdrop-blur-md"
    >
      <div className="w-full max-w-md rounded-2xl bg-crisp-white/95 backdrop-blur-2xl border border-crisp-white shadow-2xl p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="inline-flex items-center gap-1 bg-sky-tint/70 p-1 rounded-full border border-crisp-white">
            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-light-primary text-crisp-white shadow-sm'
                  : 'text-charcoal-deep hover:text-light-primary'
              }`}
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('schedule')}
              className={`px-3 py-1 rounded-full font-label text-label-sm transition-colors cursor-pointer ${
                activeTab === 'schedule'
                  ? 'bg-light-primary text-crisp-white shadow-sm'
                  : 'text-charcoal-deep hover:text-light-primary'
              }`}
            >
              Schedule
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="w-9 h-9 rounded-full bg-sky-tint text-charcoal-deep hover:bg-sky-accent/30 flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col items-center text-center gap-gutter-sm pt-gutter-xs">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-crisp-white ring-4 ring-sky-accent/40 shadow-lg bg-sky-tint flex items-center justify-center">
            <SafeImage
              src={teacher.photoUrl}
              alt={teacher.name}
              className="w-full h-full object-cover"
              fallbackIcon="person"
            />
          </div>
          <div>
            <h3
              id="profile-teacher-name"
              className="font-headline text-headline-md text-charcoal-deep"
            >
              {teacher.name}
            </h3>
            <span className="inline-block mt-1 px-3 py-1 rounded-full bg-light-primary text-crisp-white font-label text-label-md">
              {teacher.subject || 'Subject Specialist'}
            </span>
          </div>
        </div>

        {activeTab === 'profile' ? (
          <div className="rounded-xl bg-sky-tint/45 border border-sky-accent/30 p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm font-body text-body-sm text-charcoal-deep">
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>{teacher.address || 'Bosila, Mohammadpur, Dhaka-1207'}</span>
            </div>
            <div className="flex items-center gap-gutter-sm font-body text-body-sm text-charcoal-deep">
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                school
              </span>
              <span>Bosila High School • Qualityful Teachers</span>
            </div>
            <div className="flex items-center gap-gutter-sm font-body text-body-sm text-charcoal-deep">
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                schedule
              </span>
              <span>Sun – Thu • 8:00 AM – 4:00 PM</span>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-sky-tint/45 border border-sky-accent/30 p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                WEEKLY CLASS ROUTINE
              </span>
              <span className="font-label text-label-sm text-charcoal-slate">
                SUN – THU
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              {scheduleSlots.map((slot) => (
                <div
                  key={slot.day}
                  className="rounded-lg bg-crisp-white/90 border border-sky-accent/30 px-gutter-md py-2 flex items-center justify-between gap-gutter-sm"
                >
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-charcoal-deep">
                      {slot.day}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      {slot.detail}
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-light-primary tabular-nums shrink-0">
                    {slot.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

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
