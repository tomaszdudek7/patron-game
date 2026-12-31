// The service worker of the installed game (tools/pwa.mjs fills in the two constants). Plain JavaScript, no build step.
// The rules it keeps: only a complete, verified set of files is ever used; a running game is never changed under the
// player; it answers only for the files of its own build and touches no cache but its own.
const ID = '30728148988a';
/** Every file of this build: { path, size, sha256 }. */
const FILES = [{"path":"index.html","size":12801,"sha256":"fbe18af8710f8a0345b24ed269bcbb14635f5b7aed34d736e10c553bb22e44c0"},{"path":"assets/alpine-rush-tall-CfI2Sw_C.webp","size":154626,"sha256":"d214f6340b0f1b14cf044457d0f9621c130d847269081d24c6972f16bf30496e"},{"path":"assets/alpine-rush-wide-pYkxRRcj.webp","size":237832,"sha256":"04cda1e542ea0b23bd7f6b8b0ad4bc3e9bdb7efe4a6a4cfd5f70fe6d966f10b8"},{"path":"assets/architect-desert-DtpL3COB.js","size":222,"sha256":"30594352136bce1ffdac3eed3c02433464121f815c156329df4b493f9ca27c34"},{"path":"assets/architect-jungle-DiJgFqD9.js","size":222,"sha256":"cbc186e6781828b2c9735e40d733d0400816db435687ed09079abde4ffcbda9b"},{"path":"assets/architect-marsh-BTDjh9Wz.js","size":5140,"sha256":"9e81405f25bfa0297665f50600fb13270cd3e4e2877cb236476f300b92f00cb9"},{"path":"assets/architects-BQv9I2em.js","size":73695,"sha256":"65d782396192907cbb23f7206912f8b406bd77e072d5f3a08d553957ccffc031"},{"path":"assets/desert-rush-tall-rjaxIRZf.webp","size":118702,"sha256":"f9f37fdfedadece955a81a8f3fd262bc42a251a1e1047a81bb186b873687c5d9"},{"path":"assets/desert-rush-wide-CWU95pOw.webp","size":188888,"sha256":"b223001023de66ac6f27eb70be0bd96709ad5571f550c01d29ecfb13a8148061"},{"path":"assets/index-BnEvkXmn.js","size":5375924,"sha256":"0ab7c97c00d68187216e10e39b76bedbbf054f5264bfc0a5f0e93cbcd6b894d2"},{"path":"assets/index-C5ca1qUN.css","size":210527,"sha256":"99ab9cc10a2cd1f3adc168b0caf6d8ec53253720565edf74d77a9d5e9cea89c9"},{"path":"assets/jungle-rush-tall-BNQKzD8r.webp","size":193712,"sha256":"ab08b832cda2db17bd64d103ad2a8a1977cda160d6d6973a6b6fcb058cc1804d"},{"path":"assets/jungle-rush-wide-BfwNYwgL.webp","size":346658,"sha256":"1d6c7174d49ef6ad0938da42e13aabf16ab26dce67ebcd71eaee62341ba1b8e2"},{"path":"assets/licenses.txt","size":14298,"sha256":"73c1dc4384cb486cb839485330775d69a9e1ace2d8660c142aab48a63f0a9102"},{"path":"assets/models-airport-desert-highlands-marsh.js","size":1424349,"sha256":"9e96b1f18272c9cc3701b0616a7e5bb43cb479e32f58dc8e3d92fb3af8d0b1c5"},{"path":"assets/models-airport.js","size":367225,"sha256":"cb5782dadc123113bbbd638c64ba9b0d1638511d89ae7eec02f5458a5712d2c6"},{"path":"assets/models-alpine.js","size":588626,"sha256":"570364b35642145c25790013dd1154efb8706a7bc9d6c09a8b49bbb319f2435b"},{"path":"assets/models-jungle-marsh.js","size":1315197,"sha256":"ff4b69f3ef8fba478954e1349e29eb2ff3b97d5e6dd9e3cdd1acba5b2699e676"},{"path":"assets/models-marsh.js","size":224984,"sha256":"2e0e324da3fe7f706b79220290253e7d6749c1d21adc7fb0ba89b00d9f4093b5"},{"path":"assets/models.js","size":4107293,"sha256":"49caa91299893f8a8768594aa89ade29a297fa120159f5c028dac70bfe328645"},{"path":"assets/place-alpine-rush-CWQ8PzPG.js","size":104073,"sha256":"f9c9e6cd2b5fe1a1145feaa49d25f95bdc57f1cfc517f85460d206c0daab7c3a"},{"path":"assets/place-desert-rush-C5oK6-RH.js","size":106106,"sha256":"249a446952c5b8fd68a5b3396d911fa88ac129203e3035e92a7087a3f9206c23"},{"path":"assets/place-jungle-rush-BNCJdWko.js","size":96385,"sha256":"cf384940e55cf66452769a073d65ce44b95ca529a7717b644dafa972ba37d003"},{"path":"assets/place-look-fpSsK6xC.js","size":45541,"sha256":"68d958cd0b7715c02c3f0ace953aa543f477af8c43727a210a5c8099c2a29329"},{"path":"assets/place-uraq-m01-Cy3Pz41z.js","size":50759,"sha256":"79d8da115114ad4a9a05a73bc6cb1a569c2728715537409f31c601ad876a47c4"},{"path":"assets/place-uraq-m02-C4oZkMA3.js","size":91835,"sha256":"ce38fd80d21728e1a749de77891d320900092f19cc236d0648145b56be99e4db"},{"path":"assets/place-uraq-m03-CwpXucQA.js","size":105582,"sha256":"1d9d70f6e9ed8d49350135ccb6d60aafea0b6443e1695b4c2a965c10c0442fe7"},{"path":"assets/place-uraq-m04-CKPokTbV.js","size":105950,"sha256":"14d56b69fa50d4dd913d38285a7a6c4d6becb79175f5da7cb47256dcc62e62f7"},{"path":"assets/place-uraq-m05-CpojUoAw.js","size":105224,"sha256":"e75a37694ab8621efb3a6efcca4f43bbb6072c363e42b41695352c4a25da93d0"},{"path":"assets/place-uraq-m06-CPowjejc.js","size":88372,"sha256":"30bb19fcf939a9d39e762ba77620f28d686076e5bfab117d7d15dd4e6cad147e"},{"path":"assets/place-uraq-m07-DRG-Tgp9.js","size":90375,"sha256":"5cb5f22cfb776bd58f3dbff3ed9cb62e015e1e504dcfe09f507b059aae335192"},{"path":"assets/place-uraq-m08-Dw8ryO-v.js","size":105220,"sha256":"97635b1ff87310ab013600e73b49cf9c22711cca77ce4284225f52e555836e83"},{"path":"assets/place-uraq-m09-D7t1X2zt.js","size":80845,"sha256":"3e36815c5c544ed84f22186a1a5b14ebd509a498f0d631a09abcdf96fb99f388"},{"path":"assets/places-BqiYt7fT.js","size":259038,"sha256":"3e6cc5f3d63b3531777397372ced1833f00dd5d3e5ed395cd4f07900a8dffec3"},{"path":"assets/rolldown-runtime-jez8WoGT.js","size":377,"sha256":"b8b3df7d6f1ed78537b919eca1ea08f7e6917550f709e7b7d728356174d9d42c"},{"path":"assets/uraq-2003-card-CHe3eA0i.webp","size":100174,"sha256":"06ca15b20b1d9fa63dfe52f99dcc33a21fbdcabce1d1cbf9848ac8dd5d63bcc7"},{"path":"assets/uraq-2003-m01-card-DKcF7fXi.webp","size":119096,"sha256":"cb1b3830348d87a66185696e5710c7d5af4e227c6c14ad2541c460231b2734cf"},{"path":"assets/uraq-2003-m01-wide-AIiouYyB.webp","size":244210,"sha256":"e6bcb85dcc3a4c52c439e454b6ed21a3a031b5ae6a5a5e207c1847070571f021"},{"path":"assets/uraq-2003-m02-card-QAz07dDt.webp","size":103572,"sha256":"368e78738d39b12502ca83483c16eda18e760f4889ddbe0bd1bb2740ce23fff2"},{"path":"assets/uraq-2003-m02-wide-B3Zru5H-.webp","size":205650,"sha256":"0037e4d1c3f536f642f98e3cfff0646433174ed7150a08dc73a4f7980c793e96"},{"path":"assets/uraq-2003-m03-card-CTX6Ml44.webp","size":127262,"sha256":"a5514af504a6a73df2df5af62a06f54897272914ac78c20aae6fb86b40b8c0bf"},{"path":"assets/uraq-2003-m03-wide-DqKp4mA-.webp","size":251832,"sha256":"3be0429a51673732d1062d5192d3bafb5962610dba626f45e6c32ead301ec85f"},{"path":"assets/uraq-2003-m04-card-DiVZYofX.webp","size":122072,"sha256":"eab2eb6bab7170c3e3ddc3d93c29987bebe9d8edf248e3b0f433afc9d13cfd4c"},{"path":"assets/uraq-2003-m04-wide-umL_CDrM.webp","size":292590,"sha256":"b1f6c1a3fce2e91dde0d9d5c3c903ed4e6cac0ffd9c7175b777546e65088e396"},{"path":"assets/uraq-2003-m05-card-BPQS-adV.webp","size":100336,"sha256":"24e2a959aca659e94490ba616a6a32ab331ffcf57386bd5af8ea7da1784caae1"},{"path":"assets/uraq-2003-m05-wide-DvPBFUqC.webp","size":246112,"sha256":"424b4ef632063fe6eb9bd75f6c638c2df826c242a858c6eba2015cdbb4cefe9f"},{"path":"assets/uraq-2003-m06-card-DLgDuCNo.webp","size":74424,"sha256":"52d6336b4125c533d16c4eb76b4e9dbdcfa9101127d705fad77e9d91c4402b9b"},{"path":"assets/uraq-2003-m06-wide-HMTe00bd.webp","size":160344,"sha256":"fa959c0eec3dbc794026de1f9ac4d71b2cee43b937bbac744f56fd544ef6c528"},{"path":"assets/uraq-2003-m07-card-Q7EvMwnx.webp","size":51604,"sha256":"853f66431165d907aa5f0eff736c2d61653bea23a38811dcd3bfd014bc32740b"},{"path":"assets/uraq-2003-m07-wide-Cl7b3RFH.webp","size":102386,"sha256":"7e8f323c8659564246c4adc2f569e200dafa634c9046c8398b4451accc7bdd24"},{"path":"assets/uraq-2003-m08-card-DsTEmF8w.webp","size":73560,"sha256":"e9d0e0abf519d51ed73210111b493e5084cc7328f86418dec8bd48e23858fc32"},{"path":"assets/uraq-2003-m08-wide-CO7yPTZQ.webp","size":205406,"sha256":"90c717a1d87afbffc12c90685aab8eadc9846d90927ebd5e025587a5b2cfe1a9"},{"path":"assets/uraq-2003-m09-card-B5HgJjkV.webp","size":30672,"sha256":"d5c900312ba9d08b7a773bcc87a67e817d636d8fbdc5569f4915d17e9f326a99"},{"path":"assets/uraq-2003-m09-wide-BX1TguFs.webp","size":136302,"sha256":"2e31f0b26757acf4394e29a3612a5af2a9bd525b39aa24a4fbcd2b4aaa98b6ad"},{"path":"assets/uraq-2003-m10-card-CzMo7B9g.webp","size":85164,"sha256":"3b871ce1af192ea8cfcc60cbc0ce7c35c10d928d07456bdf30b15c4a83926a05"},{"path":"assets/uraq-2003-m10-wide-CygPo5XT.webp","size":209100,"sha256":"9bcde26bd239923ba50f02097a7927b39c90b62368e7351ee80953a4ada92cfe"},{"path":"assets/uraq-2003-wide-CjGC7lJi.webp","size":193624,"sha256":"6d1f543f5c4685a4759489c25c2ec11522f0d4880120ec436bf04eab03eb18f6"},{"path":"assets/voice.js","size":935384,"sha256":"5537b13213540991bb20cf9e574bb124694ed9ab5bfd219a01e1b4c2aa969ea9"},{"path":"icons/apple-180.png","size":34460,"sha256":"cf1301bdbe344aa07a5367522a9f4860e75f4c627e617aec0f12bf82826a4df2"},{"path":"icons/icon-192.png","size":38019,"sha256":"f03283db6bb1267b30840fa2720b786d19369acde89edf10c1fd5ec73704236b"},{"path":"icons/icon-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"icons/maskable-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"manifest.webmanifest","size":671,"sha256":"1a65a77e8c8919538d93ac2f841e0eeb41dff15342961e25ff592d63cbd8fbc7"},{"path":"robots.txt","size":720,"sha256":"6970bc0ea4075f50e82b3735aa13861c7779c37549ee00a4919cbbe846f6bb0f"}];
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
