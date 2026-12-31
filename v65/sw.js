// The service worker of the installed game (tools/pwa.mjs fills in the two constants). Plain JavaScript, no build step.
// The rules it keeps: only a complete, verified set of files is ever used; a running game is never changed under the
// player; it answers only for the files of its own build and touches no cache but its own.
const ID = 'ae43f948195f';
/** Every file of this build: { path, size, sha256 }. */
const FILES = [{"path":"index.html","size":12801,"sha256":"af6d42420c19ca36d1a827bdc409549cb40cfbcfa31e22870722cb8c1c13d1bf"},{"path":"assets/alpine-rush-tall-CfI2Sw_C.webp","size":154626,"sha256":"d214f6340b0f1b14cf044457d0f9621c130d847269081d24c6972f16bf30496e"},{"path":"assets/alpine-rush-wide-pYkxRRcj.webp","size":237832,"sha256":"04cda1e542ea0b23bd7f6b8b0ad4bc3e9bdb7efe4a6a4cfd5f70fe6d966f10b8"},{"path":"assets/architect-city-BqdrUnzL.js","size":261798,"sha256":"ce60532e14cb04ca8e9f90cd0e4b0fedb86bb60d2714713c19cc4355da8e6a6d"},{"path":"assets/architect-complex-BvnCGsTX.js","size":17655,"sha256":"0011f47c6fe55ea38d6dae33b19597b71f653f34b6a8601440d43b693869b503"},{"path":"assets/architect-dam-6Mo3HqPq.js","size":21796,"sha256":"febf9a9e7ec0fb477fb85e6b7fb7cd1052b0bd66f5601c318a9531704aaa45f0"},{"path":"assets/architect-desert-D6gSVpnD.js","size":222,"sha256":"3bd2e0ca2c231b9afcecd148d12dd89ccab0870fbacd2d4589f5b70bb46aed0d"},{"path":"assets/architect-gun-DXvuv0kC.js","size":2450,"sha256":"2b320e27673604f6c093e50d5cb1a5108dbafb28a4a5dd582ce0db8f645c4af0"},{"path":"assets/architect-jungle-CaXR6PmQ.js","size":222,"sha256":"d0d6a381e0dd933ce28e2ea38839b52b527b8a3ccd1ab7ae43d6688427920ec2"},{"path":"assets/architect-marsh-CdHh6kUa.js","size":3940,"sha256":"fa0f09daca8c5b62d43d123bb3208c3bf19553c5338031b7b3ad013fe9eeaebe"},{"path":"assets/architect-port-Bxn3tO0P.js","size":9987,"sha256":"e03060460f763e881fc1bc30b95009bde2b24616956690e3fb21830c8653b15c"},{"path":"assets/architects--YhLudXR.js","size":72949,"sha256":"6ba7462616306de328e02aff14ceff997a611ead3e8217adb72a1104eff32de2"},{"path":"assets/desert-rush-tall-rjaxIRZf.webp","size":118702,"sha256":"f9f37fdfedadece955a81a8f3fd262bc42a251a1e1047a81bb186b873687c5d9"},{"path":"assets/desert-rush-wide-CWU95pOw.webp","size":188888,"sha256":"b223001023de66ac6f27eb70be0bd96709ad5571f550c01d29ecfb13a8148061"},{"path":"assets/index-BQ1Djupv.css","size":228051,"sha256":"343a2ddcc272b00a69fc0c04c7355683eb7f0daf8da8545f70bc87a860c17bfb"},{"path":"assets/index-BiyL7SkD.js","size":5849620,"sha256":"5c8f189096fe885f40c52876ffb421da5741c0dffa3f122c9a6856f1edbd9905"},{"path":"assets/jungle-rush-tall-CdJ83OxQ.webp","size":192886,"sha256":"79a73aff24513a984fa203324d2e6bc0686dabfa977e1f5c34095d93586abff9"},{"path":"assets/jungle-rush-wide-C9r0Ngq9.webp","size":345754,"sha256":"25522a3b6ad1e32d22a444f8f91a3555e03890c10ea002e60bef37943bd006c6"},{"path":"assets/licenses.txt","size":14298,"sha256":"73c1dc4384cb486cb839485330775d69a9e1ace2d8660c142aab48a63f0a9102"},{"path":"assets/models-airport-complex-dam-desert-gun-highlands-marsh-port-quarter-riverfront.js","size":1424349,"sha256":"9e96b1f18272c9cc3701b0616a7e5bb43cb479e32f58dc8e3d92fb3af8d0b1c5"},{"path":"assets/models-airport-quarter.js","size":367225,"sha256":"cb5782dadc123113bbbd638c64ba9b0d1638511d89ae7eec02f5458a5712d2c6"},{"path":"assets/models-alpine-city-lowland.js","size":588626,"sha256":"570364b35642145c25790013dd1154efb8706a7bc9d6c09a8b49bbb319f2435b"},{"path":"assets/models-city-lowland.js","size":1020965,"sha256":"39c551ad94fa188a891fd9b5275b95d206979dcbeedbe548786a283346b14d64"},{"path":"assets/models-complex.js","size":282185,"sha256":"9a7c20b77d176f8553606d15dc5ad4a1ed1e499caf2d18ad1cdc3024faa91e7a"},{"path":"assets/models-dam-jungle-marsh-quarter-riverfront.js","size":1315197,"sha256":"ff4b69f3ef8fba478954e1349e29eb2ff3b97d5e6dd9e3cdd1acba5b2699e676"},{"path":"assets/models-dam.js","size":179329,"sha256":"eb4ad3a46f122165c84d9cf02edd9cecbb54babf54e63e1a71ba452dc45b803b"},{"path":"assets/models-gun.js","size":694733,"sha256":"4c113caa3e0f0fb40b086ad22a6a604cdd52a8c53e2c1129fdb90e87468d0225"},{"path":"assets/models-marsh-quarter.js","size":224984,"sha256":"2e0e324da3fe7f706b79220290253e7d6749c1d21adc7fb0ba89b00d9f4093b5"},{"path":"assets/models-port.js","size":350005,"sha256":"d356b8b943d48eaa2121ca8ed0a99ef4247d9f3e32a2dcf1ac40e087115ddaa9"},{"path":"assets/models-quarter.js","size":369597,"sha256":"3cef74702cd18a19a918bb827b7601e3a3de6115fdb147b5ff8fb20454b4547f"},{"path":"assets/models-riverfront.js","size":222891,"sha256":"f85dd369f31276d0ab5b4d217f43d72fb0ce48428887ecfa31e3a4a9b12a0ac0"},{"path":"assets/models.js","size":4256272,"sha256":"ac393b7cbb42f3c4c845f568aa6545031f3c70df77c9475fddfbd0960407b7e6"},{"path":"assets/ohlau-rush-tall-BdC1g0bX.webp","size":141584,"sha256":"d3941920a7b3a5e9fded43fc0f25edf414a8538157b1746347c332b06579dea7"},{"path":"assets/ohlau-rush-wide-r0yydEKm.webp","size":241346,"sha256":"667ff4ce02e3b79f6915e791abfebaaed32374aeb0824909d5fe3d3b40d2dd53"},{"path":"assets/place-alpine-rush-Bs_obhEs.js","size":104073,"sha256":"48fe2cb0eb49d5b234a5f2fd565856fd53ea787e098540eb64bb5a84d42c58aa"},{"path":"assets/place-desert-rush-kDoro2Lt.js","size":106120,"sha256":"86e035616c1afd458fcd8fb5dba5858e4e5d4c8d0a13e09b741cdef6aafb7720"},{"path":"assets/place-jungle-rush-CVuXYsNB.js","size":90371,"sha256":"a0c68a180b071bd902be4875d60910d24b7ae8266124d8c7f8f508aa11e48ddf"},{"path":"assets/place-look-7SKYJwyu.js","size":73549,"sha256":"c009803543d41e9aa47c5340f11b06b57572a1628e1bcba8a6027217562237d0"},{"path":"assets/place-ohlau-rush-BQJdwcJ0.js","size":299122,"sha256":"de8cc170b0f134806c017c944e0438769a10f0fc3097820d19968b242c8a90f8"},{"path":"assets/place-prl-rush-B_IL8Kxu.js","size":24549,"sha256":"bb184a400bd16cad2ff21b107f40602a7b69acf3eea27943afd066588348ab79"},{"path":"assets/place-uraq-facility-spo1tLDx.js","size":86807,"sha256":"d3397415f62eeee85780df76d2e6f80fb20127b4772ed78b4be988d478292794"},{"path":"assets/place-uraq-fashil-IT97SzVl.js","size":70196,"sha256":"3d458e38c2f2d52bbfe9ad983431fd07adfb72bbf2682c818768afd7eeebde3f"},{"path":"assets/place-uraq-haaver-DWjoRjWA.js","size":81255,"sha256":"2379fc4fedb6873899ad5351fd64898bf1a5e0948b974fa23fa8ef885958ffe9"},{"path":"assets/place-uraq-m01-DMouk1kg.js","size":50817,"sha256":"042d1549b36ce7dc73027553a38fa749b642140e85e4a38628993c235f16da6b"},{"path":"assets/place-uraq-m02-Cj7wdbC_.js","size":85752,"sha256":"3b09a3aae7499d4e6c33f4252cbdd81ed4fa182c34208b287eb0c53f223fa673"},{"path":"assets/place-uraq-m03-BNSKhNwb.js","size":102612,"sha256":"db4b414396d5320f1aab237b479c09f88236f6d6d6e4f19815c71f64272bc681"},{"path":"assets/place-uraq-m04-DljH3YAp.js","size":106035,"sha256":"5d82a7110d37ac2db3dee14555c702b0ea46560df2b81ba4f0ed186b49547cbf"},{"path":"assets/place-uraq-m05-6q8qPB_0.js","size":93856,"sha256":"c9a47057d366de9e0cc01652225f1eb5d984fae5aa3c6513d4a73934f1791404"},{"path":"assets/place-uraq-m06-DLW8QcTk.js","size":88447,"sha256":"0817482815ac5200914dd2463ea33bf1baa8d4e4abbebdaf0b9f92f54c79f980"},{"path":"assets/place-uraq-m07-PzbRI0QT.js","size":87825,"sha256":"0ad5d2f84be8b09563d49d4d37f19bfa422af168fad44df1f66d9085f53e672b"},{"path":"assets/place-uraq-m08-BMcbr6Iz.js","size":96420,"sha256":"613f5a254856f9f9af5360a2599e6fb2bfbafb6040fe6e191c5f819751ef0e2b"},{"path":"assets/place-uraq-m09-Dz2cn-ZX.js","size":73550,"sha256":"33359edc08a0e464ab7fc3bba532c11e6818b5b973d77b12588c7ff2a5364c8a"},{"path":"assets/place-uraq-m10-CvmqcQ9c.js","size":93115,"sha256":"e544529fa6d18fe685ce858a39a8375b49eb02db784b8e8b2ce52fee81b7af3a"},{"path":"assets/place-uraq-m11-BWlhCyZQ.js","size":82350,"sha256":"8d5ac03cd5ea08aa564ed196d95fcdd95bf35b25516994c6a397154c34502c64"},{"path":"assets/place-uraq-supergun-lmx77UoC.js","size":81714,"sha256":"0d5dd76b9ce2848b10c78974bf4310943ad52b273f16b6dddf231242579daabd"},{"path":"assets/places-DXtw3nGv.js","size":954567,"sha256":"277caa13649794c529c7e022d4d33a256b1646b3224b7e2a943fc4a2f3d23e3e"},{"path":"assets/prl-rush-tall-DsDjYVwn.webp","size":138564,"sha256":"f3dd785e30223f759b056bb757b7e4dee6c320766105492c653b0879abaf5250"},{"path":"assets/prl-rush-wide-Dqc9dMRU.webp","size":229546,"sha256":"b3982e0dcf8a4687b6ab1e6d11dcef7258740b4c8742547db19adad0e403dc63"},{"path":"assets/rolldown-runtime-jez8WoGT.js","size":377,"sha256":"b8b3df7d6f1ed78537b919eca1ea08f7e6917550f709e7b7d728356174d9d42c"},{"path":"assets/uraq-2003-card-CHe3eA0i.webp","size":100174,"sha256":"06ca15b20b1d9fa63dfe52f99dcc33a21fbdcabce1d1cbf9848ac8dd5d63bcc7"},{"path":"assets/uraq-2003-facility-card-JVP92zNc.webp","size":49004,"sha256":"5e0123a6e27cab272e87fe00370d602c4663639661b970f8db2c40f5333d582a"},{"path":"assets/uraq-2003-facility-wide-CBll-PqI.webp","size":173168,"sha256":"eefd70701c758e2c03008d59099f3ba7e0958dad39dba5895b10c3223a8d7f03"},{"path":"assets/uraq-2003-fashil-card-C0NCuwfJ.webp","size":63102,"sha256":"e16feea728ad1bb5549aca4219baaac8b313b46616c839efbcef8368555d6c29"},{"path":"assets/uraq-2003-fashil-wide-C0NU7YsP.webp","size":182374,"sha256":"61d77c90cb578632bc63c120c22279b9aec2d28befd210a472daf9f090b3e36c"},{"path":"assets/uraq-2003-haaver-card-L9ilShc3.webp","size":79024,"sha256":"6f10641d34987d4d324513fef23f9b5d25128b1fc091da07324092526798cdd8"},{"path":"assets/uraq-2003-haaver-wide-BdwjNk7t.webp","size":286450,"sha256":"ae5f5a419944d59ba784b32a1a4ab052d6f35fc9ea3589a46a2858cc6c272d47"},{"path":"assets/uraq-2003-m01-card-u4oMyrau.webp","size":125088,"sha256":"67ddee7bec6c7d01ba8e6d3b2d09e71ee21738e7822e5a79e2e76f103dad0380"},{"path":"assets/uraq-2003-m01-wide-AIiouYyB.webp","size":244210,"sha256":"e6bcb85dcc3a4c52c439e454b6ed21a3a031b5ae6a5a5e207c1847070571f021"},{"path":"assets/uraq-2003-m02-card-DXBY9x6R.webp","size":103820,"sha256":"a880f8896280d4d99a0a5f2db3690cb6925244c0f35f835ef1135b550a6d71e4"},{"path":"assets/uraq-2003-m02-wide-B3Zru5H-.webp","size":205650,"sha256":"0037e4d1c3f536f642f98e3cfff0646433174ed7150a08dc73a4f7980c793e96"},{"path":"assets/uraq-2003-m03-card-DmIATDbu.webp","size":126876,"sha256":"27a7fed365c28e24031f85dba4b9225257fe40a081950d6edffc294bab676e0a"},{"path":"assets/uraq-2003-m03-wide-B90JXFLi.webp","size":248936,"sha256":"75467635ebc5c3b0ab4a0a51933233a17dfde47ffa90f9c484522705a0ea4606"},{"path":"assets/uraq-2003-m04-card-0EviUMoQ.webp","size":133920,"sha256":"649ffc9fecde181f3e0e19d2f9ffc8f5533b0dba216cb00cafce7687c8a88bc2"},{"path":"assets/uraq-2003-m04-wide-umL_CDrM.webp","size":292590,"sha256":"b1f6c1a3fce2e91dde0d9d5c3c903ed4e6cac0ffd9c7175b777546e65088e396"},{"path":"assets/uraq-2003-m05-card-I-hIclpb.webp","size":100166,"sha256":"d5ccee28f1e8e0699304c1e0240d432dd8146f7efb57b5c3839357c5545da5f9"},{"path":"assets/uraq-2003-m05-wide-vT2dqFbW.webp","size":219596,"sha256":"f2a0a8ad625fcc427f2f98230c4ac232cc477ae523ed44fba023dad26d8884bf"},{"path":"assets/uraq-2003-m06-card-kzEy_4Ms.webp","size":78710,"sha256":"9fa1a237aef9119bb83e55d73ff8987a704a2cc5fbbc616c8efa60632c252435"},{"path":"assets/uraq-2003-m06-wide-HMTe00bd.webp","size":160344,"sha256":"fa959c0eec3dbc794026de1f9ac4d71b2cee43b937bbac744f56fd544ef6c528"},{"path":"assets/uraq-2003-m07-card-Q7EvMwnx.webp","size":51604,"sha256":"853f66431165d907aa5f0eff736c2d61653bea23a38811dcd3bfd014bc32740b"},{"path":"assets/uraq-2003-m07-wide-Cl7b3RFH.webp","size":102386,"sha256":"7e8f323c8659564246c4adc2f569e200dafa634c9046c8398b4451accc7bdd24"},{"path":"assets/uraq-2003-m08-card-DsTEmF8w.webp","size":73560,"sha256":"e9d0e0abf519d51ed73210111b493e5084cc7328f86418dec8bd48e23858fc32"},{"path":"assets/uraq-2003-m08-wide-CO7yPTZQ.webp","size":205406,"sha256":"90c717a1d87afbffc12c90685aab8eadc9846d90927ebd5e025587a5b2cfe1a9"},{"path":"assets/uraq-2003-m09-card-CkBP-gra.webp","size":66182,"sha256":"206df07083552c5e92406058bf117c98ed46cb93feea4a8c847f19541570baa5"},{"path":"assets/uraq-2003-m09-wide-6eKswN1g.webp","size":136792,"sha256":"5b6cddb50dd887dd09a6be124c4933eac07e2e4d6be8bd0820f9b8d3690ccb01"},{"path":"assets/uraq-2003-m10-card-CzMo7B9g.webp","size":85164,"sha256":"3b871ce1af192ea8cfcc60cbc0ce7c35c10d928d07456bdf30b15c4a83926a05"},{"path":"assets/uraq-2003-m10-wide-CygPo5XT.webp","size":209100,"sha256":"9bcde26bd239923ba50f02097a7927b39c90b62368e7351ee80953a4ada92cfe"},{"path":"assets/uraq-2003-m11-card-C4Ux_EOt.webp","size":117954,"sha256":"e8ef3a996441a3f12773aa76c865a3c1625470850d9f4a5de0623e973c71ea69"},{"path":"assets/uraq-2003-m11-wide-Cm0DKeCy.webp","size":262058,"sha256":"2e3b0ad494d4cb266d4ce28b1b9fe6287671d9c8d89c3bea393acc1bb78b75ba"},{"path":"assets/uraq-2003-supergun-card-Cosj-UU1.webp","size":110954,"sha256":"5dc89705163eee068fdfeab6fe04502003cdd5aefaa940c45084ad767ab054f5"},{"path":"assets/uraq-2003-supergun-wide-BPD8WklH.webp","size":231626,"sha256":"a62985fd5b3cf33cefe41ea3d8459947a88fcadd73d6d151c98e62d7aa721478"},{"path":"assets/uraq-2003-wide-CjGC7lJi.webp","size":193624,"sha256":"6d1f543f5c4685a4759489c25c2ec11522f0d4880120ec436bf04eab03eb18f6"},{"path":"assets/voice.js","size":950421,"sha256":"7d630948098a44f021a8bfda10af43cd028bc84d373afcd8bdbb0b205f746c77"},{"path":"icons/apple-180.png","size":34460,"sha256":"cf1301bdbe344aa07a5367522a9f4860e75f4c627e617aec0f12bf82826a4df2"},{"path":"icons/icon-192.png","size":38019,"sha256":"f03283db6bb1267b30840fa2720b786d19369acde89edf10c1fd5ec73704236b"},{"path":"icons/icon-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"icons/maskable-512.png","size":120761,"sha256":"29fd2fed2e8d6392b1019b11e933973cfe48fea69abfa11f44957c988d20d656"},{"path":"manifest.webmanifest","size":671,"sha256":"e9d7b443ad5fb3b505873dc58586d5e491744d176ebc6168a15116d16633c9cd"},{"path":"robots.txt","size":720,"sha256":"6970bc0ea4075f50e82b3735aa13861c7779c37549ee00a4919cbbe846f6bb0f"}];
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
