// The service worker of the installed game (tools/pwa.mjs fills in the two constants). Plain JavaScript, no build step.
// The rules it keeps: only a complete, verified set of files is ever used; a running game is never changed under the
// player; it answers only for the files of its own build and touches no cache but its own.
const ID = '8833bd20d71b';
/** Every file of this build: { path, size, sha256 }. */
const FILES = [{"path":"index.html","size":12801,"sha256":"e4ac78de681ea1a0596eebd29914454085a263b9799d3524f0e9a89847d8e97d"},{"path":"assets/alpine-rush-tall-CfI2Sw_C.webp","size":154626,"sha256":"d214f6340b0f1b14cf044457d0f9621c130d847269081d24c6972f16bf30496e"},{"path":"assets/alpine-rush-wide-pYkxRRcj.webp","size":237832,"sha256":"04cda1e542ea0b23bd7f6b8b0ad4bc3e9bdb7efe4a6a4cfd5f70fe6d966f10b8"},{"path":"assets/architect-city-CgGHMTuX.js","size":261705,"sha256":"32dc4c347c72e7eddd8f9713a319fa2362136a53eeb181b22863d580df74ba2e"},{"path":"assets/architect-complex-D1e4aqWx.js","size":17654,"sha256":"286dfd3d81949ad8002dedea0cdc997d9b61e1b647eb817e5c763bd227637038"},{"path":"assets/architect-desert-DrBNzOzT.js","size":222,"sha256":"0fb6fba0e2afb3a47592d19a5c0e00c856ee23c67e405dfcec1d19a7630a63eb"},{"path":"assets/architect-jungle-CVSH0W7W.js","size":222,"sha256":"faf82d5770d62487488a194c4ff04957f5f003f928f4c5fb507786f097a8972c"},{"path":"assets/architect-marsh-CDqiyOHq.js","size":4595,"sha256":"4384c7ed8e5ead9553c60288288c53259d78ac8331e05f57ce9d2b08ac4fd9a3"},{"path":"assets/architects-B3Vr4Uh2.js","size":74579,"sha256":"917a5c5034d1cff8757dd697feddcf973c613d807d679dec926b1c35b389594b"},{"path":"assets/desert-rush-tall-rjaxIRZf.webp","size":118702,"sha256":"f9f37fdfedadece955a81a8f3fd262bc42a251a1e1047a81bb186b873687c5d9"},{"path":"assets/desert-rush-wide-CWU95pOw.webp","size":188888,"sha256":"b223001023de66ac6f27eb70be0bd96709ad5571f550c01d29ecfb13a8148061"},{"path":"assets/index-6O9rpoBE.js","size":5526757,"sha256":"0f094c2023100633f2072b0840641c648d21900f2b4273ebbc6981d62960162c"},{"path":"assets/index-BP1XANiU.css","size":227734,"sha256":"34d837ea8cebe8bfc248813c69033515ee872a39f1267919d696c82080024b3e"},{"path":"assets/jungle-rush-tall-CdJ83OxQ.webp","size":192886,"sha256":"79a73aff24513a984fa203324d2e6bc0686dabfa977e1f5c34095d93586abff9"},{"path":"assets/jungle-rush-wide-C9r0Ngq9.webp","size":345754,"sha256":"25522a3b6ad1e32d22a444f8f91a3555e03890c10ea002e60bef37943bd006c6"},{"path":"assets/licenses.txt","size":14298,"sha256":"73c1dc4384cb486cb839485330775d69a9e1ace2d8660c142aab48a63f0a9102"},{"path":"assets/models-airport-complex-desert-highlands-marsh.js","size":1424349,"sha256":"9e96b1f18272c9cc3701b0616a7e5bb43cb479e32f58dc8e3d92fb3af8d0b1c5"},{"path":"assets/models-airport.js","size":367225,"sha256":"cb5782dadc123113bbbd638c64ba9b0d1638511d89ae7eec02f5458a5712d2c6"},{"path":"assets/models-alpine-city-lowland.js","size":588626,"sha256":"570364b35642145c25790013dd1154efb8706a7bc9d6c09a8b49bbb319f2435b"},{"path":"assets/models-city-lowland.js","size":1020965,"sha256":"39c551ad94fa188a891fd9b5275b95d206979dcbeedbe548786a283346b14d64"},{"path":"assets/models-complex.js","size":282185,"sha256":"9a7c20b77d176f8553606d15dc5ad4a1ed1e499caf2d18ad1cdc3024faa91e7a"},{"path":"assets/models-jungle-marsh.js","size":1315197,"sha256":"ff4b69f3ef8fba478954e1349e29eb2ff3b97d5e6dd9e3cdd1acba5b2699e676"},{"path":"assets/models-marsh.js","size":224984,"sha256":"2e0e324da3fe7f706b79220290253e7d6749c1d21adc7fb0ba89b00d9f4093b5"},{"path":"assets/models.js","size":4107293,"sha256":"49caa91299893f8a8768594aa89ade29a297fa120159f5c028dac70bfe328645"},{"path":"assets/ohlau-rush-tall-BdC1g0bX.webp","size":141584,"sha256":"d3941920a7b3a5e9fded43fc0f25edf414a8538157b1746347c332b06579dea7"},{"path":"assets/ohlau-rush-wide-r0yydEKm.webp","size":241346,"sha256":"667ff4ce02e3b79f6915e791abfebaaed32374aeb0824909d5fe3d3b40d2dd53"},{"path":"assets/place-alpine-rush-D3hqnOIO.js","size":104073,"sha256":"1e099a450783e9e968c2495c9ddcd7579972479bd2c4f8696b04753d81670ceb"},{"path":"assets/place-desert-rush-DlTFJoco.js","size":106120,"sha256":"0dec58310030a427342ed6a5134752e0d30ef3715e2f4d36c751333179f09c70"},{"path":"assets/place-jungle-rush-D5K3ZXNT.js","size":96396,"sha256":"7da9f5a6b048939b8d83a6a45e77d21218d2cfa3cbb9f7b59621326d8756e59b"},{"path":"assets/place-look-BthzTirj.js","size":64275,"sha256":"1d88b9ad776c2a3b442edb0dc1bd67544271e81dd6b26aded16c17603cac7566"},{"path":"assets/place-ohlau-rush-ScpkDx4i.js","size":299121,"sha256":"524144babbf47d84808f9a89a4fcaed8471f95103085662b06eb776f746fd4ed"},{"path":"assets/place-prl-rush-DAKTrnDQ.js","size":24549,"sha256":"5ba6f09369afcc3e179de3b02b6526c5d59f4ebee561b8da5482e057b686dc84"},{"path":"assets/place-uraq-facility-Di83LdNe.js","size":86773,"sha256":"7111315fb48184cbdcb1a9e09cf1d9ebb6fef2084dd88b66724747059c956181"},{"path":"assets/place-uraq-m01-DRdxFN8w.js","size":50759,"sha256":"d24aa7eb877f45b81bc548891c8a332d01b5698bb643d45a19b17ec8d67fbb33"},{"path":"assets/place-uraq-m02-g8RDv3mP.js","size":91837,"sha256":"81a475321b7d145c358cea9852f09e8d53add7c657d07ef156d17a784e2bd07d"},{"path":"assets/place-uraq-m03-CrnUeYkx.js","size":102551,"sha256":"ccc04470d37d549c017dbc60469b053b64453ccb9a4e3dbdab8b838b988012ff"},{"path":"assets/place-uraq-m04-Bk8S-n5E.js","size":105952,"sha256":"438b64a772e0f80a644439b725be55bba781457d6d3ee140b2536c34aaef06e3"},{"path":"assets/place-uraq-m05-BKCGF3YF.js","size":105225,"sha256":"1789591d8cb4a1158e684ab99f9b647318c02ccfe16b6cf6374ec08d52f89069"},{"path":"assets/place-uraq-m06-LamzuIex.js","size":88374,"sha256":"1f760240cf8ebf70c7da10348a244b0bb9d34844861717bb5b89e9ef03e2b8f0"},{"path":"assets/place-uraq-m07-DdXCSHvq.js","size":90376,"sha256":"88bd08815718789dd08dbfbfdfcf95db77c3d17463bcf87a035b459e22706207"},{"path":"assets/place-uraq-m08-Dyc2W8Nw.js","size":105223,"sha256":"194439f4958f3606f70ab47c62dd1dc82ab1f6423244a069ca3ee6aeda776a14"},{"path":"assets/place-uraq-m09-D818R-rO.js","size":73490,"sha256":"07bb1a3e704726b61da9999d020663d4948b118f91e30493ab24329307b9efad"},{"path":"assets/places-CAhSbNjQ.js","size":913871,"sha256":"88166a33a47a336f2a720332526da5065920115bd357bafeb06b7eff7ce55a5c"},{"path":"assets/prl-rush-tall-DsDjYVwn.webp","size":138564,"sha256":"f3dd785e30223f759b056bb757b7e4dee6c320766105492c653b0879abaf5250"},{"path":"assets/prl-rush-wide-Dqc9dMRU.webp","size":229546,"sha256":"b3982e0dcf8a4687b6ab1e6d11dcef7258740b4c8742547db19adad0e403dc63"},{"path":"assets/rolldown-runtime-jez8WoGT.js","size":377,"sha256":"b8b3df7d6f1ed78537b919eca1ea08f7e6917550f709e7b7d728356174d9d42c"},{"path":"assets/uraq-2003-card-CHe3eA0i.webp","size":100174,"sha256":"06ca15b20b1d9fa63dfe52f99dcc33a21fbdcabce1d1cbf9848ac8dd5d63bcc7"},{"path":"assets/uraq-2003-facility-card-JVP92zNc.webp","size":49004,"sha256":"5e0123a6e27cab272e87fe00370d602c4663639661b970f8db2c40f5333d582a"},{"path":"assets/uraq-2003-facility-wide-CBll-PqI.webp","size":173168,"sha256":"eefd70701c758e2c03008d59099f3ba7e0958dad39dba5895b10c3223a8d7f03"},{"path":"assets/uraq-2003-haaver-card-L9ilShc3.webp","size":79024,"sha256":"6f10641d34987d4d324513fef23f9b5d25128b1fc091da07324092526798cdd8"},{"path":"assets/uraq-2003-haaver-wide-BdwjNk7t.webp","size":286450,"sha256":"ae5f5a419944d59ba784b32a1a4ab052d6f35fc9ea3589a46a2858cc6c272d47"},{"path":"assets/uraq-2003-m01-card-u4oMyrau.webp","size":125088,"sha256":"67ddee7bec6c7d01ba8e6d3b2d09e71ee21738e7822e5a79e2e76f103dad0380"},{"path":"assets/uraq-2003-m01-wide-AIiouYyB.webp","size":244210,"sha256":"e6bcb85dcc3a4c52c439e454b6ed21a3a031b5ae6a5a5e207c1847070571f021"},{"path":"assets/uraq-2003-m02-card-DXBY9x6R.webp","size":103820,"sha256":"a880f8896280d4d99a0a5f2db3690cb6925244c0f35f835ef1135b550a6d71e4"},{"path":"assets/uraq-2003-m02-wide-B3Zru5H-.webp","size":205650,"sha256":"0037e4d1c3f536f642f98e3cfff0646433174ed7150a08dc73a4f7980c793e96"},{"path":"assets/uraq-2003-m03-card-DmIATDbu.webp","size":126876,"sha256":"27a7fed365c28e24031f85dba4b9225257fe40a081950d6edffc294bab676e0a"},{"path":"assets/uraq-2003-m03-wide-B90JXFLi.webp","size":248936,"sha256":"75467635ebc5c3b0ab4a0a51933233a17dfde47ffa90f9c484522705a0ea4606"},{"path":"assets/uraq-2003-m04-card-0EviUMoQ.webp","size":133920,"sha256":"649ffc9fecde181f3e0e19d2f9ffc8f5533b0dba216cb00cafce7687c8a88bc2"},{"path":"assets/uraq-2003-m04-wide-umL_CDrM.webp","size":292590,"sha256":"b1f6c1a3fce2e91dde0d9d5c3c903ed4e6cac0ffd9c7175b777546e65088e396"},{"path":"assets/uraq-2003-m05-card-I-hIclpb.webp","size":100166,"sha256":"d5ccee28f1e8e0699304c1e0240d432dd8146f7efb57b5c3839357c5545da5f9"},{"path":"assets/uraq-2003-m05-wide-vT2dqFbW.webp","size":219596,"sha256":"f2a0a8ad625fcc427f2f98230c4ac232cc477ae523ed44fba023dad26d8884bf"},{"path":"assets/uraq-2003-m06-card-kzEy_4Ms.webp","size":78710,"sha256":"9fa1a237aef9119bb83e55d73ff8987a704a2cc5fbbc616c8efa60632c252435"},{"path":"assets/uraq-2003-m06-wide-HMTe00bd.webp","size":160344,"sha256":"fa959c0eec3dbc794026de1f9ac4d71b2cee43b937bbac744f56fd544ef6c528"},{"path":"assets/uraq-2003-m07-card-Q7EvMwnx.webp","size":51604,"sha256":"853f66431165d907aa5f0eff736c2d61653bea23a38811dcd3bfd014bc32740b"},{"path":"assets/uraq-2003-m07-wide-Cl7b3RFH.webp","size":102386,"sha256":"7e8f323c8659564246c4adc2f569e200dafa634c9046c8398b4451accc7bdd24"},{"path":"assets/uraq-2003-m08-card-DsTEmF8w.webp","size":73560,"sha256":"e9d0e0abf519d51ed73210111b493e5084cc7328f86418dec8bd48e23858fc32"},{"path":"assets/uraq-2003-m08-wide-CO7yPTZQ.webp","size":205406,"sha256":"90c717a1d87afbffc12c90685aab8eadc9846d90927ebd5e025587a5b2cfe1a9"},{"path":"assets/uraq-2003-m09-card-CkBP-gra.webp","size":66182,"sha256":"206df07083552c5e92406058bf117c98ed46cb93feea4a8c847f19541570baa5"},{"path":"assets/uraq-2003-m09-wide-6eKswN1g.webp","size":136792,"sha256":"5b6cddb50dd887dd09a6be124c4933eac07e2e4d6be8bd0820f9b8d3690ccb01"},{"path":"assets/uraq-2003-m10-card-CzMo7B9g.webp","size":85164,"sha256":"3b871ce1af192ea8cfcc60cbc0ce7c35c10d928d07456bdf30b15c4a83926a05"},{"path":"assets/uraq-2003-m10-wide-CygPo5XT.webp","size":209100,"sha256":"9bcde26bd239923ba50f02097a7927b39c90b62368e7351ee80953a4ada92cfe"},{"path":"assets/uraq-2003-m11-card-BPJO48QN.webp","size":118874,"sha256":"27cb94dfc418fe653cb572863f84c14177ec37b64e9a7b0169631f560cb80a0c"},{"path":"assets/uraq-2003-m11-wide-BeIU6NKR.webp","size":258590,"sha256":"413f323ad7d8f2b8bfcdfbde3ede69435c2ec665ccad34d97a0efb69ab52442a"},{"path":"assets/uraq-2003-supergun-card-Cosj-UU1.webp","size":110954,"sha256":"5dc89705163eee068fdfeab6fe04502003cdd5aefaa940c45084ad767ab054f5"},{"path":"assets/uraq-2003-supergun-wide-BPD8WklH.webp","size":231626,"sha256":"a62985fd5b3cf33cefe41ea3d8459947a88fcadd73d6d151c98e62d7aa721478"},{"path":"assets/uraq-2003-wide-CjGC7lJi.webp","size":193624,"sha256":"6d1f543f5c4685a4759489c25c2ec11522f0d4880120ec436bf04eab03eb18f6"},{"path":"assets/voice.js","size":935384,"sha256":"5537b13213540991bb20cf9e574bb124694ed9ab5bfd219a01e1b4c2aa969ea9"},{"path":"icons/apple-180.png","size":34460,"sha256":"cf1301bdbe344aa07a5367522a9f4860e75f4c627e617aec0f12bf82826a4df2"},{"path":"icons/icon-192.png","size":38019,"sha256":"f03283db6bb1267b30840fa2720b786d19369acde89edf10c1fd5ec73704236b"},{"path":"icons/icon-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"icons/maskable-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"manifest.webmanifest","size":671,"sha256":"06da6de24c41125a9268089fc9dec8b2b0a0a2e60f247b10b9f400fe28532914"},{"path":"robots.txt","size":720,"sha256":"6970bc0ea4075f50e82b3735aa13861c7779c37549ee00a4919cbbe846f6bb0f"}];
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
