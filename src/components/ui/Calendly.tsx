import { component$ } from '@builder.io/qwik';
import { SITE_ORIGIN, calendlyUrl } from '~/lib/site';

/**
 * Inline booking calendar for the 15-minute call. A plain iframe, so it needs
 * no script. The page is prerendered, so a form POST here would return 405.
 */
export const CalendlyInline = component$<{ campaign: string; heading?: string }>(
  ({ campaign, heading = 'Pick a time with Dr. Jan Duffy' }) => {
    const callUrl = calendlyUrl(campaign, '15min');
    return (
      <section class="section bg-white" aria-labelledby="calendly-heading">
        <div class="container-max">
          <p class="eyebrow">Showings and calls</p>
          <h2 id="calendly-heading" class="mt-2 text-3xl font-bold md:text-4xl">
            {heading}
          </h2>
          <p class="mt-3 max-w-2xl text-lg text-stone-ink/80">
            Choose a 15-minute call below. Already have a home in mind?{' '}
            <a href={calendlyUrl(campaign)} rel="noopener" class="font-semibold text-stone-rock underline">
              Book a showing instead
            </a>
            .
          </p>
          <div class="mt-8 overflow-hidden border border-stone-dune">
            <iframe
              src={`${callUrl}&embed_type=Inline&embed_domain=${new URL(SITE_ORIGIN).hostname}`}
              title="Book a 15-minute call with Dr. Jan Duffy"
              width="100%"
              height="760"
              loading="lazy"
            />
          </div>
          <p class="mt-4 text-sm">
            <a href={callUrl} rel="noopener" class="font-semibold text-stone-rock underline">
              Open the booking calendar in its own page
            </a>
          </p>
        </div>
      </section>
    );
  },
);
