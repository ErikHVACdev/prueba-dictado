// A query marker survives even when sessionStorage is unavailable on Safari.
// It limits automatic reloads to one per document URL, including failed isolation.
export async function prepareIsolation() {
  if (!isSecureContext || !('serviceWorker' in navigator) || crossOriginIsolated) return;
  const url = new URL(location.href);
  const reload = () => {
    if (url.searchParams.has('coi-reloaded')) return;
    url.searchParams.set('coi-reloaded', '1');
    location.replace(url.href);
  };
  navigator.serviceWorker.addEventListener('controllerchange', reload, { once: true });
  await navigator.serviceWorker.register(new URL('./coi-sw.js', import.meta.url), { scope: './' });
  await navigator.serviceWorker.ready;
  if (navigator.serviceWorker.controller) reload();
}
