// The service worker of the installed game (tools/pwa.mjs fills in the two constants). Plain JavaScript, no build step.
// The rules it keeps: only a complete, verified set of files is ever used; a running game is never changed under the
// player; it answers only for the files of its own build and touches no cache but its own.
const ID = '7b852f942e77';
/** Every file of this build: { path, size, sha256 }. */
const FILES = [{"path":"index.html","size":12801,"sha256":"3f848219224422d9e9a3a580c2856fe0b76374d07eebf50b3a8109f5e5b33d21"},{"path":"assets/alpine-rush-tall-CfI2Sw_C.webp","size":154626,"sha256":"d214f6340b0f1b14cf044457d0f9621c130d847269081d24c6972f16bf30496e"},{"path":"assets/alpine-rush-wide-pYkxRRcj.webp","size":237832,"sha256":"04cda1e542ea0b23bd7f6b8b0ad4bc3e9bdb7efe4a6a4cfd5f70fe6d966f10b8"},{"path":"assets/architect-city-CL_Fj7xu.js","size":261798,"sha256":"0850e8a2a7e140dfdaf475d1e508b69ef9427e2ef9c28e20497cfa18c6237a4e"},{"path":"assets/architect-complex-BzcUx4Lf.js","size":17655,"sha256":"fb509ce674e43f4c71dfa82806cc76f322ac19033a53f256ceb02c77e565f60a"},{"path":"assets/architect-desert-Dp-M5NcI.js","size":222,"sha256":"0de5d7d6da2d16f1765a6b9b7f9f3d8135450adbc51999edef6e2f774ee45431"},{"path":"assets/architect-gun-DAUtm8rM.js","size":2450,"sha256":"ff73ed4f9bdbdbba891d78df2cbbd72704c25f813ea2c485b3fdaacf61fdcd34"},{"path":"assets/architect-jungle-BbYcll1l.js","size":222,"sha256":"8909e2b2f153debd9e0278388755524c7e96cd5cbc33779685cd78e16cc2890b"},{"path":"assets/architect-marsh-CfvHjHBp.js","size":4653,"sha256":"8df270fc6c5512b73a8d85165703c67f737498ce7cb1207e147b7e32887acccd"},{"path":"assets/architect-port-Cv3IZ_O1.js","size":9987,"sha256":"b6580d138769adc8538ebd357e7fabf8b986b311d1087676a67005232fc075f1"},{"path":"assets/architects-BXK4KFf9.js","size":72161,"sha256":"ecb0e21f40bbaae0e4828ad2bd2974cb69b59dfe46fb73e92b560c82948d2766"},{"path":"assets/desert-rush-tall-rjaxIRZf.webp","size":118702,"sha256":"f9f37fdfedadece955a81a8f3fd262bc42a251a1e1047a81bb186b873687c5d9"},{"path":"assets/desert-rush-wide-CWU95pOw.webp","size":188888,"sha256":"b223001023de66ac6f27eb70be0bd96709ad5571f550c01d29ecfb13a8148061"},{"path":"assets/index-BQ1Djupv.css","size":228051,"sha256":"343a2ddcc272b00a69fc0c04c7355683eb7f0daf8da8545f70bc87a860c17bfb"},{"path":"assets/index-DJg9pttg.js","size":5795237,"sha256":"548a1ee8afe1d154ac24641ba62862d1542d81795690c5c1f1c869a92f61a7d5"},{"path":"assets/jungle-rush-tall-CdJ83OxQ.webp","size":192886,"sha256":"79a73aff24513a984fa203324d2e6bc0686dabfa977e1f5c34095d93586abff9"},{"path":"assets/jungle-rush-wide-C9r0Ngq9.webp","size":345754,"sha256":"25522a3b6ad1e32d22a444f8f91a3555e03890c10ea002e60bef37943bd006c6"},{"path":"assets/licenses.txt","size":14298,"sha256":"73c1dc4384cb486cb839485330775d69a9e1ace2d8660c142aab48a63f0a9102"},{"path":"assets/models-airport-complex-desert-gun-highlands-marsh-port-quarter-riverfront.js","size":1424349,"sha256":"9e96b1f18272c9cc3701b0616a7e5bb43cb479e32f58dc8e3d92fb3af8d0b1c5"},{"path":"assets/models-airport-quarter.js","size":367225,"sha256":"cb5782dadc123113bbbd638c64ba9b0d1638511d89ae7eec02f5458a5712d2c6"},{"path":"assets/models-alpine-city-lowland.js","size":588626,"sha256":"570364b35642145c25790013dd1154efb8706a7bc9d6c09a8b49bbb319f2435b"},{"path":"assets/models-city-lowland.js","size":1020965,"sha256":"39c551ad94fa188a891fd9b5275b95d206979dcbeedbe548786a283346b14d64"},{"path":"assets/models-complex.js","size":282185,"sha256":"9a7c20b77d176f8553606d15dc5ad4a1ed1e499caf2d18ad1cdc3024faa91e7a"},{"path":"assets/models-gun.js","size":694733,"sha256":"4c113caa3e0f0fb40b086ad22a6a604cdd52a8c53e2c1129fdb90e87468d0225"},{"path":"assets/models-jungle-marsh-quarter-riverfront.js","size":1315197,"sha256":"ff4b69f3ef8fba478954e1349e29eb2ff3b97d5e6dd9e3cdd1acba5b2699e676"},{"path":"assets/models-marsh-quarter.js","size":224984,"sha256":"2e0e324da3fe7f706b79220290253e7d6749c1d21adc7fb0ba89b00d9f4093b5"},{"path":"assets/models-port.js","size":350005,"sha256":"d356b8b943d48eaa2121ca8ed0a99ef4247d9f3e32a2dcf1ac40e087115ddaa9"},{"path":"assets/models-quarter.js","size":369597,"sha256":"3cef74702cd18a19a918bb827b7601e3a3de6115fdb147b5ff8fb20454b4547f"},{"path":"assets/models-riverfront.js","size":222891,"sha256":"f85dd369f31276d0ab5b4d217f43d72fb0ce48428887ecfa31e3a4a9b12a0ac0"},{"path":"assets/models.js","size":4256272,"sha256":"ac393b7cbb42f3c4c845f568aa6545031f3c70df77c9475fddfbd0960407b7e6"},{"path":"assets/ohlau-rush-tall-BdC1g0bX.webp","size":141584,"sha256":"d3941920a7b3a5e9fded43fc0f25edf414a8538157b1746347c332b06579dea7"},{"path":"assets/ohlau-rush-wide-r0yydEKm.webp","size":241346,"sha256":"667ff4ce02e3b79f6915e791abfebaaed32374aeb0824909d5fe3d3b40d2dd53"},{"path":"assets/place-alpine-rush-B8iLqcTJ.js","size":104073,"sha256":"e9dae4683a60000075fd4d93cbcd5e9c7450e040be76f4f45d1c1e81fdcab899"},{"path":"assets/place-desert-rush-Ix6QIfsR.js","size":106120,"sha256":"381b52269e4354759f9b6bb15bc72830cdfa273f957155aac84275e3890e55ce"},{"path":"assets/place-jungle-rush-BGN12jFn.js","size":90371,"sha256":"be152efcbb4b847fcf28c431704334abab73e6324ff3fca28ebbc4acdc43f3d9"},{"path":"assets/place-look-fiQyxz-0.js","size":71557,"sha256":"5b612acb9e8f691273afed4f65f555e937da12e2127c73aec07d63f314f00e8a"},{"path":"assets/place-ohlau-rush-BlYuh8g8.js","size":299121,"sha256":"05850b92589201b2b140245ae97ac4792c843dbd6229c84de5c304f94f9d8021"},{"path":"assets/place-prl-rush-mPgkhAzt.js","size":24549,"sha256":"9da6eae37094b7ae78d780e14df1db92a0f86659243c75feaeaf0bbc3cfe35d1"},{"path":"assets/place-uraq-facility-BQM4gWsx.js","size":86807,"sha256":"5e5fdbbf83e1270b2e60425edd43a258f93cbd484e83c5b8cb6b2db76be414c7"},{"path":"assets/place-uraq-fashil-Dj4R623e.js","size":70196,"sha256":"78743be476c8cb3d7ad7cc4472e34eb6b79ed45ee46075d67520114a570f931c"},{"path":"assets/place-uraq-m01-C91CyEwz.js","size":50817,"sha256":"8b8d683000cebec336674b705c2ab59f0f91403c841415694218ba6f8ee25952"},{"path":"assets/place-uraq-m02-CS5iSEsr.js","size":85752,"sha256":"6ab206c6678e2d709e43dc58e0befcd75ae00d62d467b18162680d15055fc74d"},{"path":"assets/place-uraq-m03-uVQygC5d.js","size":102612,"sha256":"6289632617ca09707c2e97180fe5bfb84c6325ea94d10fd9b09449ec9631e046"},{"path":"assets/place-uraq-m04-DznRKope.js","size":106035,"sha256":"78c8216a27f7fdc9738cc52f925188ee3f5382e5adef59a14a3bfd64960e4901"},{"path":"assets/place-uraq-m05-Co7PFVqM.js","size":97771,"sha256":"41cc36310ffc3d3e245c4d6716111961e55298416e9ef3ac609967adabafe2c4"},{"path":"assets/place-uraq-m06-BhIUXihg.js","size":88447,"sha256":"2fd44c30148de0fac7955cf614c9c383b4368629e58b09df9140efc829dd91d4"},{"path":"assets/place-uraq-m07-CK80_9V4.js","size":87825,"sha256":"2a9d2ecb011864cb8cd8c85ca712267a88dd2ccafda46693e9ce7b0855bb7964"},{"path":"assets/place-uraq-m08-P_Pk3iEi.js","size":96420,"sha256":"18b62946519b5395bccde3f23b5fb3f8fd3b3e0681b6fbbb19fb91c3be707ff9"},{"path":"assets/place-uraq-m09-RyaMCTWz.js","size":73550,"sha256":"470076aecbc150cc5a6e6037c51eabe3a60e3a331019c7a362118482c813bf59"},{"path":"assets/place-uraq-m10-B725kaRV.js","size":93115,"sha256":"08901bd092d1091aa29ca347005a51a82981f72dfc75b47e2f06703dc56ccf0d"},{"path":"assets/place-uraq-m11-DR8JnPnd.js","size":82350,"sha256":"5ff87076a1a6cb3013cb40c19666ac0868d0728ba2b306671816956a53629f78"},{"path":"assets/place-uraq-supergun-B4MrG0EN.js","size":81056,"sha256":"5a4e0679e7d805082c49a0d7ce134f1aa9fb60089bd87474d57ced0e58bf792c"},{"path":"assets/places-CV2XC-V6.js","size":950412,"sha256":"98fdc8f0329d492388bd43db7a9257199014502a744e4b9e4160a4f5b12aca0f"},{"path":"assets/prl-rush-tall-DsDjYVwn.webp","size":138564,"sha256":"f3dd785e30223f759b056bb757b7e4dee6c320766105492c653b0879abaf5250"},{"path":"assets/prl-rush-wide-Dqc9dMRU.webp","size":229546,"sha256":"b3982e0dcf8a4687b6ab1e6d11dcef7258740b4c8742547db19adad0e403dc63"},{"path":"assets/rolldown-runtime-jez8WoGT.js","size":377,"sha256":"b8b3df7d6f1ed78537b919eca1ea08f7e6917550f709e7b7d728356174d9d42c"},{"path":"assets/uraq-2003-card-CHe3eA0i.webp","size":100174,"sha256":"06ca15b20b1d9fa63dfe52f99dcc33a21fbdcabce1d1cbf9848ac8dd5d63bcc7"},{"path":"assets/uraq-2003-facility-card-JVP92zNc.webp","size":49004,"sha256":"5e0123a6e27cab272e87fe00370d602c4663639661b970f8db2c40f5333d582a"},{"path":"assets/uraq-2003-facility-wide-CBll-PqI.webp","size":173168,"sha256":"eefd70701c758e2c03008d59099f3ba7e0958dad39dba5895b10c3223a8d7f03"},{"path":"assets/uraq-2003-fashil-card-C0NCuwfJ.webp","size":63102,"sha256":"e16feea728ad1bb5549aca4219baaac8b313b46616c839efbcef8368555d6c29"},{"path":"assets/uraq-2003-fashil-wide-C0NU7YsP.webp","size":182374,"sha256":"61d77c90cb578632bc63c120c22279b9aec2d28befd210a472daf9f090b3e36c"},{"path":"assets/uraq-2003-haaver-card-L9ilShc3.webp","size":79024,"sha256":"6f10641d34987d4d324513fef23f9b5d25128b1fc091da07324092526798cdd8"},{"path":"assets/uraq-2003-haaver-wide-BdwjNk7t.webp","size":286450,"sha256":"ae5f5a419944d59ba784b32a1a4ab052d6f35fc9ea3589a46a2858cc6c272d47"},{"path":"assets/uraq-2003-m01-card-u4oMyrau.webp","size":125088,"sha256":"67ddee7bec6c7d01ba8e6d3b2d09e71ee21738e7822e5a79e2e76f103dad0380"},{"path":"assets/uraq-2003-m01-wide-AIiouYyB.webp","size":244210,"sha256":"e6bcb85dcc3a4c52c439e454b6ed21a3a031b5ae6a5a5e207c1847070571f021"},{"path":"assets/uraq-2003-m02-card-DXBY9x6R.webp","size":103820,"sha256":"a880f8896280d4d99a0a5f2db3690cb6925244c0f35f835ef1135b550a6d71e4"},{"path":"assets/uraq-2003-m02-wide-B3Zru5H-.webp","size":205650,"sha256":"0037e4d1c3f536f642f98e3cfff0646433174ed7150a08dc73a4f7980c793e96"},{"path":"assets/uraq-2003-m03-card-DmIATDbu.webp","size":126876,"sha256":"27a7fed365c28e24031f85dba4b9225257fe40a081950d6edffc294bab676e0a"},{"path":"assets/uraq-2003-m03-wide-B90JXFLi.webp","size":248936,"sha256":"75467635ebc5c3b0ab4a0a51933233a17dfde47ffa90f9c484522705a0ea4606"},{"path":"assets/uraq-2003-m04-card-0EviUMoQ.webp","size":133920,"sha256":"649ffc9fecde181f3e0e19d2f9ffc8f5533b0dba216cb00cafce7687c8a88bc2"},{"path":"assets/uraq-2003-m04-wide-umL_CDrM.webp","size":292590,"sha256":"b1f6c1a3fce2e91dde0d9d5c3c903ed4e6cac0ffd9c7175b777546e65088e396"},{"path":"assets/uraq-2003-m05-card-I-hIclpb.webp","size":100166,"sha256":"d5ccee28f1e8e0699304c1e0240d432dd8146f7efb57b5c3839357c5545da5f9"},{"path":"assets/uraq-2003-m05-wide-vT2dqFbW.webp","size":219596,"sha256":"f2a0a8ad625fcc427f2f98230c4ac232cc477ae523ed44fba023dad26d8884bf"},{"path":"assets/uraq-2003-m06-card-kzEy_4Ms.webp","size":78710,"sha256":"9fa1a237aef9119bb83e55d73ff8987a704a2cc5fbbc616c8efa60632c252435"},{"path":"assets/uraq-2003-m06-wide-HMTe00bd.webp","size":160344,"sha256":"fa959c0eec3dbc794026de1f9ac4d71b2cee43b937bbac744f56fd544ef6c528"},{"path":"assets/uraq-2003-m07-card-Q7EvMwnx.webp","size":51604,"sha256":"853f66431165d907aa5f0eff736c2d61653bea23a38811dcd3bfd014bc32740b"},{"path":"assets/uraq-2003-m07-wide-Cl7b3RFH.webp","size":102386,"sha256":"7e8f323c8659564246c4adc2f569e200dafa634c9046c8398b4451accc7bdd24"},{"path":"assets/uraq-2003-m08-card-DsTEmF8w.webp","size":73560,"sha256":"e9d0e0abf519d51ed73210111b493e5084cc7328f86418dec8bd48e23858fc32"},{"path":"assets/uraq-2003-m08-wide-CO7yPTZQ.webp","size":205406,"sha256":"90c717a1d87afbffc12c90685aab8eadc9846d90927ebd5e025587a5b2cfe1a9"},{"path":"assets/uraq-2003-m09-card-CkBP-gra.webp","size":66182,"sha256":"206df07083552c5e92406058bf117c98ed46cb93feea4a8c847f19541570baa5"},{"path":"assets/uraq-2003-m09-wide-6eKswN1g.webp","size":136792,"sha256":"5b6cddb50dd887dd09a6be124c4933eac07e2e4d6be8bd0820f9b8d3690ccb01"},{"path":"assets/uraq-2003-m10-card-CzMo7B9g.webp","size":85164,"sha256":"3b871ce1af192ea8cfcc60cbc0ce7c35c10d928d07456bdf30b15c4a83926a05"},{"path":"assets/uraq-2003-m10-wide-CygPo5XT.webp","size":209100,"sha256":"9bcde26bd239923ba50f02097a7927b39c90b62368e7351ee80953a4ada92cfe"},{"path":"assets/uraq-2003-m11-card-C4Ux_EOt.webp","size":117954,"sha256":"e8ef3a996441a3f12773aa76c865a3c1625470850d9f4a5de0623e973c71ea69"},{"path":"assets/uraq-2003-m11-wide-Cm0DKeCy.webp","size":262058,"sha256":"2e3b0ad494d4cb266d4ce28b1b9fe6287671d9c8d89c3bea393acc1bb78b75ba"},{"path":"assets/uraq-2003-supergun-card-Cosj-UU1.webp","size":110954,"sha256":"5dc89705163eee068fdfeab6fe04502003cdd5aefaa940c45084ad767ab054f5"},{"path":"assets/uraq-2003-supergun-wide-BPD8WklH.webp","size":231626,"sha256":"a62985fd5b3cf33cefe41ea3d8459947a88fcadd73d6d151c98e62d7aa721478"},{"path":"assets/uraq-2003-wide-CjGC7lJi.webp","size":193624,"sha256":"6d1f543f5c4685a4759489c25c2ec11522f0d4880120ec436bf04eab03eb18f6"},{"path":"assets/voice.js","size":935384,"sha256":"5537b13213540991bb20cf9e574bb124694ed9ab5bfd219a01e1b4c2aa969ea9"},{"path":"icons/apple-180.png","size":34460,"sha256":"cf1301bdbe344aa07a5367522a9f4860e75f4c627e617aec0f12bf82826a4df2"},{"path":"icons/icon-192.png","size":38019,"sha256":"f03283db6bb1267b30840fa2720b786d19369acde89edf10c1fd5ec73704236b"},{"path":"icons/icon-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"icons/maskable-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"manifest.webmanifest","size":671,"sha256":"312f2e962d2c6777c932a3f9ee4e1ba0ff0545be63179443549f57d771861801"},{"path":"robots.txt","size":720,"sha256":"6970bc0ea4075f50e82b3735aa13861c7779c37549ee00a4919cbbe846f6bb0f"}];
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
