// The service worker of the installed game (tools/pwa.mjs fills in the two constants). Plain JavaScript, no build step.
// The rules it keeps: only a complete, verified set of files is ever used; a running game is never changed under the
// player; it answers only for the files of its own build and touches no cache but its own.
const ID = '525b772e8cd3';
/** Every file of this build: { path, size, sha256 }. */
const FILES = [{"path":"index.html","size":12801,"sha256":"efff425880e165879f6e4e0fd0b9ec8526464fc46944f40ca71b5a0db9e574e5"},{"path":"assets/alpine-rush-tall-CfI2Sw_C.webp","size":154626,"sha256":"d214f6340b0f1b14cf044457d0f9621c130d847269081d24c6972f16bf30496e"},{"path":"assets/alpine-rush-wide-pYkxRRcj.webp","size":237832,"sha256":"04cda1e542ea0b23bd7f6b8b0ad4bc3e9bdb7efe4a6a4cfd5f70fe6d966f10b8"},{"path":"assets/architect-desert-LvKYBdK1.js","size":222,"sha256":"1e2c011469c2956d96f3810bad084f5048660e1a28f40987bd1ba7603e0246af"},{"path":"assets/architect-jungle-CqqgkecF.js","size":222,"sha256":"70c62bc32b8904d6a25ea4db33c590b45937fd2b4bbb13c7162d27858ca8dcfa"},{"path":"assets/architect-marsh-B9wm189L.js","size":5140,"sha256":"ea2907f825902513bad908c4cb5522a102a48536e2eedc3dcb9757d1f4fbbfb3"},{"path":"assets/architects-B7Qz_7s-.js","size":73695,"sha256":"0ff281123e3cb6901e1917edcb2738d4462f6b849b06bee3bd3701389a229d57"},{"path":"assets/desert-rush-tall-rjaxIRZf.webp","size":118702,"sha256":"f9f37fdfedadece955a81a8f3fd262bc42a251a1e1047a81bb186b873687c5d9"},{"path":"assets/desert-rush-wide-CWU95pOw.webp","size":188888,"sha256":"b223001023de66ac6f27eb70be0bd96709ad5571f550c01d29ecfb13a8148061"},{"path":"assets/index-B7f9zuB2.js","size":5396809,"sha256":"f04be7cf9b1126eb09db4aa4dd7f0019438608090c36f654d8cd9c9540d6650b"},{"path":"assets/index-Duq9DWbs.css","size":210711,"sha256":"1f03abcbafcbbe7d4bd543143f9580858b82f5172a1558e6b6149f976515a728"},{"path":"assets/jungle-rush-tall-BNQKzD8r.webp","size":193712,"sha256":"ab08b832cda2db17bd64d103ad2a8a1977cda160d6d6973a6b6fcb058cc1804d"},{"path":"assets/jungle-rush-wide-BfwNYwgL.webp","size":346658,"sha256":"1d6c7174d49ef6ad0938da42e13aabf16ab26dce67ebcd71eaee62341ba1b8e2"},{"path":"assets/licenses.txt","size":14298,"sha256":"73c1dc4384cb486cb839485330775d69a9e1ace2d8660c142aab48a63f0a9102"},{"path":"assets/models-airport-desert-highlands-marsh.js","size":1424349,"sha256":"9e96b1f18272c9cc3701b0616a7e5bb43cb479e32f58dc8e3d92fb3af8d0b1c5"},{"path":"assets/models-airport.js","size":367225,"sha256":"cb5782dadc123113bbbd638c64ba9b0d1638511d89ae7eec02f5458a5712d2c6"},{"path":"assets/models-alpine.js","size":588626,"sha256":"570364b35642145c25790013dd1154efb8706a7bc9d6c09a8b49bbb319f2435b"},{"path":"assets/models-jungle-marsh.js","size":1315197,"sha256":"ff4b69f3ef8fba478954e1349e29eb2ff3b97d5e6dd9e3cdd1acba5b2699e676"},{"path":"assets/models-marsh.js","size":224984,"sha256":"2e0e324da3fe7f706b79220290253e7d6749c1d21adc7fb0ba89b00d9f4093b5"},{"path":"assets/models.js","size":4107293,"sha256":"49caa91299893f8a8768594aa89ade29a297fa120159f5c028dac70bfe328645"},{"path":"assets/ohlau-rush-tall-BdC1g0bX.webp","size":141584,"sha256":"d3941920a7b3a5e9fded43fc0f25edf414a8538157b1746347c332b06579dea7"},{"path":"assets/ohlau-rush-wide-r0yydEKm.webp","size":241346,"sha256":"667ff4ce02e3b79f6915e791abfebaaed32374aeb0824909d5fe3d3b40d2dd53"},{"path":"assets/place-alpine-rush-D5IoRtqx.js","size":104073,"sha256":"19d8c30b153ba77cb84a6db1b9021aa07cd7641c755fc434777dd905b8e44f12"},{"path":"assets/place-desert-rush-Cg9M_fD3.js","size":106106,"sha256":"38046393eb9bb77be5666933653d2bdf185f3ed022083947f99005bc460bdc99"},{"path":"assets/place-jungle-rush-D0foRQ8-.js","size":96385,"sha256":"686e5a2ddeb58b367a5a32ae5ac823ce2b04ad90f32cf67ce4a8f574234c35be"},{"path":"assets/place-look-DpJKM7yX.js","size":45659,"sha256":"1b11306a9449da109914c562df11399425be0bb49aa566df7db9a22fd7a84672"},{"path":"assets/place-uraq-m01-CaqALI46.js","size":50759,"sha256":"cdb228fc171dcb52fc20ac7803362a18753eabfc51809fe18643f6ee86885a9e"},{"path":"assets/place-uraq-m02-rhyAUwRF.js","size":91835,"sha256":"0e3ac03009d7dc7b25c3070ea988032400d9338ea8b64f343a8d38ac31575a1c"},{"path":"assets/place-uraq-m03-DreDf09f.js","size":106474,"sha256":"14abf37c3bc402ee52e0033ebcdf2ea71a5e9a048dccafb1f405ce512f3e7386"},{"path":"assets/place-uraq-m04-DkSWfsVo.js","size":105950,"sha256":"42c66c6f0e2c2d28c9abf50ef3777791b7a17f86f532a52c0efa3356f9c01b59"},{"path":"assets/place-uraq-m05-DNzTLgjy.js","size":105224,"sha256":"94781ae41b9ab2f5144784a00ef7392068c35440f83a76237b17385b9f732dbb"},{"path":"assets/place-uraq-m06-Dc31HMAM.js","size":88372,"sha256":"6744ce2bb0ccec462666bcad00fdc978f2fc3d72329c34a3d1cff979e225440e"},{"path":"assets/place-uraq-m07-CWL11f7p.js","size":90375,"sha256":"220c8b4df3db1e4ed562df1194e53aaf77f71213f9342cdb2ab7515359c54760"},{"path":"assets/place-uraq-m08-CfZ-VIHM.js","size":105221,"sha256":"ed7133e4332258dcb427f2057e8d53edc752ace2d5977cb21b226a788e99b8b8"},{"path":"assets/place-uraq-m09-B1I0sDK5.js","size":80845,"sha256":"809f8bb71475e2233c669f427a2a8b32177da7982134ee513d21ddf59cddcd13"},{"path":"assets/places-CJMjPsc9.js","size":259038,"sha256":"1ed7e4693df9127c26352e314f96b6acfc22fc1c6450b19cb0130e63e465918d"},{"path":"assets/prl-rush-tall-DsDjYVwn.webp","size":138564,"sha256":"f3dd785e30223f759b056bb757b7e4dee6c320766105492c653b0879abaf5250"},{"path":"assets/prl-rush-wide-Dqc9dMRU.webp","size":229546,"sha256":"b3982e0dcf8a4687b6ab1e6d11dcef7258740b4c8742547db19adad0e403dc63"},{"path":"assets/rolldown-runtime-jez8WoGT.js","size":377,"sha256":"b8b3df7d6f1ed78537b919eca1ea08f7e6917550f709e7b7d728356174d9d42c"},{"path":"assets/uraq-2003-card-CHe3eA0i.webp","size":100174,"sha256":"06ca15b20b1d9fa63dfe52f99dcc33a21fbdcabce1d1cbf9848ac8dd5d63bcc7"},{"path":"assets/uraq-2003-facility-card-JVP92zNc.webp","size":49004,"sha256":"5e0123a6e27cab272e87fe00370d602c4663639661b970f8db2c40f5333d582a"},{"path":"assets/uraq-2003-facility-wide-CBll-PqI.webp","size":173168,"sha256":"eefd70701c758e2c03008d59099f3ba7e0958dad39dba5895b10c3223a8d7f03"},{"path":"assets/uraq-2003-haaver-card-L9ilShc3.webp","size":79024,"sha256":"6f10641d34987d4d324513fef23f9b5d25128b1fc091da07324092526798cdd8"},{"path":"assets/uraq-2003-haaver-wide-BdwjNk7t.webp","size":286450,"sha256":"ae5f5a419944d59ba784b32a1a4ab052d6f35fc9ea3589a46a2858cc6c272d47"},{"path":"assets/uraq-2003-m01-card-DKcF7fXi.webp","size":119096,"sha256":"cb1b3830348d87a66185696e5710c7d5af4e227c6c14ad2541c460231b2734cf"},{"path":"assets/uraq-2003-m01-wide-AIiouYyB.webp","size":244210,"sha256":"e6bcb85dcc3a4c52c439e454b6ed21a3a031b5ae6a5a5e207c1847070571f021"},{"path":"assets/uraq-2003-m02-card-QAz07dDt.webp","size":103572,"sha256":"368e78738d39b12502ca83483c16eda18e760f4889ddbe0bd1bb2740ce23fff2"},{"path":"assets/uraq-2003-m02-wide-B3Zru5H-.webp","size":205650,"sha256":"0037e4d1c3f536f642f98e3cfff0646433174ed7150a08dc73a4f7980c793e96"},{"path":"assets/uraq-2003-m03-card-CTX6Ml44.webp","size":127262,"sha256":"a5514af504a6a73df2df5af62a06f54897272914ac78c20aae6fb86b40b8c0bf"},{"path":"assets/uraq-2003-m03-wide-DqKp4mA-.webp","size":251832,"sha256":"3be0429a51673732d1062d5192d3bafb5962610dba626f45e6c32ead301ec85f"},{"path":"assets/uraq-2003-m04-card-DiVZYofX.webp","size":122072,"sha256":"eab2eb6bab7170c3e3ddc3d93c29987bebe9d8edf248e3b0f433afc9d13cfd4c"},{"path":"assets/uraq-2003-m04-wide-umL_CDrM.webp","size":292590,"sha256":"b1f6c1a3fce2e91dde0d9d5c3c903ed4e6cac0ffd9c7175b777546e65088e396"},{"path":"assets/uraq-2003-m05-card-BPQS-adV.webp","size":100336,"sha256":"24e2a959aca659e94490ba616a6a32ab331ffcf57386bd5af8ea7da1784caae1"},{"path":"assets/uraq-2003-m05-wide-DvPBFUqC.webp","size":246112,"sha256":"424b4ef632063fe6eb9bd75f6c638c2df826c242a858c6eba2015cdbb4cefe9f"},{"path":"assets/uraq-2003-m06-card-DLgDuCNo.webp","size":74424,"sha256":"52d6336b4125c533d16c4eb76b4e9dbdcfa9101127d705fad77e9d91c4402b9b"},{"path":"assets/uraq-2003-m06-wide-HMTe00bd.webp","size":160344,"sha256":"fa959c0eec3dbc794026de1f9ac4d71b2cee43b937bbac744f56fd544ef6c528"},{"path":"assets/uraq-2003-m07-card-Q7EvMwnx.webp","size":51604,"sha256":"853f66431165d907aa5f0eff736c2d61653bea23a38811dcd3bfd014bc32740b"},{"path":"assets/uraq-2003-m07-wide-Cl7b3RFH.webp","size":102386,"sha256":"7e8f323c8659564246c4adc2f569e200dafa634c9046c8398b4451accc7bdd24"},{"path":"assets/uraq-2003-m08-card-DsTEmF8w.webp","size":73560,"sha256":"e9d0e0abf519d51ed73210111b493e5084cc7328f86418dec8bd48e23858fc32"},{"path":"assets/uraq-2003-m08-wide-CO7yPTZQ.webp","size":205406,"sha256":"90c717a1d87afbffc12c90685aab8eadc9846d90927ebd5e025587a5b2cfe1a9"},{"path":"assets/uraq-2003-m09-card-B5HgJjkV.webp","size":30672,"sha256":"d5c900312ba9d08b7a773bcc87a67e817d636d8fbdc5569f4915d17e9f326a99"},{"path":"assets/uraq-2003-m09-wide-BX1TguFs.webp","size":136302,"sha256":"2e31f0b26757acf4394e29a3612a5af2a9bd525b39aa24a4fbcd2b4aaa98b6ad"},{"path":"assets/uraq-2003-m10-card-CzMo7B9g.webp","size":85164,"sha256":"3b871ce1af192ea8cfcc60cbc0ce7c35c10d928d07456bdf30b15c4a83926a05"},{"path":"assets/uraq-2003-m10-wide-CygPo5XT.webp","size":209100,"sha256":"9bcde26bd239923ba50f02097a7927b39c90b62368e7351ee80953a4ada92cfe"},{"path":"assets/uraq-2003-m11-card-BPJO48QN.webp","size":118874,"sha256":"27cb94dfc418fe653cb572863f84c14177ec37b64e9a7b0169631f560cb80a0c"},{"path":"assets/uraq-2003-m11-wide-BeIU6NKR.webp","size":258590,"sha256":"413f323ad7d8f2b8bfcdfbde3ede69435c2ec665ccad34d97a0efb69ab52442a"},{"path":"assets/uraq-2003-supergun-card-Cosj-UU1.webp","size":110954,"sha256":"5dc89705163eee068fdfeab6fe04502003cdd5aefaa940c45084ad767ab054f5"},{"path":"assets/uraq-2003-supergun-wide-BPD8WklH.webp","size":231626,"sha256":"a62985fd5b3cf33cefe41ea3d8459947a88fcadd73d6d151c98e62d7aa721478"},{"path":"assets/uraq-2003-wide-CjGC7lJi.webp","size":193624,"sha256":"6d1f543f5c4685a4759489c25c2ec11522f0d4880120ec436bf04eab03eb18f6"},{"path":"assets/voice.js","size":935384,"sha256":"5537b13213540991bb20cf9e574bb124694ed9ab5bfd219a01e1b4c2aa969ea9"},{"path":"icons/apple-180.png","size":34460,"sha256":"cf1301bdbe344aa07a5367522a9f4860e75f4c627e617aec0f12bf82826a4df2"},{"path":"icons/icon-192.png","size":38019,"sha256":"f03283db6bb1267b30840fa2720b786d19369acde89edf10c1fd5ec73704236b"},{"path":"icons/icon-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"icons/maskable-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"manifest.webmanifest","size":671,"sha256":"a36749add0bcf017bbe04694f62c707322b89c3e98194d6c296f06c1002cf7fb"},{"path":"robots.txt","size":720,"sha256":"6970bc0ea4075f50e82b3735aa13861c7779c37549ee00a4919cbbe846f6bb0f"}];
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
