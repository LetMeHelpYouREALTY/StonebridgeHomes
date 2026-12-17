import { component$ } from '@builder.io/qwik';
import type { DocumentHead } from '@builder.io/qwik-city';

const CALENDLY_URL =
  'https://calendly.com/drjanduffy/15min?hide_gdpr_banner=1&utm_source=stonebridge-homes.vercel.app&utm_medium=inline&utm_campaign=contact';

export default component$(() => {
  return (
    <div class="min-h-screen bg-heritage-light">
      <div class="hero-section">
        <div class="container-max text-center">
          <h1 class="text-4xl font-bold mb-4">Contact Dr. Jan Duffy</h1>
          <p class="text-xl">Your Heritage at Stonebridge real estate expert</p>
        </div>
      </div>

      <section class="section-padding">
        <div class="container-max">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 class="text-3xl font-bold mb-6 text-heritage-primary">Get In Touch</h2>
              <div class="space-y-6">
                <div class="heritage-card p-6">
                  <h3 class="text-xl font-semibold mb-4">Dr. Jan Duffy</h3>
                  <div class="space-y-3">
                    <div class="flex items-center">
                      <span class="text-2xl mr-3">📞</span>
                      <a href="tel:702-222-1964" class="text-heritage-primary hover:text-heritage-secondary">
                        (702) 222-1964
                      </a>
                    </div>
                    <div class="flex items-center">
                      <span class="text-2xl mr-3">📧</span>
                      <a href="mailto:jan.duffy@heritagestonebridge.com" class="text-heritage-primary hover:text-heritage-secondary">
                        jan.duffy@heritagestonebridge.com
                      </a>
                    </div>
                    <div class="flex items-start">
                      <span class="text-2xl mr-3">📍</span>
                      <div>
                        <div>Heritage at Stonebridge</div>
                        <div>Summerlin, Las Vegas, NV 89144</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="heritage-card p-6">
                  <h3 class="text-xl font-semibold mb-4">Office Hours</h3>
                  <div class="space-y-2">
                    <div class="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span>9:00 AM - 6:00 PM</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Saturday:</span>
                      <span>10:00 AM - 4:00 PM</span>
                    </div>
                    <div class="flex justify-between">
                      <span>Sunday:</span>
                      <span>By Appointment</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking embed: this page is prerendered, so a form POST here returns 405 */}
            <div>
              <h2 class="text-3xl font-bold mb-6 text-heritage-primary">Book a Call</h2>
              <div class="heritage-card p-6">
                <iframe
                  src={`${CALENDLY_URL}&embed_type=Inline&embed_domain=stonebridge-homes.vercel.app`}
                  title="Book a 15-minute call with Dr. Jan Duffy"
                  width="100%"
                  height="760"
                  loading="lazy"
                />
                <p class="mt-4 text-sm">
                  <a href={CALENDLY_URL} class="text-heritage-primary hover:text-heritage-secondary">
                    Open the booking calendar in its own page
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

export const head: DocumentHead = {
  title: 'Contact Dr. Jan Duffy - Heritage at Stonebridge Real Estate Expert',
  meta: [
    {
      name: 'description',
      content: 'Contact Dr. Jan Duffy for luxury real estate in Heritage at Stonebridge, Summerlin. Call (702) 222-1964 or email for personalized service.',
    },
  ],
};
