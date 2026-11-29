import { FACILITIES_CLUBS, SPORTS_EXPERT, type FacilityClub } from '../data/schoolData';
import { SafeImage } from './SafeImage';

interface FeaturesSectionProps {
  onSelectFacility: (facility: FacilityClub) => void;
}

export function FeaturesSection({ onSelectFacility }: FeaturesSectionProps) {
  return (
    <section
      id="features"
      className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section"
    >
      <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
        <span className="inline-block px-gutter-md py-1.5 rounded-full bg-sky-tint border border-sky-accent/50 font-label text-label-sm text-light-primary uppercase tracking-wider mb-gutter-sm">
          CAMPUS LIFE &amp; CO-CURRICULAR
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal-deep text-balance">
          Sports, Labs &amp; Student Clubs
        </h2>
      </div>

      {/* Featured Sports Expert Glass Card */}
      <article className="rounded-2xl bg-gradient-to-r from-charcoal-deep via-charcoal-slate to-charcoal-deep text-crisp-white border border-crisp-white/15 shadow-2xl p-gutter-lg md:p-gutter-xl mb-gutter-xl flex flex-col md:flex-row items-center gap-gutter-lg relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-sky-primary/25 blur-3xl pointer-events-none" />
        <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-sky-accent ring-4 ring-crisp-white/15 shadow-xl shrink-0 bg-charcoal-slate relative z-10">
          <SafeImage
            src={SPORTS_EXPERT.photoUrl}
            alt={`Portrait of Sports Expert ${SPORTS_EXPERT.name}`}
            className="w-full h-full object-cover"
            fallbackIcon="emoji_events"
          />
        </div>
        <div className="flex-1 text-center md:text-left relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-light-primary border border-sky-accent/50 font-label text-label-sm text-crisp-white mb-2">
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              emoji_events
            </span>
            <span>{SPORTS_EXPERT.badge}</span>
          </div>
          <h3 className="font-headline text-headline-md text-crisp-white">
            {SPORTS_EXPERT.name}
          </h3>
          <p className="font-body text-body-md text-sky-tint mt-2 max-w-2xl text-pretty">
            {SPORTS_EXPERT.bio}
          </p>
        </div>
      </article>

      {/* 6 Liquid Glass Facilities & Clubs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {FACILITIES_CLUBS.map((club) => (
          <article
            key={club.id}
            onClick={() => onSelectFacility(club)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectFacility(club);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${club.title}`}
            className="h-full rounded-xl bg-crisp-white/80 backdrop-blur-xl border border-crisp-white shadow-lg shadow-sky-primary/10 p-gutter-lg flex flex-col gap-gutter-sm hover:-translate-y-0.5 transition-transform duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary text-left"
          >
            <div className="w-12 h-12 rounded-full bg-sky-tint text-light-primary border border-crisp-white flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {club.icon}
              </span>
            </div>
            <h3 className="font-headline text-title-lg text-charcoal-deep">
              {club.title}
            </h3>
            <p className="font-body text-body-md text-charcoal-slate text-pretty">
              {club.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
