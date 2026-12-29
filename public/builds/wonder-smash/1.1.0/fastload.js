// Faster start than Unity's own loader, which downloads the whole game, then unpacks it in JavaScript, then compiles it.
// Here the browser compiles while the files are still downloading: when the host unpacked them (Content-Encoding), or
// when they are gzip, which the browser's own built-in unpacker reads. Brotli files the host left packed need Unity's
// JavaScript unpacker, so then, or if the browser can't do this, or anything goes wrong before the game starts, the page
// uses Unity's normal loading instead.
(function () {
  "use strict";
  var supported = typeof DecompressionStream === "function" && typeof ReadableStream === "function" &&
    typeof WebAssembly === "object" && typeof WebAssembly.compileStreaming === "function" && location.protocol !== "file:";

  // Share of the download each file is, for the progress bar.
  var WEIGHT = { code: 0.68, data: 0.31, framework: 0.01 };

  // How a build file arrived, from its first bytes: gzip we unpack here; "plain" means the host already unpacked it
  // (Content-Encoding). Anything else (Brotli the host left packed) the browser can't unpack while downloading.
  function packing(bytes) {
    if (bytes[0] === 0x1f && bytes[1] === 0x8b) return "gzip";
    if (bytes[0] === 0x00 && bytes[1] === 0x61 && bytes[2] === 0x73 && bytes[3] === 0x6d) return "plain"; // "\0asm"
    return "other";
  }

  // The unpacked contents of a build file. `isCode`: the game's code, whose first bytes say for sure whether it can be
  // read here; the other files are packed the same way, so they only need unpacking when they are gzip.
  function open(url, cache, onPart, isCode) {
    return fetch(url, { cache: cache, credentials: "same-origin" }).then(function (response) {
      if (!response.ok || !response.body) throw new Error("couldn't download " + url);
      var total = parseInt(response.headers.get("Content-Length"), 10) || 0, loaded = 0;
      var reader = response.body.getReader();
      function count(chunk) { loaded += chunk.length; if (total) onPart(Math.min(1, loaded / total)); }
      return reader.read().then(function (first) {
        if (first.done) throw new Error("empty file " + url);
        count(first.value);
        var body = new ReadableStream({
          start: function (c) { c.enqueue(first.value); },
          pull: function (c) {
            return reader.read().then(function (r) {
              if (r.done) { onPart(1); c.close(); } else { count(r.value); c.enqueue(r.value); }
            });
          },
          cancel: function (why) { return reader.cancel(why); }
        });
        var how = packing(first.value);
        if (how === "gzip") return body.pipeThrough(new DecompressionStream("gzip"));
        if (isCode && how !== "plain") {
          body.cancel("packed for Unity's own loader");
          throw new Error("packed for Unity's own loader");
        }
        return body;
      });
    });
  }

  // File names are hashes of the contents, so a copy the browser kept is always the right one ("force-cache"). If it turns out
  // damaged, or the connection drops, try once more from the network.
  function load(url, onPart, read) {
    return open(url, "force-cache", onPart).then(read).catch(function () {
      return open(url, "reload", onPart).then(function (stream) { return read(stream, true); });
    });
  }

  function readCode(stream, retry) {
    var response = new Response(stream, { headers: { "Content-Type": "application/wasm" } });
    return retry ? response.arrayBuffer().then(function (bytes) { return WebAssembly.compile(bytes); }) : WebAssembly.compileStreaming(response);
  }

  function blobUrl(content, type) { return URL.createObjectURL(new Blob([content], { type: type })); }

  function readAsUrl(type) {
    return function (stream) { return new Response(stream).blob().then(function (b) { return blobUrl(b, type); }); };
  }

  window.WonderSmashFast = {
    /**
     * Starts downloading the game. Resolves to null when the normal loading should be used, else to:
     *   config   what to pass to createUnityInstance;
     *   failed   rejects if the game's code can't be started (Unity itself would wait forever);
     *   release  frees the unpacked copies; call it once the game runs.
     */
    start: function (config, onProgress) {
      if (!supported) return Promise.resolve(null);
      var parts = { code: 0, data: 0, framework: 0 };
      function track(name) {
        return function (part) {
          parts[name] = Math.max(parts[name], part);
          onProgress(parts.code * WEIGHT.code + parts.data * WEIGHT.data + parts.framework * WEIGHT.framework);
        };
      }
      var fail, failed = new Promise(function (_, reject) { fail = reject; });
      failed.catch(function () { }); // also handled by the page; this only silences "unhandled rejection"
      // The code file decides: if it can't be read here, nothing else is downloaded twice and Unity loads the game.
      return open(config.codeUrl, "force-cache", track("code"), true).then(function (codeStream) {
        var code = readCode(codeStream).catch(function () {
          return open(config.codeUrl, "reload", track("code"), true).then(function (stream) { return readCode(stream, true); });
        });
        code.catch(fail);
        return Promise.all([
          load(config.dataUrl, track("data"), readAsUrl("application/octet-stream")),
          load(config.frameworkUrl, track("framework"), readAsUrl("text/javascript"))
        ]).then(function (urls) {
          // Unity insists on fetching a code file; give it an empty one, since the real one is already on its way.
          var empty = blobUrl(new Uint8Array(8), "application/wasm");
          return {
            config: Object.assign({}, config, {
              dataUrl: urls[0],
              frameworkUrl: urls[1],
              codeUrl: empty,
              instantiateWasm: function (imports, done) {
                code.then(function (module) {
                  return WebAssembly.instantiate(module, imports).then(function (instance) { done(instance, module); });
                }).catch(fail);
                return {};
              }
            }),
            failed: failed,
            release: function () { urls.concat(empty).forEach(function (u) { URL.revokeObjectURL(u); }); }
          };
        });
      }).catch(function (error) {
        console.warn("Fast loading not used, using the normal loader: " + error);
        return null;
      });
    }
  };
})();
