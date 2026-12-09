import './styles/app.css';
import { onIsolationReady, registerServiceWorker, reloadForIsolation } from './pwa/register';
import { reloadForUpdate, watchForUpdates } from './pwa/update';
import { App } from './ui/app';
import { startStarPrompt } from './ui/starPrompt';
import { notice, toast } from './ui/overlay';

const root = document.getElementById('app')!;

async function boot() {
  // In production the service worker adds the cross-origin isolation headers (needed for
  // multi-threaded WebAssembly) and caches the app for offline use. It may reload the page once.
  if (import.meta.env.PROD && !(await registerServiceWorker(root))) return;
  root.replaceChildren(); // drop the static intro from index.html
  const app = new App(root);
  // The first install took very long and the app started single-threaded: offer the reload.
  onIsolationReady(() => toast('Narrata is ready to use all processor cores.', { action: 'Reload', onAction: reloadForIsolation, ms: 60_000 }));
  // A newer version was deployed while this page was open. Reload only when asked, so playback
  // is never cut off; the document and the reading position are saved first.
  watchForUpdates(() =>
    notice('Narrata was updated. Reload to get the new version.', {
      action: 'Reload',
      className: 'update-notice',
      onAction: async () => {
        if (!(await app.prepareReload())) return false;
        await reloadForUpdate();
      },
    }),
  );
  // A one-time, polite request for a GitHub star after real use. State stays on this device.
  try {
    startStarPrompt(localStorage, {
      listening: () => app.player.state === 'playing',
      busy: () => app.player.state === 'loading' || app.player.state === 'buffering',
    });
  } catch {
    // Storage blocked: no prompt.
  }
  // Files opened with the installed app ("Open with Narrata").
  const lq = (window as unknown as { launchQueue?: { setConsumer(cb: (p: { files: FileSystemFileHandle[] }) => void): void } }).launchQueue;
  lq?.setConsumer(async (params) => {
    const handle = params.files[0];
    if (handle) void app.openFile(await handle.getFile());
  });
  (window as unknown as { narrata: unknown }).narrata = { app, player: app.player, tts: app.tts, library: app.library };
  if (import.meta.env.DEV || new URLSearchParams(location.search).has('debug')) {
    const { installDebug } = await import('./debug');
    installDebug(app);
  }
}

void boot();
