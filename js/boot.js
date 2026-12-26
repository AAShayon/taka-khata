// Starts the app with files that belong together. GitHub Pages lets browsers reuse a file for 10 minutes,
// so after an update a reload could run old or mixed files. 'no-cache' asks whether each one changed
// (a short "not modified" if not) and refreshes the copy that the imports below then use.
export const FILES = [
  'app', 'calc', 'charts', 'config', 'dates', 'demo-data', 'forms', 'google-auth',
  'html', 'i18n', 'memory-store', 'schema', 'sheets-store', 'views',
];

if (typeof document !== 'undefined') {
  const fresh = Promise.allSettled(FILES.map((name) =>
    fetch(new URL(`${name}.js`, import.meta.url), { cache: 'no-cache' }).then((r) => r.arrayBuffer())));
  // On a very slow line, start with what is there.
  await Promise.race([fresh, new Promise((resolve) => { setTimeout(resolve, 4000); })]);
  await import('./app.js');
}
