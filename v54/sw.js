// The service worker of the installed game (tools/pwa.mjs fills in the two constants). Plain JavaScript, no build step.
// The rules it keeps: only a complete, verified set of files is ever used; a running game is never changed under the
// player; it answers only for the files of its own build and touches no cache but its own.
const ID = 'f61e39869483';
/** Every file of this build: { path, size, sha256 }. */
const FILES = [{"path":"index.html","size":12685,"sha256":"2b4cebf1cfed012352b82b7d833ab54b1283863a5ac0555e21123a1f851b69dd"},{"path":"assets/alpine-rush-tall-7-3Pn49X.webp","size":314522,"sha256":"20dad10b104f8c7ee847423708989bf2175e28ad6b60889a8ce2c583f31246b4"},{"path":"assets/desert-rush-tall-MXyo4YqO.webp","size":358958,"sha256":"10bf9ab24e6c6283c72270eca32309dfd6d425e95544cbdfa2cd0b49e9f582ea"},{"path":"assets/index-C-kP9xux.js","size":7031826,"sha256":"96dbd2300b32898cd0ae66cf5d148a29c555cb55615c8ee96e112adb85cf8480"},{"path":"assets/jungle-rush-tall-DHtLNlnO.webp","size":343700,"sha256":"ce95481e7a92c970fe623b7a685562933efcf5157c0eecb1b433d4389f14a1c6"},{"path":"assets/licenses.txt","size":14298,"sha256":"73c1dc4384cb486cb839485330775d69a9e1ace2d8660c142aab48a63f0a9102"},{"path":"assets/models-airport-desert-highlands-marsh.js","size":1424349,"sha256":"9e96b1f18272c9cc3701b0616a7e5bb43cb479e32f58dc8e3d92fb3af8d0b1c5"},{"path":"assets/models-airport.js","size":367225,"sha256":"cb5782dadc123113bbbd638c64ba9b0d1638511d89ae7eec02f5458a5712d2c6"},{"path":"assets/models-alpine.js","size":588626,"sha256":"570364b35642145c25790013dd1154efb8706a7bc9d6c09a8b49bbb319f2435b"},{"path":"assets/models-jungle-marsh.js","size":1315197,"sha256":"ff4b69f3ef8fba478954e1349e29eb2ff3b97d5e6dd9e3cdd1acba5b2699e676"},{"path":"assets/models-marsh.js","size":224984,"sha256":"2e0e324da3fe7f706b79220290253e7d6749c1d21adc7fb0ba89b00d9f4093b5"},{"path":"assets/models.js","size":4107293,"sha256":"49caa91299893f8a8768594aa89ade29a297fa120159f5c028dac70bfe328645"},{"path":"assets/uraq-2003-m01-wide-CLn755yr.webp","size":213242,"sha256":"7a4bb1efa5249733fc515799b0ad7c4e425d7647cacb787feac48eaa46923856"},{"path":"assets/uraq-2003-m02-wide-wDAVV4bn.webp","size":307504,"sha256":"bfcad43fd9471b539ba9d7a1c5d9e7c4069bbfd9de9d7c438789dfdc4d1a8c47"},{"path":"assets/uraq-2003-m03-wide-Utq_t-XU.webp","size":207186,"sha256":"85fa10e957522eead0d731557fb770255cff307e19e0d3f27440e01c5ddaacc4"},{"path":"assets/uraq-2003-m04-wide-F6VZuhaX.webp","size":361790,"sha256":"e08c49c931dc6e5aab66505c683225befa5abb61b6962c800b2916251521f083"},{"path":"assets/uraq-2003-m05-wide-DZa9Vitq.webp","size":268106,"sha256":"51351842cd0d2ce92685c843bbe2a86c0fb6d2dc4a0a1e16fbd204175a73dead"},{"path":"assets/uraq-2003-m06-wide-Ch6hYqip.webp","size":256830,"sha256":"d23531d87f312ae154f605e5960c5afb6f55c6f9724751daa62c6f927ffa3362"},{"path":"assets/uraq-2003-m07-wide-DqTDEVsT.webp","size":190316,"sha256":"9f5c8e0e557ec86db67d779ae118538a6e4764817d94766b0a0837763ce2e2da"},{"path":"assets/uraq-2003-m08-wide-DdzKyZw6.webp","size":305418,"sha256":"d5951095598b665ed62433f6328d7788aefeec65d89e1ee81d15567c3761f908"},{"path":"assets/uraq-2003-m09-wide-DmeKWVrX.webp","size":80918,"sha256":"f4064b057cc175b881286d033b2c44c3a49184a8dccfa25223610a286499eda3"},{"path":"assets/uraq-2003-wide-DBZZGyhz.webp","size":143476,"sha256":"23394c25b84137861e7107aebaf65e32a2fb29ddffc5b81b5a68037416e67792"},{"path":"assets/voice.js","size":935384,"sha256":"5537b13213540991bb20cf9e574bb124694ed9ab5bfd219a01e1b4c2aa969ea9"},{"path":"icons/apple-180.png","size":34460,"sha256":"cf1301bdbe344aa07a5367522a9f4860e75f4c627e617aec0f12bf82826a4df2"},{"path":"icons/icon-192.png","size":38019,"sha256":"f03283db6bb1267b30840fa2720b786d19369acde89edf10c1fd5ec73704236b"},{"path":"icons/icon-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"icons/maskable-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"manifest.webmanifest","size":671,"sha256":"3003293f21ef508d6a3caad59ae60804a91202f79abddb555bbfc3000dddb890"},{"path":"robots.txt","size":720,"sha256":"6970bc0ea4075f50e82b3735aa13861c7779c37549ee00a4919cbbe846f6bb0f"}];
const SCOPE = self.registration.scope;
// Several of these apps share one origin (the newest at the root of the site, frozen copies in folders under it):
// the scope is in the name, so that none ever deletes the cache of another.
const PREFIX = 'patron:' + new URL(SCOPE).pathname + ':';
const NAME = PREFIX + ID;
const LIST = new Map(FILES.map((f) => [f.path, f]));
const TOTAL = FILES.reduce((n, f) => n + f.size, 0);

/** Says something to the pages of this app (not to those of an app in a folder below, which have a worker of their own). */
const tell = async (message) => {
  const pages = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const page of pages) if (page.url.startsWith(SCOPE)) page.postMessage({ app: 'patron', id: ID, scope: SCOPE, ...message });
};

const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');

/** The body of a response, with a word for every chunk that arrives. */
const read = async (response, onBytes) => {
  if (!response.body || !response.body.getReader) return response.arrayBuffer();
  const reader = response.body.getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    size += value.byteLength;
    onBytes(size);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    all.set(part, at);
    at += part.byteLength;
  }
  return all.buffer;
};

/** Fetches one file past every cache between here and the host, checks it against the build's list and stores it. */
const take = async (cache, file, onBytes) => {
  const response = await fetch(new URL(file.path + '?v=' + ID, SCOPE), { cache: 'no-store', credentials: 'omit' });
  if (!response.ok) throw new Error(file.path + ': ' + response.status);
  const body = await read(response, onBytes);
  // A host that still serves the file of another release: not this build. The install fails and is tried again later.
  if (hex(await crypto.subtle.digest('SHA-256', body)) !== file.sha256) throw new Error(file.path + ': not the file of this build');
  // A response of our own making: never a redirected one, which a browser refuses for a page.
  const headers = { 'content-type': response.headers.get('content-type') || 'application/octet-stream', 'content-length': String(body.byteLength) };
  await cache.put(new URL(file.path, SCOPE), new Response(body, { status: 200, headers }));
};

/** Brings the cache of this build up to its list. Says how far it is only when something has to come down. */
const download = async (update) => {
  const cache = await caches.open(NAME);
  const missing = [];
  for (const file of FILES) if (!(await cache.match(new URL(file.path, SCOPE)))) missing.push(file);
  let done = TOTAL - missing.reduce((n, f) => n + f.size, 0);
  let last = 0;
  for (const file of missing) {
    await tell({ state: 'downloading', done, total: TOTAL, update });
    await take(cache, file, (bytes) => {
      const now = Date.now();
      if (now - last < 250) return;
      last = now;
      tell({ state: 'downloading', done: done + bytes, total: TOTAL, update });
    });
    done += file.size;
  }
  if (missing.length) await tell({ state: 'downloading', done: TOTAL, total: TOTAL, update });
};

self.addEventListener('install', (event) => {
  const update = !!self.registration.active;
  event.waitUntil(download(update).catch(async (error) => {
    await tell({ state: 'failed', update });
    throw error;
  }));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== NAME) await caches.delete(name);
    await self.clients.claim();
    await tell({ state: 'ready' });
  })());
});

self.addEventListener('message', (event) => {
  const message = event.data;
  if (!message || message.app !== 'patron') return;
  // The page asks at its start, before the game runs: a downloaded version takes over now.
  if (message.apply) self.skipWaiting();
  // The page asks whether everything is still there (a browser may clear part of its storage) and gets it back if not.
  if (message.check) event.waitUntil(download(false).then(() => tell({ state: 'ready', quiet: true }), () => tell({ state: 'failed', update: false })));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scope = new URL(SCOPE);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  // The address of the app itself, with any query string, is its page. An address that is not in the list is not ours
  // (a frozen copy in a folder below, anything else on the site): the network answers it, untouched.
  const path = url.pathname.slice(scope.pathname.length) || 'index.html';
  if (!LIST.has(path)) return;
  event.respondWith((async () => {
    const cache = await caches.open(NAME);
    const kept = await cache.match(new URL(path, SCOPE));
    return kept || fetch(request);
  })());
});
