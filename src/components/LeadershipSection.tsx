import { LEADERS } from '../data/schoolData';
import { SafeImage } from './SafeImage';

export function LeadershipSection() {
  return (
    <section
      id="principal"
      className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-section"
    >
      <div className="text-center max-w-2xl mx-auto mb-gutter-xl">
        <span className="inline-block px-gutter-md py-1.5 rounded-full bg-sky-tint border border-sky-accent/50 font-label text-label-sm text-light-primary uppercase tracking-wider mb-gutter-sm">
          GUIDANCE &amp; VISION
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal-deep text-balance">
          School Leadership
        </h2>
        <p className="font-body text-body-md text-charcoal-slate mt-gutter-sm text-pretty">
          Experienced academic stewardship guiding Bosila High School toward discipline, curiosity, and board excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {LEADERS.map((leader) => (
          <article
            key={leader.id}
            className="h-full rounded-xl bg-crisp-white/80 backdrop-blur-xl border border-crisp-white shadow-xl shadow-sky-primary/10 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md"
          >
            <header className="flex flex-col sm:flex-row items-center gap-gutter-md text-center sm:text-left">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-crisp-white ring-2 ring-sky-accent/50 shadow-md shrink-0 bg-sky-tint">
                <SafeImage
                  src={leader.photoUrl}
                  alt={`Portrait of ${leader.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full font-label text-label-sm mb-1.5 ${
                    leader.badgeVariant === 'primary'
                      ? 'bg-light-primary text-crisp-white'
                      : 'bg-charcoal-deep text-crisp-white'
                  }`}
                >
                  {leader.role}
                </span>
                <h3 className="font-headline text-headline-md text-charcoal-deep">
                  {leader.name}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {leader.credentials}
                </p>
              </div>
            </header>

            <div className="pt-gutter-sm border-t border-sky-tint">
              <p className="font-body text-body-md text-charcoal-slate text-pretty">
                {leader.bio}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
