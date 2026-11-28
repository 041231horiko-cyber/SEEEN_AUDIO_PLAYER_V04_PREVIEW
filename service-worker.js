"use strict";

// キャッシュ対象を同じURLで更新したら、この値を必ず更新する。
var SCOPE = self.registration.scope;
var CACHE_VERSION = "seeen-v04-preview-0ccf5a1a2845c7c8ae0f9465:" + SCOPE;
var V03_SCOPE = "https://041231horiko-cyber.github.io/SEEEN_AUDIO_PLAYER/SEEEN_AUDIO_PLAYER/";
var APP_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./knock-sync.js",
  "./melody-sync.js",
  "./player.js",
  "./particle-field.js",
  "./fps-diagnostics.js",
  "./fps-reference.js",
  "./field.js",
  "./BarlowCondensed-SemiBold.ttf",
  "./manifest.json",
  "./icons/apple-touch-icon.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./knock-data/bright-wide.json",
  "./knock-data/bright-narrow.json",
  "./knock-data/dark-wide.json",
  "./knock-data/dark-narrow.json",
  "./melody-data/step04-rms.json"
];
var AUDIO_ASSETS = [
  "./audio/ui-switch.wav",
  "./audio/bright_wide_loop_125s_test.m4a",
  "./audio/bright_narrow_loop_125s_test.m4a",
  "./audio/dark_wide_loop_125s_test.m4a",
  "./audio/dark_narrow_loop_125s_test.m4a"
];
var ALL_ASSETS = APP_ASSETS.concat(AUDIO_ASSETS);
var ASSET_URLS = new Set(ALL_ASSETS.map(function (asset) { return new URL(asset, SCOPE).href; }));
var AUDIO_URLS = new Set(AUDIO_ASSETS.map(function (asset) { return new URL(asset, SCOPE).href; }));

// Generated for this immutable release. Reject CDN responses from another release.
var RELEASE_SHA256 = {"./": "30535cb230654d21b3f7f83ac3f71be0ed11530b3da1f57b6222c79bb664ad17", "./index.html": "30535cb230654d21b3f7f83ac3f71be0ed11530b3da1f57b6222c79bb664ad17", "./style.css": "60f4869f416d6eb9fb8c367affaf57593ae1a61cb49014043638ca5689d969b6", "./knock-sync.js": "159f8f2891935f9c160dc1080cd017f7ca97b3af0d8a0df9c8a261b938c5ba17", "./melody-sync.js": "9ecbfa0d883a48f5099e5d6c5f6942eb848b06641edaf421fa02923da1639f29", "./player.js": "69fd38300df35e449799888375bb17f3d5afbaf0760c3b97b0761e9dbd8a60de", "./particle-field.js": "c4aed5cbebe9cc8fe7ecca137bd52555f747ffc711c6388f924c7baa5b0a4a54", "./fps-diagnostics.js": "71d25981302de9a624aa8bd41ab82775c814f59612b67618f048c311d7311a85", "./fps-reference.js": "b3160207d47327c4e9281027eae1bdc5b8bedbdabdb86d87d2d82be542e32f18", "./field.js": "36b2c552f63bf3151e59a4b86be95995328ff39233a22a31d7bef0dada87e1f1", "./BarlowCondensed-SemiBold.ttf": "7b619d14bc2327509a9ef32b0890f709626f7ecc9ff61191c2a4314c5499d2d9", "./manifest.json": "59b438f8014e5a6b5c3fd68910d2c06b7c46a748517cfce8dd0dbc8038c1a945", "./icons/apple-touch-icon.png": "7cc172545ec6119821a06bd662f4ab595fba73d5b7a0f109e63ecfa8102ca4ca", "./icons/icon-180.png": "7cc172545ec6119821a06bd662f4ab595fba73d5b7a0f109e63ecfa8102ca4ca", "./icons/icon-192.png": "043e9249b445b869bbe720fecb26425aa638229cc52fbe6d3fb444c47ebaadec", "./icons/icon-512.png": "420248f00758e286438455e9e2903330defc2d4f0365f7d045714d5e05ea5f92", "./knock-data/bright-wide.json": "80278542955abbdfae0d0fdfd34305c4fc56d1707ea379f7993670966faf8a6f", "./knock-data/bright-narrow.json": "2e9b154a1bb82bd4d16d77962b6a3cee2c2e7db73f59eae914c42126bc87886b", "./knock-data/dark-wide.json": "ebd5191d087a274bafa7af7553b44620cb315b4c936d7728cfe27feb3ca499c3", "./knock-data/dark-narrow.json": "9ff220d29f2edd3712f380d366d8ce774792a459f5822052285508af15d874f6", "./melody-data/step04-rms.json": "486a71a1ce86336b0e907e65e30384806b24d0347093f29560e26aed6b2948fe", "./audio/ui-switch.wav": "1817839350c8c39bb2dbdfeeaff261f0c872738386cd02206631d062e9f60470", "./audio/bright_wide_loop_125s_test.m4a": "f822436fa4d30a09d4bd709414417ca32198c9df6830aafd10738d8ab4f59f93", "./audio/bright_narrow_loop_125s_test.m4a": "32b1841acfe67ab8871897f94a65f728c8b937767d2c3ec76b369847a3eb767f", "./audio/dark_wide_loop_125s_test.m4a": "a3f941fd7fd74c9c61bc57ab1f3941bc6ced425ddf4be0d661938c549a8d803f", "./audio/dark_narrow_loop_125s_test.m4a": "f51c6b82e81b2be0b7442534b59185135c39a37532414286fb6db1ab60184221"};
async function releaseResponse(response, url) {
  var key = new URL(url, SCOPE);
  key.search = "";
  key.hash = "";
  var expected = key.href.startsWith(SCOPE) && RELEASE_SHA256["./" + key.href.slice(SCOPE.length)];
  if (response.status !== 200 || !expected) throw new Error("Missing release asset: " + key.pathname);
  var bytes = await response.clone().arrayBuffer();
  var hash = await self.crypto.subtle.digest("SHA-256", bytes);
  var actual = Array.from(new Uint8Array(hash), function (byte) {
    return byte.toString(16).padStart(2, "0");
  }).join("");
  if (actual !== expected) throw new Error("Release asset mismatch: " + key.pathname);
  return response;
}

function mediaResponse(response, url) {
  var type = new URL(url, SCOPE).pathname.endsWith(".m4a") ? "audio/mp4" : "audio/wav";
  if (response.headers.get("Content-Type") === type) return response;
  var headers = new Headers(response.headers);
  headers.set("Content-Type", type);
  if (headers.has("Content-Encoding")) {
    headers.delete("Content-Encoding");
    headers.delete("Content-Length");
  }
  return new Response(response.body, {status: response.status, statusText: response.statusText, headers: headers});
}

async function cacheAsset(cache, asset) {
  var response = await fetch(asset, { cache: "reload" });
  if (response.status !== 200) {
    throw new Error("Failed to cache " + asset + ": " + response.status);
  }
  var url = new URL(asset, SCOPE).href;
  await releaseResponse(response, url);
  await cache.put(url, AUDIO_URLS.has(url) ? mediaResponse(response, url) : response);
}

async function cacheAllAssets() {
  var cache = await caches.open(CACHE_VERSION);
  for (var index = 0; index < ALL_ASSETS.length; index += 1) {
    var asset = ALL_ASSETS[index];
    var stored = await cache.match(new URL(asset, SCOPE).href);
    // Retrying a partial install or a repair does not replace working entries.
    if (!stored || stored.status !== 200) await cacheAsset(cache, asset);
  }
  return verifyOfflineCache();
}

async function verifyOfflineCache() {
  var cache = await caches.open(CACHE_VERSION);
  var missing = [];

  for (var index = 0; index < ALL_ASSETS.length; index += 1) {
    var response = await cache.match(new URL(ALL_ASSETS[index], SCOPE).href);
    if (!response || response.status !== 200) {
      missing.push(ALL_ASSETS[index]);
    }
  }

  return {
    ready: missing.length === 0,
    missing: missing,
    switchCueCached: missing.indexOf("./audio/ui-switch.wav") === -1,
    cacheName: CACHE_VERSION
  };
}

self.addEventListener("install", function (event) {
  if (SCOPE.startsWith(V03_SCOPE)) {
    event.waitUntil(Promise.reject(new Error("V04 needs a separate origin or sibling scope")));
    return;
  }
  event.waitUntil(
    cacheAllAssets().then(function (result) {
      if (!result.ready) {
        throw new Error("Offline cache verification failed");
      }
      // Keep the old worker with its open pages until they close.
    })
  );
});

self.addEventListener("activate", function (event) {
  // 旧キャッシュは自動削除しない。更新時に再生中の音源を消さないための方針。
  event.waitUntil(self.clients.claim());
});

function fullAudioRequest(request) {
  return new Request(request.url, {
    method: "GET",
    headers: new Headers(),
    mode: "same-origin",
    credentials: request.credentials,
    cache: "no-store",
    redirect: "follow"
  });
}

async function getFullAudioResponse(request) {
  var cache = await caches.open(CACHE_VERSION);
  var cacheKey = fullAudioRequest(request);
  var cached = await cache.match(cacheKey, { ignoreSearch: true });
  if (cached && cached.status === 200) {
    return cached;
  }

  var response = await fetch(cacheKey);
  if (response.status !== 200) {
    throw new Error("Audio fetch failed: " + response.status);
  }
  await releaseResponse(response, cacheKey.url);
  return mediaResponse(response, cacheKey.url);
}

function rangeNotSatisfiable(size) {
  return new Response(null, {
    status: 416,
    statusText: "Range Not Satisfiable",
    headers: { "Content-Range": "bytes */" + size }
  });
}

async function createRangeResponse(response, rangeHeader) {
  // Keep the media as a Blob, not a full JS heap buffer plus a copied slice.
  var blob = await response.blob();
  var size = blob.size;
  var match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader || "");

  if (!match || (!match[1] && !match[2])) {
    return rangeNotSatisfiable(size);
  }

  var start;
  var end;

  if (match[1] === "" && match[2] !== "") {
    var suffixLength = Number(match[2]);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) {
      return rangeNotSatisfiable(size);
    }
    start = Math.max(size - suffixLength, 0);
    end = size - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === "" ? size - 1 : Number(match[2]);
  }

  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= size || end < start) {
    return rangeNotSatisfiable(size);
  }

  end = Math.min(end, size - 1);
  var headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
  headers.set("Content-Length", String(end - start + 1));
  headers.delete("Content-Encoding");

  return new Response(blob.slice(start, end + 1), {
    status: 206,
    statusText: "Partial Content",
    headers: headers
  });
}

async function handleAudioRequest(request) {
  try {
    var response = await getFullAudioResponse(request);
    var rangeHeader = request.headers.get("Range");
    if (rangeHeader) {
      return await createRangeResponse(response, rangeHeader);
    }
    return response;
  } catch (error) {
    return new Response("Audio is unavailable. Reconnect and retry offline storage.", {
      status: 503,
      statusText: "Audio Unavailable",
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}

async function cacheFirst(request) {
  var currentCache = await caches.open(CACHE_VERSION);
  var cached = await currentCache.match(request, { ignoreSearch: true });
  if (cached) {
    return cached;
  }

  return fetch(request).then(function (response) { return releaseResponse(response, request.url); });
}

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  var url = new URL(event.request.url);
  url.search = "";
  url.hash = "";

  if (AUDIO_URLS.has(url.href)) {
    event.respondWith(handleAudioRequest(event.request));
    return;
  }

  if (event.request.mode === "navigate" && (url.href === SCOPE || url.href === new URL("index.html", SCOPE).href)) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(function (cache) {
        return cache.match(new URL("index.html", SCOPE).href);
      }).then(function (cached) {
        return cached || fetch(event.request).then(function (response) {
          return releaseResponse(response, event.request.url);
        });
      })
    );
    return;
  }

  if (ASSET_URLS.has(url.href)) event.respondWith(cacheFirst(event.request));
});

self.addEventListener("message", function (event) {
  if (!event.data || !event.data.type || !event.ports || !event.ports[0]) {
    return;
  }

  var replyPort = event.ports[0];
  var work;

  if (event.data.type === "CHECK_OFFLINE_STATUS") {
    work = verifyOfflineCache();
  } else if (event.data.type === "CACHE_ALL_ASSETS") {
    work = cacheAllAssets();
  } else {
    return;
  }

  event.waitUntil(
    work.then(function (result) {
      replyPort.postMessage(result);
    }).catch(function (error) {
      replyPort.postMessage({
        ready: false,
        missing: ALL_ASSETS,
        error: error && error.message ? error.message : "Unknown cache error"
      });
    })
  );
});
