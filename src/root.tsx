import { component$, useStyles$, useVisibleTask$ } from '@builder.io/qwik';
import { QwikCityProvider, RouterOutlet, ServiceWorkerRegister } from '@builder.io/qwik-city';
import { RouterHead } from './components/router-head/router-head';
import globalStyles from './styles/global.css?inline';

export default component$(() => {
  useStyles$(globalStyles);

  // Initialize Vercel Speed Insights
  useVisibleTask$(async () => {
    const { injectSpeedInsights } = await import('@vercel/speed-insights');
    injectSpeedInsights();
  });

  return (
    <QwikCityProvider>
      <head>
        <meta charSet="utf-8" />
        <link rel="manifest" href="/manifest.json" />
        <RouterHead />
              <script dangerouslySetInnerHTML={`(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`} />
      </head>
      <body lang="en" class="min-h-screen bg-heritage-light">
        <RouterOutlet />
        <footer class="bg-heritage-primary text-white text-center text-sm py-6 px-4">
          <p>Berkshire Hathaway HomeServices Nevada Properties since September 2008 · License S.0197614.LLC</p>
        </footer>
        <ServiceWorkerRegister />
      </body>
    </QwikCityProvider>
  );
});