import type { Teacher } from '../data/schoolData';
import { SafeImage } from './SafeImage';

interface TeachersSectionProps {
  teachers: Teacher[];
  onSelectTeacher: (teacher: Teacher) => void;
  onOpenAddTeacher: () => void;
}

export function TeachersSection({
  teachers,
  onSelectTeacher,
  onOpenAddTeacher,
}: TeachersSectionProps) {
  return (
    <section
      id="teachers"
      className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
        <div>
          <span className="inline-block px-gutter-md py-1.5 rounded-full bg-sky-tint border border-sky-accent/50 font-label text-label-sm text-light-primary uppercase tracking-wider mb-gutter-sm tabular-nums">
            {teachers.length} FACULTY MEMBERS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal-deep">
            Our Teachers
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md">
          <p className="font-body text-body-md text-charcoal-slate max-w-md text-pretty">
            Meet our dedicated faculty of subject specialists committed to clarity, care, and academic mastery.
          </p>
          <button
            type="button"
            onClick={onOpenAddTeacher}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-full bg-light-primary text-crisp-white font-label text-label-md shadow-md shadow-light-primary/25 border border-sky-accent/50 hover:bg-sky-primary transition-colors duration-state-change ease-state-change shrink-0 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              person_add
            </span>
            <span>Add Teacher</span>
          </button>
        </div>
      </div>

      {/* 10-Card Responsive Grid (5 columns on desktop = 2 balanced rows of 5) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-md items-stretch">
        {teachers.map((teacher) => {
          const isCustomAdded = !teacher.id.startsWith('teacher-');
          return (
            <article
              key={teacher.id}
              onClick={() => onSelectTeacher(teacher)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTeacher(teacher);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View profile and class schedule for ${teacher.name}`}
              className="h-full rounded-lg bg-crisp-white/80 backdrop-blur-xl border border-crisp-white/95 shadow-lg shadow-sky-primary/10 p-gutter-md flex flex-col items-center text-center gap-gutter-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-crisp-white ring-2 ring-sky-accent/45 shadow-md bg-sky-tint shrink-0 flex items-center justify-center">
                <SafeImage
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                  fallbackIcon="person"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-headline text-title-md text-charcoal-deep">
                  {teacher.name}
                </h3>
                {isCustomAdded && (
                  <>
                    <span className="font-label text-label-md text-light-primary">
                      {teacher.subject}
                    </span>
                    {teacher.address && (
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {teacher.address}
                      </span>
                    )}
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
